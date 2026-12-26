import * as React from 'react'
import {
  base64ToBytes,
  downloadBase64,
  fileToBase64,
  post,
  stripOk,
} from './api.js'

const { useCallback, useSyncExternalStore } = React

const localFiles = new Map()
const listeners = new Set()

function emit() {
  for (const listener of [...listeners]) {
    try {
      listener()
    } catch {
      // A UI subscriber failing must not break other vault views.
    }
  }
}

function localError(code, message) {
  const error = new Error(message || code)
  error.code = code
  return error
}

function errorRecord(error) {
  if (!error) return null
  return {
    code: typeof error.code === 'string' && error.code ? error.code : 'local-write-failed',
    message: error instanceof Error ? error.message : String(error),
  }
}

export function isMobileLike() {
  if (typeof window === 'undefined') return false
  const userAgent = typeof navigator !== 'undefined' ? String(navigator.userAgent || '') : ''
  if (/Android|iPhone|iPad|iPod|Mobile|HarmonyOS/i.test(userAgent)) return true
  if (typeof navigator !== 'undefined' && navigator.userAgentData && navigator.userAgentData.mobile) return true
  try {
    if (typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches) return true
  } catch {
    // matchMedia is advisory only.
  }
  return false
}

export function canOpenWithHandle() {
  return typeof window !== 'undefined'
    && typeof window.showOpenFilePicker === 'function'
    && !isMobileLike()
}

export function canSaveWithHandle() {
  return typeof window !== 'undefined'
    && typeof window.showSaveFilePicker === 'function'
    && !isMobileLike()
}

function pickWithInput({ accept, multiple = false } = {}) {
  return new Promise((resolve, reject) => {
    if (typeof document === 'undefined' || !document.body) {
      reject(localError('local-picker-failed', 'The browser file picker is unavailable'))
      return
    }
    const input = document.createElement('input')
    input.type = 'file'
    input.style.position = 'fixed'
    input.style.left = '-10000px'
    input.style.top = '0'
    input.style.width = '1px'
    input.style.height = '1px'
    input.style.opacity = '0'
    if (accept) input.accept = accept
    input.multiple = Boolean(multiple)
    let settled = false
    let focusTimer = null
    const selectionFromInput = () => {
      const file = input.files && input.files[0]
      return file ? { fileName: file.name, file, handle: null } : null
    }
    const onFocus = () => {
      if (focusTimer) clearTimeout(focusTimer)
      focusTimer = setTimeout(() => {
        const picked = selectionFromInput()
        if (picked) finish(picked)
        else finish(null)
      }, 500)
    }
    const cleanup = () => {
      if (focusTimer) clearTimeout(focusTimer)
      if (typeof window !== 'undefined') window.removeEventListener('focus', onFocus)
      input.remove()
    }
    const finish = (value) => {
      if (settled) return
      settled = true
      cleanup()
      resolve(value)
    }
    input.addEventListener('change', () => {
      finish(selectionFromInput())
    })
    input.addEventListener('cancel', () => finish(null))
    document.body.appendChild(input)
    if (typeof window !== 'undefined') window.addEventListener('focus', onFocus)
    try {
      input.click()
    } catch (error) {
      finish(null)
      reject(localError('local-picker-failed', error instanceof Error ? error.message : String(error)))
    }
  })
}

function pickerTypes(description, extensions) {
  if (!Array.isArray(extensions) || extensions.length === 0) return undefined
  return [{
    description: description || 'Files',
    accept: { 'application/octet-stream': extensions },
  }]
}

async function ensureWritePermission(handle) {
  if (!handle || typeof handle.queryPermission !== 'function') return
  let permission = await handle.queryPermission({ mode: 'readwrite' })
  if (permission !== 'granted' && typeof handle.requestPermission === 'function') {
    permission = await handle.requestPermission({ mode: 'readwrite' })
  }
  if (permission !== 'granted') {
    throw localError('local-permission', 'Write permission for the local file was denied')
  }
}

/**
 * Pick a file from the browser's own machine. Desktop Chromium gets a
 * FileSystemFileHandle when writable output is needed; mobile and other
 * browsers use the native <input type=file> picker (system file browser).
 */
