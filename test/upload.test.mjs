import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApiHandler } from '../lib/api.js'
import { VaultStore } from '../lib/vault-store.js'

async function setup(t, config = {}) {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-kdbx-upload-'))
  const vaultRoot = join(dir, 'vaults')
  const store = new VaultStore({
    config: { autoLockMinutes: 0, ...config },
    tempRoot: join(dir, 'sessions'),
    vaultRoot,
  })
  t.after(async () => {
    await store.dispose()
    await rm(dir, { recursive: true, force: true })
  })
  return { dir, store, vaultRoot }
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
    vaultRoot: join(dir, 'host-vaults'),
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

test('uploaded creation persists browser-hosted vaults with key files and credential rotation', async (t) => {
  const { store, vaultRoot } = await setup(t)
  const created = await store.createUploaded({
    fileName: 'new.kdbx',
    name: 'New uploaded',
    password: 'pw',
    generateKeyFile: true,
  })
  const info = await store.info({ vault: created.session.id })
  assert.equal(created.session.temporary, false)
  assert.equal(info.temporary, false)
  assert.equal(info.origin, 'browser')
  assert.equal(info.managed, true)
  assert.equal(info.fileName, 'new.kdbx')
  assert.ok(info.path.startsWith(vaultRoot))
  assert.equal((await stat(info.path)).mode & 0o777, 0o600)
  assert.equal((await stat(vaultRoot)).mode & 0o777, 0o700)
  assert.equal(created.keyFile.fileName, 'new.key')
  assert.equal(info.keyFile.fileName, 'new.key')
  assert.equal(info.keyFile.path, created.keyFile.path)
  assert.ok(info.keyFile.path.startsWith(vaultRoot))
  assert.equal((await stat(info.keyFile.path)).mode & 0o777, 0o600)

  const exported = await store.exportBytes({ vault: created.session.id })
  assert.equal(exported.temporary, false)
  const vaultPath = info.path
  const firstKeyPath = info.keyFile.path
  await store.lock({ vault: created.session.id })
  // Managed vault and key files survive locking.
  assert.equal((await stat(vaultPath)).mode & 0o777, 0o600)
  assert.equal((await stat(firstKeyPath)).mode & 0o777, 0o600)

  await assert.rejects(
    store.unlock({ path: vaultPath, password: 'nope', keyFile: firstKeyPath, allowSaved: false }),
    (error) => error.code === 'invalid-credentials',
  )
  const reopened = await store.unlock({
    path: vaultPath,
    password: 'pw',
    keyFile: firstKeyPath,
    allowSaved: false,
  })
  const reopenedInfo = await store.info({ vault: reopened.id })
  assert.equal(reopenedInfo.managed, true)
  assert.equal(reopenedInfo.keyFile.path, firstKeyPath)

  const rotated = await store.changeCredentials({
    vault: reopened.id,
    newPassword: 'newpw',
    generateKeyFile: true,
  })
  assert.equal(rotated.generatedKeyFile, undefined)
  assert.ok(rotated.keyFile?.path)
  assert.notEqual(rotated.keyFile.path, firstKeyPath)
  await assert.rejects(stat(firstKeyPath))
  const rotatedKeyPath = rotated.keyFile.path
  const rotatedVaultPath = rotated.path
  await store.lock({ vault: reopened.id })

  await assert.rejects(
    store.unlock({ path: rotatedVaultPath, password: 'pw', keyFile: rotatedKeyPath, allowSaved: false }),
    (error) => error.code === 'invalid-credentials',
  )
  const final = await store.unlock({
    path: rotatedVaultPath,
    password: 'newpw',
    keyFile: rotatedKeyPath,
    allowSaved: false,
  })
  assert.equal((await store.info({ vault: final.id })).name, 'New uploaded')

  const withProvidedKey = await store.changeCredentials({
    vault: final.id,
    newPassword: 'third',
    keyFileBase64: Buffer.from('provided-key-file-bytes').toString('base64'),
  })
  assert.equal(withProvidedKey.generatedKeyFile, undefined)
  assert.ok(withProvidedKey.keyFile?.path)
  assert.ok(withProvidedKey.keyFile.path.startsWith(vaultRoot))
  assert.notEqual(withProvidedKey.keyFile.path, rotatedKeyPath)
  await assert.rejects(stat(rotatedKeyPath))
  const providedKeyPath = withProvidedKey.keyFile.path
  await store.lock({ vault: final.id })

  await assert.rejects(
    store.unlock({ path: rotatedVaultPath, password: 'newpw', keyFile: providedKeyPath, allowSaved: false }),
    (error) => error.code === 'invalid-credentials',
  )
  const withProvided = await store.unlock({
    path: rotatedVaultPath,
    password: 'third',
    keyFile: providedKeyPath,
    allowSaved: false,
  })
  assert.equal(withProvided.path, rotatedVaultPath)

  const removed = await store.changeCredentials({ vault: withProvided.id, removeKeyFile: true })
  assert.equal(removed.keyFile, undefined)
  await assert.rejects(stat(providedKeyPath))
  await store.lock({ vault: withProvided.id })
  const passwordOnly = await store.unlock({ path: rotatedVaultPath, password: 'third', allowSaved: false })
  assert.equal(passwordOnly.path, rotatedVaultPath)

  const withSelected = await store.createUploaded({
    fileName: 'selected-key.kdbx',
    password: 'pw',
    keyFileBase64: Buffer.from('selected-key-bytes').toString('base64'),
  })
  const selectedInfo = await store.info({ vault: withSelected.session.id })
  assert.ok(selectedInfo.keyFile?.path)
  assert.equal((await readFile(selectedInfo.keyFile.path)).toString(), 'selected-key-bytes')
})

test('uploaded API operations merge, reload, validate size and return bytes', async (t) => {
  const { dir, store, vaultRoot } = await setup(t, { maxUploadBytes: 1024 * 1024 })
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
  assert.equal(created.json.temporary, false)
  assert.equal(created.json.managed, true)
  assert.ok(created.json.path.startsWith(vaultRoot))

  const saved = await apiCall(handler, { op: 'save', vault: vaultId, includeData: true })
  assert.equal(saved.status, 200)
  assert.equal(saved.json.exported.fileName, 'api.kdbx')
  assert.ok(saved.json.exported.dataBase64.length > 0)

  const exported = await apiCall(handler, { op: 'exportBytes', vault: vaultId })
  assert.equal(exported.status, 200)
  assert.equal(exported.json.temporary, false)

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
  assert.equal(status.json.config.vaultDir, vaultRoot)
  assert.ok(status.json.vaults.some((item) => item.id === mergeId && item.temporary))
})

test('new browser-hosted vault names avoid overwriting existing vaults', async (t) => {
  const { store, vaultRoot } = await setup(t)
  const first = await store.createUploaded({ fileName: 'same.kdbx', password: 'pw', generateKeyFile: true })
  const firstInfo = await store.info({ vault: first.session.id })
  const second = await store.createUploaded({ fileName: 'same.kdbx', password: 'pw', generateKeyFile: true })
  const secondInfo = await store.info({ vault: second.session.id })
  assert.equal(firstInfo.fileName, 'same.kdbx')
  assert.equal(secondInfo.fileName, 'same-2.kdbx')
  assert.equal(secondInfo.keyFile.fileName, 'same-2.key')
  assert.notEqual(secondInfo.path, firstInfo.path)
  assert.ok(firstInfo.path.startsWith(vaultRoot))
  assert.ok(secondInfo.path.startsWith(vaultRoot))
  assert.equal((await stat(firstInfo.path)).isFile(), true)
  assert.equal((await stat(secondInfo.path)).isFile(), true)
  assert.equal((await stat(firstInfo.keyFile.path)).isFile(), true)
  assert.equal((await stat(secondInfo.keyFile.path)).isFile(), true)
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

  const source = await hostVaultBytes(dir, 'pw')
  const largeConfigStore = new VaultStore({
    config: { autoLockMinutes: 0, maxUploadBytes: 1024 * 1024 },
    tempRoot: join(dir, 'sessions-large'),
    vaultRoot: join(dir, 'vaults-large'),
  })
  t.after(() => largeConfigStore.dispose())
  const auto = await largeConfigStore.openUploaded({
    fileName: 'auto.kdbx',
    dataBase64: source.toString('base64'),
    password: 'pw',
  })
  const autoPath = auto.path
  const tracked = largeConfigStore.sessions.get(auto.id)
  tracked.lastAccessAt = Date.now() - 2 * 60_000
  largeConfigStore.config.autoLockMinutes = 1
  await largeConfigStore._autoLock()
  assert.equal(largeConfigStore.sessions.has(auto.id), false)
  await assert.rejects(stat(autoPath))

  const disposed = await largeConfigStore.openUploaded({
    fileName: 'dispose.kdbx',
    dataBase64: source.toString('base64'),
    password: 'pw',
  })
  const persistent = await largeConfigStore.createUploaded({
    fileName: 'persist.kdbx',
    password: 'pw',
  })
  const persistentPath = persistent.session.path
  const tempDir = largeConfigStore.tempDir
  assert.ok(tempDir)
  await largeConfigStore.dispose()
  assert.equal(largeConfigStore.tempDir, null)
  await assert.rejects(stat(disposed.path))
  await assert.rejects(stat(tempDir))
  assert.equal((await stat(persistentPath)).mode & 0o777, 0o600)
})

test('workspaces listing, upload and key-file base64 unlock', async (t) => {
  const { dir, store, vaultRoot } = await setup(t)
  const workspacesRoot = join(dir, 'Workspaces')
  store.workspacesRoot = workspacesRoot
  store.config.workspacesRoot = workspacesRoot

  const empty = await store.listWorkspaceVaults()
  assert.equal(empty.root, workspacesRoot)
  assert.equal(empty.vaultDir, vaultRoot)
  assert.deepEqual(empty.files, [])

  const bytes = await hostVaultBytes(dir, 'master', ['Uploaded entry'])
  const first = await store.uploadVault({
    fileName: 'imported.kdbx',
    dataBase64: bytes.toString('base64'),
  })
  assert.equal(first.file.fileName, 'imported.kdbx')
  assert.equal(first.file.relative, 'imported.kdbx')
  assert.equal(first.file.source, 'plugin')
  assert.ok(first.file.path.startsWith(vaultRoot))
  assert.equal(first.file.workspace, '')
  assert.equal((await stat(first.file.path)).mode & 0o777, 0o600)
  assert.deepEqual(await readFile(first.file.path), bytes)

  const second = await store.uploadVault({
    fileName: 'imported.kdbx',
    dataBase64: bytes.toString('base64'),
  })
  assert.equal(second.file.fileName, 'imported-2.kdbx')

  await mkdir(join(workspacesRoot, 'ai'), { recursive: true })
  await writeFile(join(workspacesRoot, 'ai', 'wps.kdbx'), bytes)
  await writeFile(join(workspacesRoot, 'notes.txt'), 'not a vault')
  await assert.rejects(
    store.uploadVault({ fileName: 'bad.kdbx', dataBase64: Buffer.from('nope').toString('base64') }),
    (error) => error.code === 'not-kdbx',
  )

  const listed = await store.listWorkspaceVaults()
  assert.deepEqual(
    listed.files.map((file) => file.relative),
    ['ai/wps.kdbx', 'imported-2.kdbx', 'imported.kdbx'],
  )
  const nested = listed.files.find((file) => file.relative === 'ai/wps.kdbx')
  assert.equal(nested.workspace, 'ai')
  assert.equal(nested.source, 'workspaces')
  const uploaded = listed.files.find((file) => file.relative === 'imported.kdbx')
  assert.equal(uploaded.source, 'plugin')

  const keyedPath = join(workspacesRoot, 'keyed.kdbx')
  const keyPath = join(workspacesRoot, 'keyed.key')
  const keyed = await store.create({
    path: keyedPath,
    name: 'Keyed',
    password: 'pw',
    generateKeyFile: true,
    keyFile: keyPath,
  })
  await store.lock({ vault: keyed.id })
  const keyBase64 = (await readFile(keyPath)).toString('base64')
  const reopened = await store.unlock({
    path: keyedPath,
    password: 'pw',
    keyFileBase64: keyBase64,
    allowSaved: false,
  })
  assert.equal(reopened.path, keyedPath)
  await store.lock({ vault: reopened.id })
  await assert.rejects(
    store.unlock({
      path: keyedPath,
      password: 'pw',
      keyFileBase64: Buffer.from('wrong-key').toString('base64'),
      allowSaved: false,
    }),
    (error) => error.code === 'invalid-credentials',
  )
  const apiHandler = createApiHandler(store)
  const apiListed = await apiCall(apiHandler, { op: 'listWorkspaceVaults' })
  assert.equal(apiListed.status, 200)
  assert.equal(apiListed.json.root, workspacesRoot)
  assert.ok(apiListed.json.files.some((file) => file.relative === 'keyed.kdbx'))
  const apiUploaded = await apiCall(apiHandler, {
    op: 'uploadVault',
    fileName: 'api-upload.kdbx',
    dataBase64: bytes.toString('base64'),
  })
  assert.equal(apiUploaded.status, 200)
  assert.equal(apiUploaded.json.file.source, 'plugin')
  assert.ok(apiUploaded.json.file.path.startsWith(vaultRoot))
})

test('deleting a vault file removes the disk file and closes its open session', async (t) => {
  const { dir, store } = await setup(t)
  const workspacesRoot = join(dir, 'Workspaces')
  store.workspacesRoot = workspacesRoot
  store.config.workspacesRoot = workspacesRoot
  await mkdir(workspacesRoot, { recursive: true })
  const bytes = await hostVaultBytes(dir, 'pw')
  const target = join(workspacesRoot, 'delete-me.kdbx')
  await writeFile(target, bytes)

  const session = await store.unlock({ path: target, password: 'pw', allowSaved: false })
  const result = await store.deleteVaultFile({ path: target })
  assert.equal(result.removed, target)
  await assert.rejects(stat(target), (error) => error.code === 'ENOENT')
  assert.equal(store.sessions.has(session.id), false)

  const outside = join(dir, 'outside.kdbx')
  await writeFile(outside, bytes)
  await assert.rejects(
    store.deleteVaultFile({ path: outside }),
    (error) => error.code === 'path-not-allowed',
  )
  const handler = createApiHandler(store)
  const notFound = await apiCall(handler, { op: 'deleteVaultFile', path: target })
  assert.equal(notFound.status, 404)
})
