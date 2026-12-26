import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm, stat } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApiHandler } from '../lib/api.js'
import { VaultStore } from '../lib/vault-store.js'

async function setup(t, config = {}) {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-kdbx-upload-'))
  const store = new VaultStore({
    config: { autoLockMinutes: 0, ...config },
    tempRoot: join(dir, 'sessions'),
  })
  t.after(async () => {
    await store.dispose()
    await rm(dir, { recursive: true, force: true })
  })
  return { dir, store }
}

async function apiCall(handler, body) {
  const response = await handler(new Request('http://localhost/api/dsh.kdbx', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  }))
  return { status: response.status, json: await response.json() }
}

async function hostVaultBytes(dir, password, entries) {
  const file = join(dir, `source-${Math.random().toString(16).slice(2)}.kdbx`)
  const store = new VaultStore({
    config: { autoLockMinutes: 0 },
    tempRoot: join(dir, 'host-sessions'),
  })
  try {
    const session = await store.create({ path: file, name: 'Source', password })
    const tree = await store.tree({ vault: session.id })
    const rootId = tree.tree.id
    for (const title of entries || []) {
      await store.createEntry({ vault: session.id, groupId: rootId, fields: { Title: title } })
    }
    await store.save({ vault: session.id })
    return await readFile(file)
  } finally {
    await store.dispose()
  }
}

test('uploaded vaults open, edit, export and remove temporary work files', async (t) => {
  const { dir, store } = await setup(t)
  const source = await hostVaultBytes(dir, 'master', ['Base entry'])

  const opened = await store.openUploaded({
    fileName: 'my vault.kdbx',
    dataBase64: source.toString('base64'),
    password: 'master',
  })
  const info = await store.info({ vault: opened.id })
  assert.equal(info.temporary, true)
  assert.equal(info.origin, 'browser')
  assert.equal(info.fileName, 'my vault.kdbx')
  assert.notEqual(info.path, join(dir, 'my vault.kdbx'))
  assert.ok(info.path.startsWith(join(dir, 'sessions')))
  assert.equal((await stat(info.path)).mode & 0o777, 0o600)
  assert.equal((await stat(join(dir, 'sessions'))).mode & 0o777, 0o700)

  const tree = await store.tree({ vault: opened.id })
  await store.createEntry({
    vault: opened.id,
    groupId: tree.tree.id,
    fields: { Title: 'Uploaded entry' },
  })
  await store.save({ vault: opened.id })
  const exported = await store.exportBytes({ vault: opened.id })
  assert.equal(exported.fileName, 'my vault.kdbx')
  assert.equal(exported.temporary, true)
  assert.equal(Buffer.from(exported.dataBase64, 'base64').length, exported.size)

  const copy = await store.openUploaded({
    fileName: 'copy.kdbx',
    dataBase64: exported.dataBase64,
    password: 'master',
  })
  const listed = await store.list({ vault: copy.id })
  assert.equal(listed.total, 2)
  assert.deepEqual(
    listed.entries.map((entry) => entry.title).sort(),
    ['Base entry', 'Uploaded entry'],
  )

  const copyPath = copy.path
  await store.lock({ vault: copy.id })
  await assert.rejects(stat(copyPath))
  await store.lock({ vault: opened.id })
  await assert.rejects(stat(info.path))
})

test('uploaded creation supports generated key files and credential rotation', async (t) => {
  const { store } = await setup(t)
  const created = await store.createUploaded({
    fileName: 'new.kdbx',
    name: 'New uploaded',
    password: 'pw',
    generateKeyFile: true,
  })
  assert.equal(created.session.temporary, true)
  assert.equal(created.generatedKeyFile.fileName, 'new.key')
  assert.ok(Buffer.from(created.generatedKeyFile.dataBase64, 'base64').length > 0)

  const exported = await store.exportBytes({ vault: created.session.id })
  const exportedPath = created.session.path
  await store.lock({ vault: created.session.id })
  await assert.rejects(stat(exportedPath))

  const reopened = await store.openUploaded({
    fileName: 'new.kdbx',
    dataBase64: exported.dataBase64,
    password: 'pw',
    keyFileBase64: created.generatedKeyFile.dataBase64,
  })
  await assert.rejects(
    store.openUploaded({
      fileName: 'wrong-key.kdbx',
      dataBase64: exported.dataBase64,
      password: 'pw',
    }),
    (error) => error.code === 'invalid-credentials',
  )

  const rotated = await store.changeCredentials({
    vault: reopened.id,
    newPassword: 'newpw',
    generateKeyFile: true,
  })
  assert.equal(rotated.generatedKeyFile.fileName, 'new.key')
  const rotatedBytes = await store.exportBytes({ vault: reopened.id })
  await store.lock({ vault: reopened.id })

  await assert.rejects(
    store.openUploaded({
      fileName: 'new.kdbx',
      dataBase64: rotatedBytes.dataBase64,
      password: 'pw',
      keyFileBase64: created.generatedKeyFile.dataBase64,
    }),
    (error) => error.code === 'invalid-credentials',
  )
  const final = await store.openUploaded({
    fileName: 'new.kdbx',
    dataBase64: rotatedBytes.dataBase64,
    password: 'newpw',
    keyFileBase64: rotated.generatedKeyFile.dataBase64,
  })
  assert.equal((await store.info({ vault: final.id })).name, 'New uploaded')

  const withProvidedKey = await store.changeCredentials({
    vault: final.id,
    newPassword: 'third',
    keyFileBase64: Buffer.from('provided-key-file-bytes').toString('base64'),
  })
  assert.equal(withProvidedKey.generatedKeyFile, undefined)
  const thirdBytes = await store.exportBytes({ vault: final.id })
  await assert.rejects(
    store.openUploaded({
      fileName: 'new.kdbx',
      dataBase64: thirdBytes.dataBase64,
      password: 'third',
      keyFileBase64: rotated.generatedKeyFile.dataBase64,
    }),
    (error) => error.code === 'invalid-credentials',
  )
})

