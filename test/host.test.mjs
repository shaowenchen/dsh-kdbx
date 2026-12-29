import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApiHandler } from '../lib/api.js'
import { buildZenityArgs } from '../lib/file-dialog.js'
import { createKdbxTool, createVaultTool } from '../lib/tools.js'
import { VaultStore } from '../lib/vault-store.js'

async function setupStore(t, config = {}) {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-kdbx-host-'))
  const store = new VaultStore({ config: { autoLockMinutes: 0, ...config } })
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

test('HTTP API creates, edits, saves, locks and reports errors', async (t) => {
  const { dir, store } = await setupStore(t)
  const handler = createApiHandler(store)
  const file = join(dir, 'api.kdbx')

  let result = await apiCall(handler, { op: 'create', path: file, name: 'API vault', password: 'master' })
  assert.equal(result.status, 200)
  assert.equal(result.json.ok, true)
  assert.equal(result.json.created, true)
  const vault = result.json.id
  assert.ok(vault)

  const tree = await apiCall(handler, { op: 'tree', vault })
  assert.equal(tree.status, 200)
  const rootId = tree.json.tree.id

  const group = await apiCall(handler, { op: 'createGroup', vault, parentId: rootId, name: 'API group' })
  assert.equal(group.json.groups.some((item) => item.name === 'API group'), true)
  const groupId = group.json.groups.find((item) => item.name === 'API group').id

  const created = await apiCall(handler, {
    op: 'createEntry',
    vault,
    groupId,
    fields: { Title: 'API entry', UserName: 'alice', Password: 'secret' },
    tags: ['api'],
  })
  assert.equal(created.status, 200)
  assert.equal(created.json.password, 'secret')
  const entryId = created.json.id

  const listed = await apiCall(handler, { op: 'list', vault, groupId })
  assert.equal(listed.json.total, 1)
  assert.equal(listed.json.entries[0].title, 'API entry')

  const fetched = await apiCall(handler, { op: 'get', vault, entryId })
  assert.equal(fetched.json.password, 'secret')

  const generated = await apiCall(handler, { op: 'generatePassword', vault, length: 24 })
  assert.equal(generated.json.value.length, 24)

  const saved = await apiCall(handler, { op: 'save', vault })
  assert.equal(saved.json.dirty, false)

  const locked = await apiCall(handler, { op: 'lock', vault })
  assert.equal(locked.json.locked, true)

  const afterLock = await apiCall(handler, { op: 'list', vault })
  assert.equal(afterLock.status, 423)
  assert.equal(afterLock.json.code, 'vault-locked')

  const badUnlock = await apiCall(handler, { op: 'unlock', path: file, password: 'nope' })
  assert.equal(badUnlock.status, 401)
  assert.equal(badUnlock.json.code, 'invalid-credentials')

  const unlocked = await apiCall(handler, { op: 'unlock', path: file, password: 'master' })
  assert.equal(unlocked.status, 200)
  assert.equal(unlocked.json.unlocked, true)

  const touched = await apiCall(handler, { op: 'touch', vault })
  assert.equal(touched.status, 200)
  assert.equal(typeof touched.json.lastAccessAt, 'string')

  const unknown = await apiCall(handler, { op: 'not-a-real-op' })
  assert.equal(unknown.status, 400)
  assert.equal(unknown.json.code, 'invalid-argument')

  const badJson = await handler(new Request('http://localhost/api/dsh.kdbx', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: '{',
  }))
  assert.equal(badJson.status, 400)
  assert.equal((await badJson.json()).ok, false)

  const getStatus = await handler(new Request('http://localhost/api/dsh.kdbx', { method: 'GET' }))
  assert.equal(getStatus.status, 200)
  assert.equal((await getStatus.json()).vaults.length, 1)
})

