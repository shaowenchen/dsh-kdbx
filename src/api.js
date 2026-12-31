export const API_ENDPOINT = 'api/dsh.kdbx'
export const RECENT_KEY = 'dsh-kdbx.recent.v1'
export const STANDARD_FIELDS = ['Title', 'UserName', 'Password', 'URL', 'Notes']

const ERROR_KEYS = {
  'invalid-credentials': 'errors.invalidCredentials',
  'vault-locked': 'errors.locked',
  'file-exists': 'errors.fileExists',
  'file-changed': 'errors.fileChanged',
  'file-not-found': 'errors.fileNotFound',
  'not-kdbx': 'errors.notKdbx',
  'unsupported-format': 'errors.unsupported',
  'unsupported-feature': 'errors.unsupported',
  'file-corrupt': 'errors.corrupt',
  'invalid-keyfile': 'errors.keyfile',
  'too-large': 'errors.tooLarge',
  'path-not-allowed': 'errors.pathNotAllowed',
  'raw-password-disabled': 'errors.rawPasswordDisabled',
  'reveal-disabled': 'errors.revealDisabled',
  'mutations-disabled': 'errors.mutationsDisabled',
  'entry-not-found': 'errors.notFound',
  'group-not-found': 'errors.notFound',
  'attachment-not-found': 'errors.notFound',
  'custom-icon-not-found': 'errors.notFound',
  'too-many-vaults': 'errors.tooManyVaults',
  'vault-dirty': 'errors.vaultDirty',
  'local-write-failed': 'errors.localWriteFailed',
  'local-permission': 'errors.localWritePermission',
  'local-picker-failed': 'errors.localPickerFailed',
  'local-read-failed': 'errors.localReadFailed',
}

export function interpolate(template, params) {
  let text = typeof template === 'string' ? template : ''
  if (!params || typeof params !== 'object') return text
  for (const [key, value] of Object.entries(params)) {
    text = text.split(`{${key}}`).join(value === undefined || value === null ? '' : String(value))
  }
  return text
}

export function makeT(bound) {
  return (key, params) => {
    let template
    try {
      template = typeof bound === 'function' ? bound(key) : undefined
    } catch {
      template = undefined
    }
    if (template === undefined || template === null || template === '') template = key
    return interpolate(template, params)
  }
}

export function describeError(tt, error) {
  const code = error && typeof error === 'object' ? error.code : undefined
  const message = error instanceof Error ? error.message : String(error ?? '')
  if (code === 'unsupported-feature' && message) return message
  if (code === 'attachment-exists') return tt('entry.attachmentExisting')
  const key = code ? ERROR_KEYS[code] : undefined
  if (key) return tt(key, { message })
  if (/key file|keyfile/i.test(message)) return tt('errors.keyfile')
  if (/not a KDBX|BadSignature/i.test(message)) return tt('errors.notKdbx')
  if (/password|InvalidKey|credential/i.test(message) && /incorrect|invalid/i.test(message)) {
    return tt('errors.invalidCredentials')
  }
  return tt('errors.generic', { message })
}

export async function post(op, payload = {}) {
  let response
  try {
    response = await fetch(API_ENDPOINT, {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'content-type': 'application/json',
        accept: 'application/json',
      },
      body: JSON.stringify({ op, ...payload }),
    })
  } catch (error) {
    throw Object.assign(new Error(error instanceof Error ? error.message : 'Network request failed'), { code: 'network' })
  }
  let data
  try {
    data = await response.json()
  } catch {
    data = undefined
  }
  if (!response.ok || !data || data.ok === false) {
    const error = new Error(
      data && typeof data.error === 'string' ? data.error : `Request failed (${response.status})`,
    )
    error.code = data && typeof data.code === 'string' ? data.code : 'http-failed'
    error.details = data && data.details
    error.status = response.status
    throw error
  }
  return data
}

export function stripOk(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return value
  const { ok: _ok, ...rest } = value
  return rest
}

export function readRecent() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return []
    const raw = window.localStorage.getItem(RECENT_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((item) => item && typeof item.path === 'string' && item.path.trim() !== '')
      .slice(0, 12)
      .map((item) => ({ path: item.path, name: typeof item.name === 'string' ? item.name : '' }))
  } catch {
    return []
  }
}

