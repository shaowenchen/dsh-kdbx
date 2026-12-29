const STORAGE_KEY = 'dsh-kdbx.recents.v2'
const HIDDEN_KEY = 'dsh-kdbx.hidden-files.v1'
const AUTO_LOCK_KEY = 'dsh-kdbx.auto-lock-minutes.v1'
const DB_NAME = 'dsh-kdbx'
const HANDLE_STORE = 'file-handles'
const MAX_RECENTS = 10

let metaCache
let dbPromise

export function loadHiddenFiles() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return []
    const parsed = JSON.parse(window.localStorage.getItem(HIDDEN_KEY) || '[]')
    if (!Array.isArray(parsed)) return []
    return [...new Set(parsed.filter((item) => typeof item === 'string' && item.trim() !== ''))]
  } catch {
    return []
  }
}

export function saveHiddenFiles(paths) {
  const list = [...new Set((Array.isArray(paths) ? paths : []).filter((item) => typeof item === 'string' && item.trim() !== ''))]
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(HIDDEN_KEY, JSON.stringify(list))
    }
  } catch {
    // Hiding files remains effective for this page when storage is unavailable.
  }
  return list
}

export function loadAutoLockSetting() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null
    const raw = window.localStorage.getItem(AUTO_LOCK_KEY)
    if (raw === null || raw === '') return null
    const value = Number(raw)
    if (!Number.isInteger(value) || value < 0 || value > 1440) return null
    return value
  } catch {
    return null
  }
}

export function saveAutoLockSetting(minutes) {
  const value = Number(minutes)
  if (!Number.isInteger(value) || value < 0 || value > 1440) return false
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(AUTO_LOCK_KEY, String(value))
    }
  } catch {
    // The Host value still applies for the current page when storage is unavailable.
  }
  return true
}