export async function pickLocalFile({
  description,
  extensions,
  writable = false,
  multiple = false,
} = {}) {
  if (canOpenWithHandle()) {
    try {
      const options = {
        multiple: Boolean(multiple),
        excludeAcceptAllOption: false,
      }
      if (writable) options.mode = 'readwrite'
      const types = pickerTypes(description, extensions)
      if (types) options.types = types
      const handles = await window.showOpenFilePicker(options)
      const list = multiple ? handles : [handles[0]]
      const picked = []
      for (const handle of list) {
        if (!handle) continue
        let file
        try {
          file = await handle.getFile()
        } catch (error) {
          throw localError('local-read-failed', error instanceof Error ? error.message : String(error))
        }
        let saveHandle = handle
        if (writable) {
          try {
            await ensureWritePermission(handle)
          } catch {
            // Keep the file openable, but fall back to an explicit device download.
            saveHandle = null
          }
        }
        picked.push({ fileName: handle.name || file.name, file, handle: saveHandle })
      }
      if (multiple) return picked
      return picked[0] || null
    } catch (error) {
      if (error && error.name === 'AbortError') return null
      if (error && error.code) throw error
      if (error && ['TypeError', 'SecurityError', 'NotSupportedError', 'NotAllowedError'].includes(error.name)) {
        // Fall through to the plain input picker.
      } else {
        throw localError('local-picker-failed', error instanceof Error ? error.message : String(error))
      }
    }
  }
  // Mobile system pickers often ignore custom extensions such as .kdbx and
  // may hide the file; leaving accept unset keeps every file selectable.
  const accept = !isMobileLike() && Array.isArray(extensions) && extensions.length > 0
    ? extensions.join(',')
    : undefined
  try {
    return await pickWithInput({ accept, multiple })
  } catch (error) {
    if (error && error.code) throw error
    throw localError('local-picker-failed', error instanceof Error ? error.message : String(error))
  }
}

/** Offer the browser save dialog on Chromium; other browsers return null. */
export async function pickLocalSave({ suggestedName, description, extensions } = {}) {
  if (!canSaveWithHandle()) return null
  try {
    const options = { suggestedName: suggestedName || 'vault.kdbx' }
    const types = pickerTypes(description, extensions)
    if (types) options.types = types
    const handle = await window.showSaveFilePicker(options)
    return { fileName: handle.name, handle }
  } catch (error) {
    if (error && error.name === 'AbortError') return null
    if (error && ['TypeError', 'SecurityError', 'NotSupportedError'].includes(error.name)) return null
    throw localError('local-picker-failed', error instanceof Error ? error.message : String(error))
  }
}

export async function readFileBase64(file) {
  try {
    return await fileToBase64(file)
  } catch (error) {
    throw localError('local-read-failed', error instanceof Error ? error.message : String(error))
  }
}

/**
 * Reopen a file from a persisted FileSystemFileHandle. Requests read/write
 * permission while the recent-item click still has user activation; if only
 * read permission is available the caller should treat the handle as absent
 * for write-back purposes.
 */
export async function openStoredHandle(handle) {
  if (!handle || typeof handle.getFile !== 'function') return null
  let writable = true
  try {
    if (typeof handle.requestPermission === 'function') {
      let permission = await handle.requestPermission({ mode: 'readwrite' })
      writable = permission === 'granted'
      if (!writable) {
        permission = await handle.requestPermission({ mode: 'read' })
        if (permission !== 'granted') return null
      }
    } else if (typeof handle.queryPermission === 'function') {
      let permission = await handle.queryPermission({ mode: 'readwrite' })
      writable = permission === 'granted'
      if (!writable) {
        permission = await handle.queryPermission({ mode: 'read' })
        if (permission !== 'granted') return null
      }
    }
    const file = await handle.getFile()
    return { file, handle: writable ? handle : null }
  } catch {
    return null
  }
}

/** Write base64 KDBX/key-file bytes through an existing writable handle. */
export async function writeHandle(handle, dataBase64) {
  if (!handle || typeof handle.createWritable !== 'function') {
    throw localError('local-write-failed', 'The local file is not writable')
  }
  try {
    await ensureWritePermission(handle)
    const bytes = base64ToBytes(dataBase64)
    const writable = await handle.createWritable()
    try {
      await writable.write(new Blob([bytes]))
      await writable.close()
    } catch (error) {
      try {
        await writable.abort?.()
      } catch {
        // Aborting a failed stream is best-effort.
      }
      throw error
    }
  } catch (error) {
    if (error && error.code) throw error
    const name = error && error.name
    if (name === 'NotAllowedError' || name === 'SecurityError') {
      throw localError('local-permission', 'Write permission for the local file was denied')
    }
    throw localError('local-write-failed', error instanceof Error ? error.message : String(error))
  }
}

export function getLocalFile(vaultId) {
  return localFiles.get(vaultId) || null
}