export function rememberRecent(path, name) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return
    if (typeof path !== 'string' || !path.trim()) return
    const next = [{ path, name: typeof name === 'string' ? name : '' }]
      .concat(readRecent().filter((item) => item.path !== path))
      .slice(0, 8)
    window.localStorage.setItem(RECENT_KEY, JSON.stringify(next))
  } catch {
    // localStorage can be unavailable; recents are optional.
  }
}

export function splitTags(text) {
  return [...new Set(String(text || '').split(/[,;]/).map((tag) => tag.trim()).filter(Boolean))]
}

export function toDateTimeLocal(iso) {
  if (!iso) return ''
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function fromDateTimeLocal(value) {
  if (!value) return null
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return null
  return date.toISOString()
}

export function formatDateTime(iso) {
  if (!iso) return ''
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  try {
    return date.toLocaleString()
  } catch {
    return date.toISOString()
  }
}

export function formatBytes(bytes) {
  const value = Number(bytes)
  if (!Number.isFinite(value) || value < 0) return ''
  if (value < 1024) return `${value} B`
  if (value < 1024 * 1024) return `${Math.round((value / 1024) * 10) / 10} KiB`
  return `${Math.round((value / 1024 / 1024) * 10) / 10} MiB`
}

/**
 * Display name for an entry when its Title field is empty. Only low-sensitivity
 * fields are used, in a stable priority order: Title, UserName, URL.
 */
export function entryDisplayTitle(tt, entry) {
  const title = typeof entry?.title === 'string' ? entry.title : ''
  if (title.trim()) return entry.title
  const username = typeof entry?.username === 'string' ? entry.username : ''
  if (username.trim()) return entry.username
  const url = typeof entry?.url === 'string' ? entry.url : ''
  if (url.trim()) return entry.url
  return tt('entry.untitled')
}

export function entryDisplaySubtitle(entry, title) {
  for (const value of [entry?.username, entry?.url]) {
    if (typeof value !== 'string') continue
    if (!value.trim() || value === title) continue
    return value
  }
  return '—'
}

export async function copyText(text) {
  if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fall through to the selection-based fallback.
    }
  }
  try {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const copied = document.execCommand('copy')
    document.body.removeChild(area)
    return copied
  } catch {
    return false
  }
}

export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(reader.error || new Error('Could not read the file'))
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : ''
      const comma = result.indexOf(',')
      resolve(comma >= 0 ? result.slice(comma + 1) : result)
    }
    reader.readAsDataURL(file)
  })
}

export function bytesToBase64(bytes) {
  const value = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes)
  let binary = ''
  const chunk = 0x8000
  for (let offset = 0; offset < value.length; offset += chunk) {
    binary += String.fromCharCode.apply(null, value.subarray(offset, offset + chunk))
  }
  return btoa(binary)
}

export function base64ToBytes(base64) {
  const binary = atob(String(base64 || ''))
  const bytes = new Uint8Array(binary.length)
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index)
  }
  return bytes
}

export function downloadBase64(name, base64) {
  const bytes = base64ToBytes(base64)
  const blob = new Blob([bytes])
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = name
  anchor.rel = 'noopener'
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}

export function findTreeNode(tree, id) {
  if (!tree || !id) return null
  if (tree.id === id) return tree
  for (const child of tree.groups || []) {
    const found = findTreeNode(child, id)
    if (found) return found
  }
  return null
}

export function kdfSummary(tt, kdf) {
  if (!kdf) return ''
  if (kdf.algorithm === 'AES-KDF') {
    return tt('settings.kdfSummaryAes', { rounds: kdf.rounds ?? 0 })
  }
  return tt('settings.kdfSummaryArgon', {
    algorithm: kdf.algorithm || 'unknown',
    memory: kdf.memoryMiB ?? '?',
    iterations: kdf.iterations ?? '?',
    parallelism: kdf.parallelism ?? '?',
  })
}

export function agentAccessSummary(tt, config) {
  if (!config || config.agentTools === false) return tt('panel.agentToolsDisabled')
  const onOff = (value) => tt(value ? 'common.on' : 'common.off')
  return tt('panel.agentAccessSummary', {
    reveal: onOff(config.allowAgentReveal),
    mutations: onOff(config.allowAgentMutations),
    passwordArgs: onOff(config.allowPasswordInTools),
  })
}