test('uploaded API operations merge, reload, validate size and return bytes', async (t) => {
  const { dir, store } = await setup(t, { maxUploadBytes: 1024 * 1024 })
  const handler = createApiHandler(store)
  const base = await hostVaultBytes(dir, 'pw', ['Shared'])

  const created = await apiCall(handler, {
    op: 'createUploaded',
    fileName: 'api.kdbx',
    name: 'API uploaded',
    password: 'pw',
  })
  assert.equal(created.status, 200)
  assert.equal(created.json.created, true)
  const vaultId = created.json.id
  assert.equal(created.json.temporary, true)

  const saved = await apiCall(handler, { op: 'save', vault: vaultId, includeData: true })
  assert.equal(saved.status, 200)
  assert.equal(saved.json.exported.fileName, 'api.kdbx')
  assert.ok(saved.json.exported.dataBase64.length > 0)

  const exported = await apiCall(handler, { op: 'exportBytes', vault: vaultId })
  assert.equal(exported.status, 200)
  assert.equal(exported.json.temporary, true)

  const wrong = await apiCall(handler, {
    op: 'openUploaded',
    fileName: 'api.kdbx',
    dataBase64: exported.json.dataBase64,
    password: 'nope',
  })
  assert.equal(wrong.status, 401)
  assert.equal(wrong.json.code, 'invalid-credentials')

  const malformed = await apiCall(handler, {
    op: 'openUploaded',
    fileName: 'api.kdbx',
    dataBase64: 'not base64!',
    password: 'pw',
  })
  assert.equal(malformed.status, 400)
  assert.equal(malformed.json.code, 'invalid-argument')

  const uploadedBase = await apiCall(handler, {
    op: 'openUploaded',
    fileName: 'base.kdbx',
    dataBase64: base.toString('base64'),
    password: 'pw',
  })
  assert.equal(uploadedBase.status, 200)
  const baseId = uploadedBase.json.id

  const baseTree = await apiCall(handler, { op: 'tree', vault: baseId })
  const createdRemote = await apiCall(handler, {
    op: 'createEntry',
    vault: baseId,
    groupId: baseTree.json.tree.id,
    fields: { Title: 'Remote entry' },
  })
  assert.equal(createdRemote.status, 200)
  const remoteBytes = await apiCall(handler, { op: 'save', vault: baseId, includeData: true })
  assert.ok(remoteBytes.json.exported.dataBase64)

  const mergeInto = await apiCall(handler, {
    op: 'openUploaded',
    fileName: 'merge-target.kdbx',
    dataBase64: base.toString('base64'),
    password: 'pw',
  })
  const mergeId = mergeInto.json.id
  const merged = await apiCall(handler, {
    op: 'mergeUploaded',
    vault: mergeId,
    fileName: 'base.kdbx',
    dataBase64: remoteBytes.json.exported.dataBase64,
    password: 'pw',
  })
  assert.equal(merged.status, 200)
  assert.equal(merged.json.merged, 'base.kdbx')
  const listed = await apiCall(handler, { op: 'list', vault: mergeId })
  assert.deepEqual(listed.json.entries.map((entry) => entry.title).sort(), ['Remote entry', 'Shared'])

  const reloadSource = await apiCall(handler, { op: 'save', vault: mergeId, includeData: true })
  const modified = await apiCall(handler, {
    op: 'reloadUploaded',
    vault: mergeId,
    dataBase64: reloadSource.json.exported.dataBase64,
    force: true,
  })
  assert.equal(modified.status, 200)
  assert.equal(modified.json.temporary, true)

  const status = await apiCall(handler, { op: 'status' })
  assert.equal(status.status, 200)
  assert.equal(status.json.config.maxUploadBytes, 1024 * 1024)
  assert.ok(status.json.vaults.some((item) => item.id === mergeId && item.temporary))
})

test('uploaded data respects the upload limit and temporary files are cleaned on auto-lock and dispose', async (t) => {
  const { dir, store } = await setup(t, { maxUploadBytes: 1024 })
  const handler = createApiHandler(store)

  const tooLarge = await apiCall(handler, {
    op: 'openUploaded',
    fileName: 'big.kdbx',
    dataBase64: Buffer.alloc(2048).toString('base64'),
    password: 'pw',
  })
  assert.equal(tooLarge.status, 413)
  assert.equal(tooLarge.json.code, 'too-large')

  const largeConfigStore = new VaultStore({
    config: { autoLockMinutes: 0, maxUploadBytes: 1024 * 1024 },
    tempRoot: join(dir, 'sessions-large'),
  })
  t.after(() => largeConfigStore.dispose())
  const created = await largeConfigStore.createUploaded({
    fileName: 'auto.kdbx',
    password: 'pw',
  })
  const auto = created.session
  const autoPath = auto.path
  const tracked = largeConfigStore.sessions.get(auto.id)
  tracked.lastAccessAt = Date.now() - 2 * 60_000
  largeConfigStore.config.autoLockMinutes = 1
  await largeConfigStore._autoLock()
  assert.equal(largeConfigStore.sessions.has(auto.id), false)
  await assert.rejects(stat(autoPath))

  const disposed = await largeConfigStore.createUploaded({
    fileName: 'dispose.kdbx',
    password: 'pw',
  })
  const tempDir = largeConfigStore.tempDir
  assert.ok(tempDir)
  await largeConfigStore.dispose()
  assert.equal(largeConfigStore.tempDir, null)
  await assert.rejects(stat(disposed.session.path))
  await assert.rejects(stat(tempDir))
})