export function subscribeLocalFiles(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function updateLocalFile(vaultId, patch = {}) {
  if (!vaultId) return null
  const existing = localFiles.get(vaultId) || {
    id: vaultId,
    fileName: 'vault.kdbx',
    handle: null,
    needsDownload: false,
    lastError: null,
    lastSyncedAt: null,
  }
  const next = { ...existing, ...patch, id: vaultId }
  localFiles.set(vaultId, next)
  emit()
  return next
}

export function registerLocalFile(vaultId, { fileName, handle, needsDownload } = {}) {
  if (!vaultId) return null
  const existing = localFiles.get(vaultId)
  return updateLocalFile(vaultId, {
    fileName: fileName || existing?.fileName || 'vault.kdbx',
    handle: handle !== undefined ? handle : (existing?.handle ?? null),
    ...(needsDownload !== undefined ? { needsDownload: Boolean(needsDownload) } : {}),
  })
}

export function forgetLocalFile(vaultId) {
  if (!vaultId) return
  if (localFiles.delete(vaultId)) emit()
}

export function useLocalFile(vaultId) {
  const subscribe = useCallback((listener) => subscribeLocalFiles(listener), [])
  const getSnapshot = useCallback(() => getLocalFile(vaultId), [vaultId])
  return useSyncExternalStore(subscribe, getSnapshot, () => null)
}

async function writeOrMarkDownload(vaultId, info, exported) {
  const entry = getLocalFile(vaultId)
  if (!entry) return
  if (!entry.handle) {
    updateLocalFile(vaultId, {
      fileName: (info && info.fileName) || entry.fileName,
      needsDownload: true,
    })
    return
  }
  try {
    let result = exported && typeof exported === 'object' ? exported : null
    if (!result || typeof result.dataBase64 !== 'string') {
      result = stripOk(await post('exportBytes', { vault: vaultId }))
    }
    await writeHandle(entry.handle, result.dataBase64)
    updateLocalFile(vaultId, {
      fileName: result.fileName || entry.fileName,
      needsDownload: false,
      lastError: null,
      lastSyncedAt: Date.now(),
    })
  } catch (error) {
    updateLocalFile(vaultId, {
      needsDownload: true,
      lastError: errorRecord(error),
    })
  }
}

/** Save on the Host, then write the same bytes back to the browser's file (when available). */
export async function saveVault(vaultId, { force = false } = {}) {
  const entry = getLocalFile(vaultId)
  const response = stripOk(await post('save', {
    vault: vaultId,
    force: Boolean(force),
    ...(entry && entry.handle ? { includeData: true } : {}),
  }))
  const { exported, ...info } = response
  await writeOrMarkDownload(vaultId, info, exported)
  return info
}

/** Sync after a Host operation that has already written the work copy. */
export async function syncVaultAfterHostSave(vaultId) {
  await writeOrMarkDownload(vaultId, null, null)
}

/** Save and explicitly deliver the bytes to the user's device (download or handle write). */
export async function saveToDevice(vaultId, { force = false } = {}) {
  const entry = getLocalFile(vaultId)
  const info = stripOk(await post('save', { vault: vaultId, force: Boolean(force) }))
  const exported = stripOk(await post('exportBytes', { vault: vaultId, force: Boolean(force) }))
  const fileName = exported.fileName || entry?.fileName || info.fileName || 'vault.kdbx'
  if (entry && entry.handle) {
    try {
      await writeHandle(entry.handle, exported.dataBase64)
      updateLocalFile(vaultId, {
        fileName,
        needsDownload: false,
        lastError: null,
        lastSyncedAt: Date.now(),
      })
    } catch (error) {
      updateLocalFile(vaultId, {
        needsDownload: true,
        lastError: errorRecord(error),
      })
      throw error
    }
  } else {
    downloadBase64(fileName, exported.dataBase64)
    if (entry) {
      updateLocalFile(vaultId, {
        fileName,
        needsDownload: false,
        lastError: null,
        lastSyncedAt: Date.now(),
      })
    }
  }
  return { info, fileName }
}

/** Download a fresh copy even when a writable handle exists (fallback for a failed write). */
export async function downloadVaultCopy(vaultId, { force = false } = {}) {
  const entry = getLocalFile(vaultId)
  const info = stripOk(await post('save', { vault: vaultId, force: Boolean(force) }))
  const exported = stripOk(await post('exportBytes', { vault: vaultId, force: Boolean(force) }))
  const fileName = exported.fileName || entry?.fileName || info.fileName || 'vault.kdbx'
  downloadBase64(fileName, exported.dataBase64)
  if (entry) {
    updateLocalFile(vaultId, {
      fileName,
      ...(entry.handle ? {} : { needsDownload: false, lastError: null }),
    })
  }
  return { info, fileName }
}

/** Re-read the local file (handle, or a fresh picker choice) into the Host work copy. */
export async function reloadVaultFromLocal(vaultId, { force = true } = {}) {
  const entry = getLocalFile(vaultId)
  let file
  let pickedHandle = null
  if (entry && entry.handle) {
    try {
      file = await entry.handle.getFile()
    } catch (error) {
      throw localError('local-read-failed', error instanceof Error ? error.message : String(error))
    }
  } else {
    const picked = await pickLocalFile({
      description: 'KDBX',
      extensions: ['.kdbx'],
      writable: true,
    })
    if (!picked) return null
    file = picked.file
    pickedHandle = picked.handle || null
  }
  const dataBase64 = await readFileBase64(file)
  const info = stripOk(await post('reloadUploaded', {
    vault: vaultId,
    dataBase64,
    force: Boolean(force),
  }))
  updateLocalFile(vaultId, {
    fileName: file.name || entry?.fileName || info.fileName,
    handle: pickedHandle || entry?.handle || null,
    needsDownload: false,
    lastError: null,
    lastSyncedAt: Date.now(),
  })
  return info
}

export function describeLocalError(error) {
  return errorRecord(error)
}
