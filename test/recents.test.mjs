import test from 'node:test'
import assert from 'node:assert/strict'
import { clearRecents, loadRecents, recordRecent, removeRecent } from '../src/recents.js'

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
