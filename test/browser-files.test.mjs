import test from 'node:test'
import assert from 'node:assert/strict'
import {
  forgetLocalFile,
  getLocalFile,
  openStoredHandle,
  registerLocalFile,
  saveVault,
  syncVaultAfterHostSave,
} from '../src/browser-files.js'

function mockFetch(t, responder) {
  const original = globalThis.fetch
  const calls = []
  globalThis.fetch = async (url, options) => {
    const body = JSON.parse(options.body)
    calls.push(body)
    const payload = await responder(body, calls.length)
    return new Response(JSON.stringify(payload), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    })
  }
  t.after(() => {
    globalThis.fetch = original
  })
  return calls
}

function writableHandle() {
  const writes = []
  return {
    writes,
    handle: {
      name: 'vault.kdbx',
      async queryPermission() {
        return 'granted'
      },
      async createWritable() {
        return {
          async write(chunk) {
            writes.push(Buffer.from(await chunk.arrayBuffer()))
          },
          async close() {},
          async abort() {},
        }
      },
    },
  }
}

test('browser save writes the exported bytes back through a file handle', async (t) => {
  const { handle, writes } = writableHandle()
  registerLocalFile('handle-vault', { fileName: 'vault.kdbx', handle })
  const calls = mockFetch(t, (body) => {
    assert.equal(body.op, 'save')
    assert.equal(body.includeData, true)
    return {
      ok: true,
      id: 'handle-vault',
      fileName: 'vault.kdbx',
      revision: 2,
      exported: { fileName: 'vault.kdbx', dataBase64: Buffer.from('hello').toString('base64') },
    }
  })

  const info = await saveVault('handle-vault')
  assert.equal(info.revision, 2)
  assert.equal(calls.length, 1)
  assert.equal(writes.length, 1)
  assert.equal(writes[0].toString(), 'hello')
  const local = getLocalFile('handle-vault')
  assert.equal(local.needsDownload, false)
  assert.equal(local.lastError, null)
  forgetLocalFile('handle-vault')
})

test('browser saves without a handle require an explicit device download', async (t) => {
  registerLocalFile('download-vault', { fileName: 'download.kdbx', handle: null })
  const calls = mockFetch(t, (body) => {
    assert.equal(body.op, 'save')
    assert.equal(body.includeData, undefined)
    return { ok: true, id: 'download-vault', fileName: 'download.kdbx', dirty: false }
  })

  await saveVault('download-vault')
  assert.equal(calls.length, 1)
  const local = getLocalFile('download-vault')
  assert.equal(local.needsDownload, true)
  assert.equal(local.fileName, 'download.kdbx')

  await syncVaultAfterHostSave('download-vault')
  assert.equal(calls.length, 1)
  forgetLocalFile('download-vault')
})

test('a failed local write is surfaced in the registry without failing the Host save', async (t) => {
  registerLocalFile('broken-vault', {
    fileName: 'broken.kdbx',
    handle: {
      name: 'broken.kdbx',
      async queryPermission() {
        return 'granted'
      },
      async createWritable() {
        throw new Error('disk is full')
      },
    },
  })
  const calls = mockFetch(t, (body) => {
    if (body.op === 'save') {
      return {
        ok: true,
        id: 'broken-vault',
        revision: 3,
        exported: { fileName: 'broken.kdbx', dataBase64: 'aGVsbG8=' },
      }
    }
    throw new Error(`unexpected op ${body.op}`)
  })

  const info = await saveVault('broken-vault')
  assert.equal(info.revision, 3)
  assert.equal(calls.length, 1)
  const local = getLocalFile('broken-vault')
  assert.equal(local.needsDownload, true)
  assert.equal(local.lastError.code, 'local-write-failed')
  assert.match(local.lastError.message, /disk is full/)
  forgetLocalFile('broken-vault')
})

test('re-registering a vault keeps its file handle', () => {
  const { handle } = writableHandle()
  registerLocalFile('keep-handle', { fileName: 'one.kdbx', handle })
  registerLocalFile('keep-handle', { fileName: 'two.kdbx' })
  const local = getLocalFile('keep-handle')
  assert.equal(local.fileName, 'two.kdbx')
  assert.equal(local.handle, handle)
  forgetLocalFile('keep-handle')
})

test('stored handles reopen when permission is granted and degrade to read-only or picker', async () => {
  const file = { name: 'stored.kdbx' }
  const writable = {
    async requestPermission() {
      return 'granted'
    },
    async getFile() {
      return file
    },
  }
  assert.deepEqual(await openStoredHandle(writable), { file, handle: writable })

  const readOnly = {
    async requestPermission({ mode }) {
      return mode === 'read' ? 'granted' : 'denied'
    },
    async getFile() {
      return file
    },
  }
  assert.deepEqual(await openStoredHandle(readOnly), { file, handle: null })

  const denied = {
    async requestPermission() {
      return 'denied'
    },
    async getFile() {
      throw new Error('should not be called')
    },
  }
  assert.equal(await openStoredHandle(denied), null)
})
