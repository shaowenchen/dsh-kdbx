import test from 'node:test'
import assert from 'node:assert/strict'
import {
  clearRecents,
  loadAutoLockSetting,
  loadHiddenFiles,
  loadRecents,
  recordRecent,
  removeRecent,
  saveAutoLockSetting,
  saveHiddenFiles,
  updateRecentHostKeyFile,
} from '../src/recents.js'

const storage = new Map()
globalThis.window = {
  localStorage: {
    getItem(key) {
      return storage.has(key) ? storage.get(key) : null
    },
    setItem(key, value) {
      storage.set(key, String(value))
    },
    removeItem(key) {
      storage.delete(key)
    },
  },
}

test('recent databases dedupe, order, remove and clear', async () => {
  await clearRecents()

  const personal = await recordRecent({ fileName: 'personal.kdbx', name: 'Personal', size: 100 })
  const work = await recordRecent({ fileName: 'work.kdbx', name: 'Work', size: 200 })
  assert.notEqual(personal.id, work.id)

  const personalAgain = await recordRecent({
    fileName: 'personal.kdbx',
    name: 'Personal updated',
    size: 101,
  })
  assert.equal(personalAgain.id, personal.id)
  const listed = await loadRecents()
  assert.equal(listed.length, 2)
  assert.equal(listed[0].fileName, 'personal.kdbx')
  assert.equal(listed[0].name, 'Personal updated')
  assert.equal(listed[0].handle, null)
  assert.ok(listed[0].lastOpenedAt)

  const forced = await recordRecent({
    id: work.id,
    fileName: 'work-renamed.kdbx',
    name: 'Work renamed',
    size: 201,
  })
  assert.equal(forced.id, work.id)
  assert.equal((await loadRecents())[0].id, work.id)

  await removeRecent(personal.id)
  assert.deepEqual((await loadRecents()).map((item) => item.id), [work.id])

  await clearRecents()
  assert.deepEqual(await loadRecents(), [])
})

test('recent databases keep at most ten entries', async () => {
  await clearRecents()
  for (let index = 0; index < 12; index += 1) {
    await recordRecent({ fileName: `vault-${index}.kdbx`, name: `Vault ${index}`, size: index })
  }
  const listed = await loadRecents()
  assert.equal(listed.length, 10)
  assert.equal(listed[0].fileName, 'vault-11.kdbx')
  assert.equal(listed[listed.length - 1].fileName, 'vault-2.kdbx')
  await clearRecents()
})

test('hidden workspace file paths persist and can be restored', () => {
  assert.deepEqual(saveHiddenFiles(['/home/me/Workspaces/a.kdbx', '/home/me/Workspaces/a.kdbx', '']), ['/home/me/Workspaces/a.kdbx'])
  assert.deepEqual(loadHiddenFiles(), ['/home/me/Workspaces/a.kdbx'])
  assert.deepEqual(saveHiddenFiles([]), [])
  assert.deepEqual(loadHiddenFiles(), [])
})

test('auto-lock page setting validates and persists in local storage', () => {
  assert.equal(loadAutoLockSetting(), null)
  assert.equal(saveAutoLockSetting(30), true)
  assert.equal(loadAutoLockSetting(), 30)
  assert.equal(saveAutoLockSetting(0), true)
  assert.equal(loadAutoLockSetting(), 0)
  assert.equal(saveAutoLockSetting(-1), false)
  assert.equal(saveAutoLockSetting(1.5), false)
  assert.equal(saveAutoLockSetting(1441), false)
  assert.equal(loadAutoLockSetting(), 0)
})

test('host vault recents are tracked separately from browser files', async () => {
  await clearRecents()
  const host = await recordRecent({
    fileName: 'personal.kdbx',
    name: 'Personal',
    size: 100,
    hostPath: '/home/me/.dsh/kdbx-vaults/personal.kdbx',
    hostKeyFile: '/home/me/.dsh/kdbx-vaults/personal.key',
  })
  assert.equal(host.hostPath, '/home/me/.dsh/kdbx-vaults/personal.kdbx')
  assert.equal(host.hostKeyFile, '/home/me/.dsh/kdbx-vaults/personal.key')

  const browser = await recordRecent({ fileName: 'personal.kdbx', name: 'Personal', size: 100 })
  assert.notEqual(browser.id, host.id)
  assert.equal(browser.hostPath, undefined)

  const updatedHost = await recordRecent({
    fileName: 'personal.kdbx',
    name: 'Personal updated',
    size: 101,
    hostPath: host.hostPath,
    hostKeyFile: null,
  })
  assert.equal(updatedHost.id, host.id)
  assert.equal(updatedHost.hostKeyFile, null)

  assert.equal(updateRecentHostKeyFile(host.hostPath, '/home/me/.dsh/kdbx-vaults/personal.key'), true)
  const listed = await loadRecents()
  const hostItem = listed.find((item) => item.id === host.id)
  assert.equal(hostItem.hostKeyFile, '/home/me/.dsh/kdbx-vaults/personal.key')
  assert.ok(listed.some((item) => item.id === browser.id && !item.hostPath))

  assert.equal(updateRecentHostKeyFile('/missing.kdbx', '/missing.key'), false)
  await clearRecents()
})