function newId() {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID()
  } catch {
    // Fall back to a timestamp-based id.
  }
  return `r-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

function normalizeItem(item) {
  if (!item || typeof item !== 'object') return null
  if (typeof item.id !== 'string' || !item.id.trim()) return null
  if (typeof item.fileName !== 'string' || !item.fileName.trim()) return null
  const lastOpenedAt = typeof item.lastOpenedAt === 'string' ? item.lastOpenedAt : null
  const size = Number(item.size)
  const hostPath = typeof item.hostPath === 'string' && item.hostPath.trim() ? item.hostPath.trim() : null
  const hostKeyFile = typeof item.hostKeyFile === 'string' && item.hostKeyFile.trim() ? item.hostKeyFile.trim() : null
  return {
    id: item.id,
    fileName: item.fileName,
    name: typeof item.name === 'string' ? item.name : '',
    size: Number.isFinite(size) && size >= 0 ? size : null,
    lastOpenedAt,
    hostPath,
    hostKeyFile,
  }
}

function loadMeta() {
  if (metaCache) return metaCache
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      metaCache = []
      return metaCache
    }
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      metaCache = []
      return metaCache
    }
    const parsed = JSON.parse(raw)
    const items = Array.isArray(parsed) ? parsed.map(normalizeItem).filter(Boolean) : []
    items.sort((a, b) => String(b.lastOpenedAt || '').localeCompare(String(a.lastOpenedAt || '')))
    metaCache = items.slice(0, MAX_RECENTS)
  } catch {
    metaCache = []
  }
  return metaCache
}

function saveMeta(items) {
  metaCache = items.slice(0, MAX_RECENTS)
  try {
    if (typeof window === 'undefined' || !window.localStorage) return
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(metaCache))
  } catch {
    // Recents remain available in memory for this page when storage is unavailable.
  }
}

function openDb() {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null)
  if (!dbPromise) {
    dbPromise = new Promise((resolve) => {
      try {
        const request = indexedDB.open(DB_NAME, 1)
        request.onupgradeneeded = () => {
          const db = request.result
          if (!db.objectStoreNames.contains(HANDLE_STORE)) db.createObjectStore(HANDLE_STORE)
        }
        request.onsuccess = () => {
          const db = request.result
          db.onversionchange = () => {
            try {
              db.close()
            } catch {
              // Closing is best-effort.
            }
          }
          resolve(db)
        }
        request.onerror = () => resolve(null)
        request.onblocked = () => resolve(null)
      } catch {
        resolve(null)
      }
    })
  }
  return dbPromise
}

async function withStore(mode, operation) {
  const db = await openDb()
  if (!db) return null
  return new Promise((resolve) => {
    try {
      const transaction = db.transaction(HANDLE_STORE, mode)
      const store = transaction.objectStore(HANDLE_STORE)
      const request = operation(store)
      let result = null
      if (request) {
        request.onsuccess = () => {
          result = request.result ?? null
        }
      }
      transaction.oncomplete = () => resolve(mode === 'readonly' ? result : true)
      transaction.onerror = () => resolve(null)
      transaction.onabort = () => resolve(null)
    } catch {
      resolve(null)
    }
  })
}

function getStoredHandle(id) {
  return withStore('readonly', (store) => store.get(id))
}

async function putStoredHandle(id, handle) {
  await withStore('readwrite', (store) => store.put(handle, id))
}

async function deleteStoredHandle(id) {
  await withStore('readwrite', (store) => store.delete(id))
}

async function clearStoredHandles() {
  await withStore('readwrite', (store) => store.clear())
}

export async function loadRecents() {
  const items = loadMeta()
  const withHandles = []
  for (const item of items) {
    const handle = item.hostPath ? null : await getStoredHandle(item.id)
    withHandles.push({ ...item, handle: handle || null })
  }
  return withHandles
}

export async function recordRecent({
  id: preferredId,
  fileName,
  name,
  size,
  handle,
  hostPath,
  hostKeyFile,
} = {}) {
  const displayName = typeof fileName === 'string' && fileName.trim() ? fileName.trim() : 'vault.kdbx'
  const safeHostPath = typeof hostPath === 'string' && hostPath.trim() ? hostPath.trim() : null
  const hasHostKeyFile = hostKeyFile !== undefined
  const safeHostKeyFile = typeof hostKeyFile === 'string' && hostKeyFile.trim() ? hostKeyFile.trim() : null
  const items = [...loadMeta()]
  let existingIndex = -1

  if (typeof preferredId === 'string' && preferredId) {
    existingIndex = items.findIndex((item) => item.id === preferredId)
  }
  if (existingIndex < 0 && safeHostPath) {
    existingIndex = items.findIndex((item) => item.hostPath === safeHostPath)
  }
  if (existingIndex < 0) {
    if (handle) {
      for (let index = 0; index < items.length; index += 1) {
        if (items[index].hostPath) continue
        const stored = await getStoredHandle(items[index].id)
        if (!stored) continue
        try {
          if (stored === handle || (typeof stored.isSameEntry === 'function' && await stored.isSameEntry(handle))) {
            existingIndex = index
            break
          }
        } catch {
          // A stale handle should not prevent recording the new one.
        }
      }
      if (existingIndex < 0) {
        const byName = items.findIndex((item) => !item.hostPath && item.fileName === displayName)
        if (byName >= 0) {
          const stored = await getStoredHandle(items[byName].id)
          if (!stored) existingIndex = byName
        }
      }
    } else {
      existingIndex = items.findIndex((item) => !item.hostPath && item.fileName === displayName)
    }
  }

  let id
  if (existingIndex >= 0) {
    id = items[existingIndex].id
    items.splice(existingIndex, 1)
  } else if (typeof preferredId === 'string' && preferredId) {
    id = preferredId
  } else {
    id = newId()
  }

  const numericSize = Number(size)
  const item = {
    id,
    fileName: displayName,
    name: typeof name === 'string' ? name : '',
    size: Number.isFinite(numericSize) && numericSize >= 0 ? numericSize : null,
    lastOpenedAt: new Date().toISOString(),
    ...(safeHostPath ? { hostPath: safeHostPath } : {}),
    ...(safeHostPath && hasHostKeyFile ? { hostKeyFile: safeHostKeyFile } : {}),
  }
  items.unshift(item)
  const keep = items.slice(0, MAX_RECENTS)
  const dropped = items.slice(MAX_RECENTS)
  saveMeta(keep)
  for (const old of dropped) await deleteStoredHandle(old.id)
  if (handle) await putStoredHandle(id, handle)
  return { ...item, handle: handle || null }
}

export function updateRecentHostKeyFile(hostPath, keyFile) {
  const target = typeof hostPath === 'string' && hostPath.trim() ? hostPath.trim() : ''
  if (!target) return false
  const nextKeyFile = typeof keyFile === 'string' && keyFile.trim() ? keyFile.trim() : null
  let changed = false
  const items = loadMeta().map((item) => {
    if (item.hostPath !== target) return item
    if ((item.hostKeyFile || null) === nextKeyFile) return item
    changed = true
    return { ...item, hostKeyFile: nextKeyFile }
  })
  if (changed) saveMeta(items)
  return changed
}

export async function removeRecent(id) {
  if (!id) return
  const items = loadMeta().filter((item) => item.id !== id)
  saveMeta(items)
  await deleteStoredHandle(id)
}

export async function forgetRecentHandle(id) {
  if (!id) return
  await deleteStoredHandle(id)
}

export async function clearRecents() {
  saveMeta([])
  await clearStoredHandles()
}
