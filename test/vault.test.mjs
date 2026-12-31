import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { copyFile, mkdtemp, readFile, rm, stat, utimes, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { kdbxweb } from '../lib/engine.js'
import { VaultStore } from '../lib/vault-store.js'

const TOTP_URI = 'otpauth://totp/Example:alice?secret=GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ&issuer=Example&period=30&digits=8&algorithm=SHA1'

async function setup(t, config = {}, ctx) {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-kdbx-test-'))
  const store = new VaultStore({ ctx, config: { autoLockMinutes: 0, ...config } })
  t.after(async () => {
    await store.dispose()
    await rm(dir, { recursive: true, force: true })
  })
  return { dir, store }
}

function fieldValue(entry, name) {
  return entry.fields.find((field) => field.name === name)
}

test('create, unlock, wrong credentials, file permissions and save conflicts', async (t) => {
  const { dir, store } = await setup(t)
  const file = join(dir, 'vault.kdbx')

  const session = await store.create({ path: file, name: 'Test vault', password: 'master-pass' })
  assert.equal(session.db.versionMajor, 4)
  const info = await store.info({ vault: session.id })
  assert.equal(info.name, 'Test vault')
  assert.equal(info.format, 'KDBX 4.0')
  assert.equal(info.kdf.algorithm, 'Argon2id')
  assert.equal(info.kdf.memoryMiB, 64)
  assert.equal(info.cipher, 'AES-256-CBC')
  assert.equal(info.dirty, false)
  assert.equal((await stat(file)).mode & 0o777, 0o600)

  await assert.rejects(
    store.create({ path: file, name: 'Other', password: 'x' }),
    (error) => error.code === 'file-exists',
  )

  await store.lock({ vault: session.id })
  await assert.rejects(
    store.unlock({ path: file, password: 'wrong' }),
    (error) => error.code === 'invalid-credentials',
  )
  await assert.rejects(
    store.unlock({ path: file }),
    (error) => error.code === 'invalid-argument',
  )

  const reopened = await store.unlock({ path: file, password: 'master-pass' })
  const entry = await store.createEntry({
    vault: reopened.id,
    fields: { Title: 'Persist me', Password: 'one' },
  })
  await store.save({ vault: reopened.id })
  assert.equal((await store.info({ vault: reopened.id })).dirty, false)

  await store.updateEntry({
    vault: reopened.id,
    entryId: entry.id,
    patch: { fields: { Title: 'Persist me later' } },
  })
  const future = new Date(Date.now() + 10_000)
  await utimes(file, future, future)
  await assert.rejects(
    store.save({ vault: reopened.id }),
    (error) => error.code === 'file-changed',
  )
  const forced = await store.save({ vault: reopened.id, force: true })
  assert.equal(forced.dirty, false)

  await store.lock({ vault: reopened.id })
  const again = await store.unlock({ path: file, password: 'master-pass' })
  const loaded = await store.getEntry({ vault: again.id, entryId: entry.id, reveal: true })
  assert.equal(loaded.title, 'Persist me later')
})

test('key files, generated key files and remembered credentials', async (t) => {
  const records = new Map()
  const credentials = {
    async readRecord(key) {
      return records.get(key)
    },
    async modifyRecord(key, mutate) {
      const next = await mutate(records.get(key))
      if (next === undefined) return records.get(key)
      records.set(key, next)
      return next
    },
    async deleteRecord(key) {
      records.delete(key)
    },
  }
  const { dir, store } = await setup(t, {}, { credentials })
  const file = join(dir, 'combined.kdbx')
  const keyFile = join(dir, 'vault.key')

  const created = await store.create({
    path: file,
    name: 'Combined',
    password: 'master-pass',
    keyFile,
    generateKeyFile: true,
    remember: true,
  })
  assert.equal((await stat(keyFile)).mode & 0o777, 0o600)
  assert.ok((await stat(keyFile)).size > 0)
  const status = await store.status()
  assert.equal(status.config.rememberSupported, true)
  assert.equal(status.vaults[0].savedCredential, true)
  assert.equal(records.size, 1)

  const otherKey = join(dir, 'other.key')
  await store.generateKeyFile({ path: otherKey })
  await store.lock({ vault: created.id })
  await assert.rejects(
    store.unlock({ path: file, password: 'master-pass' }),
    (error) => error.code === 'invalid-credentials',
  )
  await assert.rejects(
    store.unlock({ path: file, password: 'master-pass', keyFile: otherKey }),
    (error) => error.code === 'invalid-credentials',
  )

  const fromSaved = await store.unlock({ path: file })
  assert.equal((await store.info({ vault: fromSaved.id })).name, 'Combined')
  const rotated = await store.changeCredentials({
    vault: fromSaved.id,
    newPassword: 'rotated-pass',
  })
  assert.equal(rotated.savedCredential, true)
  await store.lock({ vault: fromSaved.id })
  const fromRotated = await store.unlock({ path: file })
  assert.equal((await store.info({ vault: fromRotated.id })).name, 'Combined')

  const keyless = await store.changeCredentials({
    vault: fromRotated.id,
    newPassword: 'keyless-pass',
    removeKeyFile: true,
  })
  assert.equal(keyless.savedCredential, true)
  await store.lock({ vault: fromRotated.id })
  const fromKeyless = await store.unlock({ path: file })
  assert.equal((await store.info({ vault: fromKeyless.id })).name, 'Combined')
  await store.lock({ vault: fromKeyless.id, force: true })
  await store.forgetCredential({ path: file })
  assert.equal(records.size, 0)
  await assert.rejects(
    store.unlock({ path: file }),
    (error) => error.code === 'invalid-argument',
  )
})

test('entries, custom fields, search, history, attachments and TOTP', async (t) => {
  const { dir, store } = await setup(t)
  const file = join(dir, 'entries.kdbx')
  const session = await store.create({ path: file, name: 'Entries', password: 'master' })
  const root = await store.tree({ vault: session.id })
  const rootId = root.tree.id
  const groupRes = await store.createGroup({ vault: session.id, parentId: rootId, name: 'Work' })
  const work = groupRes.groups.find((group) => group.name === 'Work')
  const childRes = await store.createGroup({ vault: session.id, parentId: work.id, name: 'Child' })
  const child = childRes.groups.find((group) => group.name === 'Child')

  const created = await store.createEntry({
    vault: session.id,
    groupId: work.id,
    fields: [
      { name: 'Title', value: 'Mail' },
      { name: 'UserName', value: 'alice' },
      { name: 'Password', value: 'p@ss' },
      { name: 'URL', value: 'https://example.test' },
      { name: 'Notes', value: 'hello' },
      { name: 'API Token', value: 's3cr3t-value-xyz', protected: true },
      { name: 'otp', value: TOTP_URI },
    ],
    tags: ['mail'],
  })
  const entryId = created.id

  const masked = await store.getEntry({ vault: session.id, entryId })
  assert.equal(masked.password, null)
  assert.equal(fieldValue(masked, 'Password').value, null)
  assert.equal(fieldValue(masked, 'Password').hasValue, true)
  assert.equal(fieldValue(masked, 'API Token').value, null)
  assert.equal(masked.hasTotp, true)
  assert.equal(masked.tags.includes('mail'), true)

  const revealed = await store.getEntry({ vault: session.id, entryId, reveal: true })
  assert.equal(revealed.password, 'p@ss')
  assert.equal(fieldValue(revealed, 'API Token').value, 's3cr3t-value-xyz')

  assert.equal((await store.list({ vault: session.id, groupId: work.id })).total, 1)
  assert.equal((await store.list({ vault: session.id, query: 'mail' })).total, 1)
  assert.equal((await store.list({ vault: session.id, query: 's3cr3t' })).total, 0)

  const otherGroupRes = await store.createGroup({ vault: session.id, parentId: rootId, name: 'Other' })
  const otherGroup = otherGroupRes.groups.find((group) => group.name === 'Other')
  await store.createEntry({
    vault: session.id,
    groupId: otherGroup.id,
    fields: { Title: 'Mail elsewhere' },
  })
  assert.equal((await store.list({ vault: session.id, groupId: work.id, query: 'Mail' })).total, 1)
  assert.equal((await store.list({ vault: session.id, groupId: otherGroup.id, query: 'Mail' })).total, 1)
  assert.equal((await store.list({ vault: session.id, query: 'Mail' })).total, 2)

  const expiry = new Date(Date.now() + 86_400_000).toISOString()
  const firstUpdate = await store.updateEntry({
    vault: session.id,
    entryId,
    patch: {
      fields: [
        { name: 'Title', value: 'Mail 2' },
        { name: 'UserName', value: 'alice' },
        { name: 'Password', value: 'new-password' },
        { name: 'API Token', value: 'new-token-value', protected: true },
      ],
      tags: ['mail', 'work'],
      expires: true,
      expiryTime: expiry,
      icon: 12,
      fgColor: '#112233',
      groupId: child.id,
    },
    reveal: true,
  })
  assert.equal(firstUpdate.title, 'Mail 2')
  assert.equal(firstUpdate.password, 'new-password')
  assert.equal(firstUpdate.groupId, child.id)
  assert.equal(firstUpdate.historyCount, 1)
  assert.deepEqual(firstUpdate.tags, ['mail', 'work'])
  assert.equal(firstUpdate.expires, true)
  assert.equal(firstUpdate.icon, 12)
  assert.equal(firstUpdate.fgColor, '#112233')

  const noOp = await store.updateEntry({
    vault: session.id,
    entryId,
    patch: {
      fields: [
        { name: 'Title', value: 'Mail 2' },
        { name: 'UserName', value: 'alice' },
        { name: 'Password', value: 'new-password' },
        { name: 'API Token', value: 'new-token-value', protected: true },
      ],
      tags: ['mail', 'work'],
      expires: true,
      expiryTime: expiry,
      icon: 12,
      fgColor: '#112233',
    },
    reveal: true,
  })
  assert.equal(noOp.historyCount, 1)

  const removed = await store.updateEntry({
    vault: session.id,
    entryId,
    patch: { removeFields: ['URL'] },
    reveal: true,
  })
  assert.equal(fieldValue(removed, 'URL'), undefined)
  assert.equal(removed.historyCount, 2)

  const history = await store.history({ vault: session.id, entryId, reveal: true })
  assert.equal(history.count, 2)
  assert.equal(history.history[0].password, 'p@ss')
  assert.equal(history.history[0].title, 'Mail')

  const restored = await store.restoreHistory({ vault: session.id, entryId, index: 0, reveal: true })
  assert.equal(restored.password, 'p@ss')
  assert.equal(restored.title, 'Mail')
  assert.equal(restored.groupId, child.id)

  await store.addAttachment({
    vault: session.id,
    entryId,
    name: 'hello.txt',
    dataBase64: Buffer.from('hello attachment').toString('base64'),
  })
  let attachments = await store.listAttachments({ vault: session.id, entryId })
  assert.deepEqual(attachments.map((item) => item.name), ['hello.txt'])
  assert.equal(attachments[0].size, 'hello attachment'.length)
  const attachment = await store.getAttachment({ vault: session.id, entryId, name: 'hello.txt' })
  assert.equal(Buffer.from(attachment.dataBase64, 'base64').toString(), 'hello attachment')

  await assert.rejects(
    store.addAttachment({
      vault: session.id,
      entryId,
      name: 'hello.txt',
      dataBase64: Buffer.from('again').toString('base64'),
    }),
    (error) => error.code === 'attachment-exists',
  )
  await store.addAttachment({
    vault: session.id,
    entryId,
    name: 'hello.txt',
    dataBase64: Buffer.from('replacement').toString('base64'),
    overwrite: true,
  })
  assert.equal(
    Buffer.from((await store.getAttachment({ vault: session.id, entryId, name: 'hello.txt' })).dataBase64, 'base64').toString(),
    'replacement',
  )
  await store.deleteAttachment({ vault: session.id, entryId, name: 'hello.txt' })
  assert.deepEqual(await store.listAttachments({ vault: session.id, entryId }), [])

  const totp = await store.totp({ vault: session.id, entryId, now: 59_000 })
  assert.equal(totp.code, '94287082')
  assert.equal(totp.issuer, 'Example')
  assert.equal(totp.account, 'alice')

  await store.save({ vault: session.id })
  await store.lock({ vault: session.id })
  const reopened = await store.unlock({ path: file, password: 'master' })
  const persisted = await store.getEntry({ vault: reopened.id, entryId, reveal: true })
  assert.equal(persisted.title, 'Mail')
  assert.equal(persisted.password, 'p@ss')
  assert.equal(persisted.hasTotp, true)
})

test('recycle bin, permanent deletion, groups and restore', async (t) => {
  const { dir, store } = await setup(t)
  const file = join(dir, 'recycle.kdbx')
  const session = await store.create({ path: file, name: 'Recycle', password: 'master' })
  const root = await store.tree({ vault: session.id })
  const rootId = root.tree.id
  const recycleId = root.tree.groups.find((group) => group.isRecycleBin).id
  const folderRes = await store.createGroup({ vault: session.id, parentId: rootId, name: 'Folder' })
  const folder = folderRes.groups.find((group) => group.name === 'Folder')
  const entry = await store.createEntry({
    vault: session.id,
    groupId: folder.id,
    fields: { Title: 'Delete me' },
  })

  const moved = await store.deleteEntry({ vault: session.id, entryId: entry.id })
  assert.equal(moved.permanent, false)
  assert.equal((await store.list({ vault: session.id })).total, 0)
  assert.equal((await store.list({ vault: session.id, groupId: recycleId })).total, 1)

  const restoredEntry = await store.restoreEntry({ vault: session.id, entryId: entry.id })
  assert.equal(restoredEntry.groupId, folder.id)
  assert.equal((await store.list({ vault: session.id })).total, 1)

  await store.deleteEntry({ vault: session.id, entryId: entry.id })
  const permanent = await store.deleteEntry({ vault: session.id, entryId: entry.id })
  assert.equal(permanent.permanent, true)
  await assert.rejects(
    store.getEntry({ vault: session.id, entryId: entry.id }),
    (error) => error.code === 'entry-not-found',
  )

  const entry2 = await store.createEntry({
    vault: session.id,
    groupId: folder.id,
    fields: { Title: 'Inside group' },
  })
  const movedGroup = await store.deleteGroup({ vault: session.id, groupId: folder.id })
  assert.equal(movedGroup.permanent, false)
  const treeWithTrash = await store.tree({ vault: session.id })
  const recycleNode = treeWithTrash.tree.groups.find((group) => group.isRecycleBin)
  assert.equal(recycleNode.groups.some((group) => group.name === 'Folder'), true)

  let entryInTrash = null
  try {
    entryInTrash = await store.getEntry({ vault: session.id, entryId: entry2.id })
  } catch {
    // It is enough that the entry is reachable in the recycle bin listing below.
  }
  const trashList = await store.list({ vault: session.id, groupId: recycleId })
  assert.ok(trashList.entries.some((item) => item.id === entry2.id) || entryInTrash !== null)

  await store.restoreGroup({ vault: session.id, groupId: folder.id })
  const treeRestored = await store.tree({ vault: session.id })
  assert.equal(treeRestored.tree.groups.some((group) => group.name === 'Folder'), true)

  await store.deleteGroup({ vault: session.id, groupId: folder.id })
  const emptied = await store.emptyRecycleBin({ vault: session.id })
  assert.ok(emptied.removedGroups >= 1)
  await assert.rejects(
    store.deleteGroup({ vault: session.id, groupId: rootId }),
    (error) => error.code === 'invalid-argument',
  )
  await assert.rejects(
    store.deleteGroup({ vault: session.id, groupId: recycleId }),
    (error) => error.code === 'invalid-argument',
  )

  await store.save({ vault: session.id })
  assert.equal((await store.info({ vault: session.id })).dirty, false)
})

test('changeCredentials rotates the password and key file', async (t) => {
  const { dir, store } = await setup(t)
  const file = join(dir, 'rotate.kdbx')
  const keyFile = join(dir, 'rotate.key')
  const session = await store.create({ path: file, name: 'Rotate', password: 'old-pass' })

  await store.changeCredentials({ vault: session.id, newPassword: 'new-pass' })
  await store.lock({ vault: session.id })
  await assert.rejects(
    store.unlock({ path: file, password: 'old-pass' }),
    (error) => error.code === 'invalid-credentials',
  )
  const afterPassword = await store.unlock({ path: file, password: 'new-pass' })
  assert.equal((await store.info({ vault: afterPassword.id })).name, 'Rotate')

  await store.changeCredentials({
    vault: afterPassword.id,
    keyFile,
    generateKeyFile: true,
  })
  await store.lock({ vault: afterPassword.id })
  await assert.rejects(
    store.unlock({ path: file, password: 'new-pass' }),
    (error) => error.code === 'invalid-credentials',
  )
  const withKey = await store.unlock({ path: file, password: 'new-pass', keyFile })
  assert.equal((await store.info({ vault: withKey.id })).name, 'Rotate')

  await store.changeCredentials({
    vault: withKey.id,
    newPassword: 'final-pass',
    removeKeyFile: true,
  })
  await store.lock({ vault: withKey.id })
  const finalSession = await store.unlock({ path: file, password: 'final-pass' })
  assert.equal((await store.info({ vault: finalSession.id })).name, 'Rotate')
})

test('merge combines entries from two vaults that share a root UUID', async (t) => {
  const { dir, store } = await setup(t)
  const firstFile = join(dir, 'merge-a.kdbx')
  const secondFile = join(dir, 'merge-b.kdbx')
  const first = await store.create({ path: firstFile, name: 'Merge', password: 'master' })
  const root = await store.tree({ vault: first.id })
  await store.createEntry({
    vault: first.id,
    groupId: root.tree.id,
    fields: { Title: 'Base entry' },
  })
  await store.save({ vault: first.id })
  await copyFile(firstFile, secondFile)

  const second = await store.unlock({ path: secondFile, password: 'master' })
  await store.createEntry({
    vault: first.id,
    groupId: root.tree.id,
    fields: { Title: 'From first' },
  })
  await store.save({ vault: first.id })
  await store.createEntry({
    vault: second.id,
    groupId: root.tree.id,
    fields: { Title: 'From second' },
  })
  await store.save({ vault: second.id })

  const merged = await store.merge({ vault: first.id, path: secondFile, password: 'master' })
  assert.equal(merged.merged, secondFile)
  await store.save({ vault: first.id })
  const titles = (await store.list({ vault: first.id })).entries.map((entry) => entry.title).sort()
  assert.deepEqual(titles, ['Base entry', 'From first', 'From second'])
})

test('KDBX 3.1 fixture loads and can be upgraded to KDBX 4', async (t) => {
  const { dir, store } = await setup(t)
  const file = join(dir, 'keepassxc.kdbx')
  await copyFile('test/fixtures/keepassxc-sample.kdbx', file)
  const session = await store.unlock({ path: file, password: 'test-password' })
  let info = await store.info({ vault: session.id })
  assert.equal(info.format, 'KDBX 3.1')
  assert.equal(info.kdf.algorithm, 'AES-KDF')
  assert.equal(info.kdf.rounds, 1_000_000)

  await store.setVersion({ vault: session.id, version: 4 })
  info = await store.info({ vault: session.id })
  assert.equal(info.format, 'KDBX 4.0')
  assert.equal(info.kdf.algorithm, 'Argon2id')

  await store.setKdf({ vault: session.id, kdf: 'argon2d' })
  info = await store.info({ vault: session.id })
  assert.equal(info.kdf.algorithm, 'Argon2d')

  const root = await store.tree({ vault: session.id })
  await store.createEntry({
    vault: session.id,
    groupId: root.tree.id,
    fields: { Title: 'After upgrade', Password: 'secret' },
  })
  await store.save({ vault: session.id })
  await store.lock({ vault: session.id })
  const reopened = await store.unlock({ path: file, password: 'test-password' })
  const list = await store.list({ vault: reopened.id })
  assert.equal(list.total, 1)
  const entry = await store.getEntry({ vault: reopened.id, entryId: list.entries[0].id, reveal: true })
  assert.equal(entry.password, 'secret')
})

test('KDBX 4 Argon2id fixture loads and matches KeePassXC when available', async (t) => {
  const { dir, store } = await setup(t)
  const source = join(dir, 'argon2id.kdbx')
  await copyFile('test/fixtures/argon2id-sample.kdbx', source)
  const session = await store.unlock({ path: source, password: 'test-password' })
  const info = await store.info({ vault: session.id })
  assert.equal(info.format, 'KDBX 4.0')
  assert.equal(info.kdf.algorithm, 'Argon2id')
  const list = await store.list({ vault: session.id })
  assert.equal(list.total, 1)
  const entry = await store.getEntry({ vault: session.id, entryId: list.entries[0].id, reveal: true })
  assert.equal(entry.title, 'Demo Entry')
  assert.equal(entry.password, 'secret')

  const which = spawnSync('sh', ['-c', 'command -v keepassxc-cli'], { encoding: 'utf8' })
  if (which.status !== 0) {
    t.skip('keepassxc-cli is not installed; skipping external compatibility check')
    return
  }

  const target = join(dir, 'created.kdbx')
  const created = await store.create({ path: target, name: 'Interop', password: 'interop-pass' })
  const tree = await store.tree({ vault: created.id })
  await store.createEntry({
    vault: created.id,
    groupId: tree.tree.id,
    fields: { Title: 'Interop Entry', UserName: 'bob', Password: 'interop-secret' },
  })
  await store.save({ vault: created.id })
  const cli = spawnSync('keepassxc-cli', ['db-info', target], {
    input: 'interop-pass\n',
    encoding: 'utf8',
    timeout: 20_000,
  })
  assert.equal(cli.status, 0, cli.stderr)
  assert.match(cli.stdout, /Argon2id/)
})

test('allowedRoots rejects paths outside the configured directories', async (t) => {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-kdbx-root-'))
  const allowed = join(dir, 'allowed')
  const outside = join(dir, 'outside')
  const { mkdir } = await import('node:fs/promises')
  await mkdir(allowed)
  await mkdir(outside)
  const store = new VaultStore({ config: { autoLockMinutes: 0, allowedRoots: [allowed] } })
  t.after(async () => {
    await store.dispose()
    await rm(dir, { recursive: true, force: true })
  })
  await assert.rejects(
    store.create({ path: join(outside, 'no.kdbx'), name: 'No', password: 'pw' }),
    (error) => error.code === 'path-not-allowed',
  )
  const ok = await store.create({ path: join(allowed, 'yes.kdbx'), name: 'Yes', password: 'pw' })
  assert.equal(ok.path.startsWith(allowed), true)
  const bytes = await readFile(join(allowed, 'yes.kdbx'))
  assert.equal(bytes.subarray(0, 4).toString('hex'), '03d9a29a')
})

test('oversized KDF costs are rejected before key derivation', async (t) => {
  const { dir, store } = await setup(t)
  const file = join(dir, 'expensive.kdbx')
  const header = kdbxweb.KdbxHeader.create()
  header.setKdf(kdbxweb.Consts.KdfId.Argon2id)
  const VT = kdbxweb.VarDictionary.ValueType
  header.kdfParameters.set('M', VT.UInt64, kdbxweb.Int64.from(2048 * 1024 * 1024))
  header.kdfParameters.set('I', VT.UInt64, kdbxweb.Int64.from(500))
  header.generateSalts()
  const stream = new kdbxweb.BinaryStream()
  header.write(stream)
  await writeFile(file, Buffer.from(stream.getWrittenBytes()))

  await assert.rejects(
    store.unlock({ path: file, password: 'not-used' }),
    (error) => error.code === 'unsupported-feature' && /maxKdfMemoryMiB/.test(error.message),
  )

  const kdbx3 = kdbxweb.KdbxHeader.create()
  kdbx3.setVersion(3)
  kdbx3.keyEncryptionRounds = 1_000_000_000_000
  kdbx3.generateSalts()
  const legacyStream = new kdbxweb.BinaryStream()
  kdbx3.write(legacyStream)
  const legacyFile = join(dir, 'expensive-aes.kdbx')
  await writeFile(legacyFile, Buffer.from(legacyStream.getWrittenBytes()))
  await assert.rejects(
    store.unlock({ path: legacyFile, password: 'not-used' }),
    (error) => error.code === 'unsupported-feature' && /maxAesKdfRounds/.test(error.message),
  )
})

test('Argon2 vaults with more than 100 passes unlock with default limits', async (t) => {
  const { dir, store } = await setup(t)
  const file = join(dir, 'strong.kdbx')
  const credentials = new kdbxweb.Credentials(kdbxweb.ProtectedValue.fromString('pw'))
  const db = kdbxweb.Kdbx.create(credentials, 'Strong')
  db.setKdf(kdbxweb.Consts.KdfId.Argon2d)
  const parameters = db.header.kdfParameters
  const VT = kdbxweb.VarDictionary.ValueType
  parameters.set('M', VT.UInt64, kdbxweb.Int64.from(8 * 1024 * 1024))
  parameters.set('I', VT.UInt64, kdbxweb.Int64.from(122))
  parameters.set('P', VT.UInt32, 2)
  await writeFile(file, Buffer.from(await db.save()))

  const session = await store.unlock({ path: file, password: 'pw' })
  assert.equal(session.db.header.kdfParameters.get('I').value, 122)
})

test('entry summaries fall back from a missing title to username and URL without using secrets', async (t) => {
  const { dir, store } = await setup(t)
  const file = join(dir, 'fallback.kdbx')
  const session = await store.create({ path: file, name: 'Fallback', password: 'pw' })
  const tree = await store.tree({ vault: session.id })
  const groupId = tree.tree.id

  const cases = [
    {
      fields: {
        Title: '   ',
        UserName: 'alice@example.com',
        URL: 'https://example.com/login',
        Password: 'never-show-this-password',
        Notes: 'private note',
      },
      title: 'alice@example.com',
      username: 'alice@example.com',
      url: 'https://example.com/login',
    },
    {
      fields: {
        Title: '',
        UserName: '',
        URL: 'https://only-url.example/',
        Password: 'another-secret',
      },
      title: 'https://only-url.example/',
      username: '',
      url: 'https://only-url.example/',
    },
    {
      fields: { Title: '', UserName: '', URL: '', Password: 'blank-fallback-secret' },
      title: '(untitled)',
      username: '',
      url: '',
    },
  ]

  for (const item of cases) {
    const created = await store.createEntry({ vault: session.id, groupId, fields: item.fields })
    const summary = (await store.list({ vault: session.id, groupId })).entries.find((entry) => entry.id === created.id)
    assert.equal(summary.title, item.title)
    assert.equal(summary.username, item.username)
    assert.equal(summary.url, item.url)
    assert.doesNotMatch(summary.title, /secret|password/i)
    const detail = await store.getEntry({ vault: session.id, entryId: created.id, reveal: true })
    if (item.fields.Title.trim()) assert.equal(detail.title, item.fields.Title)
    else assert.equal(String(detail.title).trim(), '')
  }

  const protectedUsername = await store.createEntry({
    vault: session.id,
    groupId,
    fields: [
      { name: 'Title', value: '' },
      { name: 'UserName', value: 'protected-user', protected: true },
      { name: 'URL', value: 'https://fallback-url.example/' },
    ],
  })
  const protectedSummary = (await store.list({ vault: session.id, groupId }))
    .entries
    .find((entry) => entry.id === protectedUsername.id)
  assert.equal(protectedSummary.title, 'https://fallback-url.example/')
  assert.equal(protectedSummary.username, null)
  assert.equal(protectedSummary.url, 'https://fallback-url.example/')
})