test('agent tools use passwordEnv, mask secrets, auto-save and enforce config gates', async (t) => {
  const { dir, store } = await setupStore(t)
  const vaultTool = createVaultTool(store)
  const kdbxTool = createKdbxTool(store)
  const file = join(dir, 'tools.kdbx')
  process.env.DSH_KDBX_TEST_PASSWORD = 'tool-password'
  t.after(() => {
    delete process.env.DSH_KDBX_TEST_PASSWORD
  })

  const created = await vaultTool.execute({
    action: 'create',
    path: file,
    name: 'Tool vault',
    passwordEnv: 'DSH_KDBX_TEST_PASSWORD',
  })
  assert.equal(created.created, true)
  const vault = created.id

  const entry = await kdbxTool.execute({
    action: 'create_entry',
    vault,
    fields: { Title: 'Tool entry', UserName: 'alice', Password: 'secret-value' },
  })
  assert.equal(entry.saved, true)
  assert.equal(entry.entry.password, null)
  assert.equal(entry.entry.hasPassword, true)
  const entryId = entry.entry.id

  const masked = await kdbxTool.execute({ action: 'get_entry', vault, entryId })
  assert.equal(masked.password, null)
  const revealed = await kdbxTool.execute({ action: 'get_entry', vault, entryId, reveal: true })
  assert.equal(revealed.password, 'secret-value')

  await kdbxTool.execute({
    action: 'update_entry',
    vault,
    entryId,
    fields: { Title: 'Tool entry', UserName: 'alice', Password: 'secret-value', Secret: 'hidden-value' },
    protectedFields: ['Secret'],
  })
  const withSecret = await kdbxTool.execute({ action: 'get_entry', vault, entryId, reveal: true })
  assert.equal(withSecret.fields.find((field) => field.name === 'Secret').protected, true)
  assert.equal(withSecret.fields.find((field) => field.name === 'Secret').value, 'hidden-value')

  await kdbxTool.execute({
    action: 'add_attachment',
    vault,
    entryId,
    name: 'note.txt',
    dataBase64: Buffer.from('attached-content').toString('base64'),
  })
  await assert.rejects(
    kdbxTool.execute({ action: 'get_attachment', vault, entryId, name: 'note.txt' }),
    (error) => /reveal-required/.test(error.message),
  )
  const attachment = await kdbxTool.execute({
    action: 'get_attachment',
    vault,
    entryId,
    name: 'note.txt',
    reveal: true,
  })
  assert.equal(Buffer.from(attachment.dataBase64, 'base64').toString(), 'attached-content')

  const generated = await kdbxTool.execute({ action: 'generate_password', length: 16 })
  assert.equal(generated.value.length, 16)

  await vaultTool.execute({ action: 'lock', vault })
  const reopened = await vaultTool.execute({
    action: 'unlock',
    path: file,
    passwordEnv: 'DSH_KDBX_TEST_PASSWORD',
  })
  assert.equal(reopened.unlocked, true)
  const list = await kdbxTool.execute({ action: 'list_entries', vault })
  assert.equal(list.total, 1)

  await assert.rejects(
    vaultTool.execute({ action: 'unlock', path: file, password: 'raw' }),
    (error) => /raw-password-disabled/.test(error.message),
  )

  store.config.allowAgentReveal = false
  await assert.rejects(
    kdbxTool.execute({ action: 'get_entry', vault, entryId, reveal: true }),
    (error) => /reveal-disabled/.test(error.message),
  )
  store.config.allowAgentReveal = true

  store.config.allowAgentMutations = false
  await assert.rejects(
    kdbxTool.execute({ action: 'update_entry', vault, entryId, fields: { Title: 'Nope' } }),
    (error) => /mutations-disabled/.test(error.message),
  )
  store.config.allowAgentMutations = true

  const totp = await kdbxTool.execute({ action: 'get_entry', vault, entryId, reveal: true })
  assert.equal(totp.title, 'Tool entry')
})

test('in-app file browsing lists directories and KDBX files without exposing hidden files', async (t) => {
  const { dir, store } = await setupStore(t)
  await mkdir(join(dir, 'folder'))
  await writeFile(join(dir, 'one.kdbx'), 'one')
  await writeFile(join(dir, 'notes.txt'), 'notes')
  await writeFile(join(dir, '.hidden.kdbx'), 'hidden')
  await writeFile(join(dir, 'folder', 'nested.kdbx'), 'nested')

  const kdbx = await store.browse({ path: dir, filter: 'kdbx' })
  assert.equal(kdbx.path, dir)
  assert.deepEqual(kdbx.directories.map((item) => item.name), ['folder'])
  assert.deepEqual(kdbx.files.map((item) => item.name), ['one.kdbx'])
  assert.equal(kdbx.parent, join(dir, '..'))

  const all = await store.browse({ path: join(dir, 'one.kdbx'), filter: 'any' })
  assert.equal(all.path, dir)
  assert.deepEqual(all.files.map((item) => item.name), ['notes.txt', 'one.kdbx'])

  const nested = await store.browse({ path: join(dir, 'folder'), filter: 'kdbx' })
  assert.deepEqual(nested.files.map((item) => item.name), ['nested.kdbx'])

  const newPath = await store.resolvePath({ directory: dir, name: 'new.kdbx' })
  assert.equal(newPath.path, join(dir, 'new.kdbx'))
  assert.equal(newPath.exists, false)
  const existing = await store.resolvePath({ directory: dir, name: 'one.kdbx' })
  assert.equal(existing.exists, true)
  await assert.rejects(
    store.resolvePath({ directory: dir, name: '../escape.kdbx' }),
    (error) => error.code === 'invalid-argument',
  )
})

test('native file dialog arguments are passed as separate exec arguments', () => {
  const save = buildZenityArgs({
    mode: 'save',
    filter: 'kdbx',
    title: 'Choose vault',
    startDir: '/home/me/Vaults',
    defaultName: 'vault.kdbx',
  })
  assert.ok(save.includes('--save'))
  assert.ok(save.includes('--filename=/home/me/Vaults/vault.kdbx'))
  assert.ok(save.includes('--file-filter=KeePass KDBX | *.kdbx *.KDBX'))
  assert.ok(save.includes('--title=Choose vault'))

  const open = buildZenityArgs({
    mode: 'open',
    filter: 'any',
    title: 'Open key file',
    startDir: '/home/me',
  })
  assert.ok(open.includes('--filename=/home/me/'))
  assert.equal(open.some((arg) => arg.startsWith('--save')), false)
  assert.equal(open.some((arg) => arg.startsWith('--file-filter')), false)
})

test('HTTP API updates the auto-lock setting at runtime', async (t) => {
  const { store } = await setupStore(t)
  const handler = createApiHandler(store)

  let result = await apiCall(handler, { op: 'updateSettings', autoLockMinutes: 30 })
  assert.equal(result.status, 200)
  assert.equal(result.json.config.autoLockMinutes, 30)
  assert.equal(store.config.autoLockMinutes, 30)

  result = await apiCall(handler, { op: 'updateSettings', autoLockMinutes: 0 })
  assert.equal(result.status, 200)
  assert.equal(result.json.config.autoLockMinutes, 0)

  result = await apiCall(handler, { op: 'updateSettings', autoLockMinutes: -1 })
  assert.equal(result.status, 400)
  result = await apiCall(handler, { op: 'updateSettings', autoLockMinutes: 1.5 })
  assert.equal(result.status, 400)

  result = await apiCall(handler, { op: 'status' })
  assert.equal(result.status, 200)
  assert.equal(result.json.config.autoLockMinutes, 0)
})
