import { execFile } from 'node:child_process'
import { stat } from 'node:fs/promises'
import { homedir } from 'node:os'
import { basename, dirname, join, resolve } from 'node:path'
import { VaultError } from './errors.js'

let zenityAvailableCache

function expandHome(input) {
  const value = String(input ?? '').trim()
  if (!value) return ''
  if (value === '~') return homedir()
  if (value.startsWith('~/')) return resolve(homedir(), value.slice(2))
  return resolve(value)
}

function safeDefaultName(defaultName, filter) {
  const candidate = basename(String(defaultName ?? '').trim())
  if (candidate && candidate !== '.' && candidate !== '..') return candidate
  return filter === 'kdbx' ? 'vault.kdbx' : 'vault.key'
}

function sanitizeTitle(title, mode) {
  const fallback = mode === 'save' ? 'Save file' : 'Open file'
  const value = String(title ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, 200)
  return value || fallback
}

async function resolveStartDirectory(initialPath) {
  const fallback = homedir()
  const candidate = expandHome(initialPath)
  if (!candidate) return fallback
  try {
    const info = await stat(candidate)
    if (info.isDirectory()) return candidate
    if (info.isFile()) return dirname(candidate)
  } catch {
    const parent = dirname(candidate)
    if (parent !== candidate) {
      try {
        if ((await stat(parent)).isDirectory()) return parent
      } catch {
        // Fall through to the home directory.
      }
    }
  }
  return fallback
}

/** Build the argument vector for zenity without invoking a shell. */
export function buildZenityArgs({
  mode = 'open',
  filter = 'any',
  title = '',
  startDir = homedir(),
  defaultName = '',
} = {}) {
  const save = mode === 'save'
  const args = [
    '--file-selection',
    `--title=${sanitizeTitle(title, mode)}`,
    '--modal',
  ]
  if (save) {
    args.push('--save', `--filename=${join(startDir, safeDefaultName(defaultName, filter))}`)
  } else {
    args.push(`--filename=${startDir.endsWith('/') ? startDir : `${startDir}/`}`)
  }
  if (filter === 'kdbx') {
    args.push('--file-filter=KeePass KDBX | *.kdbx *.KDBX')
  }
  return args
}

async function hasZenity() {
  if (zenityAvailableCache !== undefined) return zenityAvailableCache
  if (process.platform !== 'linux') {
    zenityAvailableCache = false
    return false
  }
  if (!process.env.DISPLAY && !process.env.WAYLAND_DISPLAY) {
    zenityAvailableCache = false
    return false
  }
  zenityAvailableCache = await new Promise((resolvePromise) => {
    execFile('zenity', ['--version'], { timeout: 2000, windowsHide: true }, (error) => {
      resolvePromise(!error)
    })
  })
  return zenityAvailableCache
}

function runZenity(args) {
  return new Promise((resolvePromise) => {
    execFile(
      'zenity',
      args,
      { timeout: 10 * 60 * 1000, windowsHide: true, maxBuffer: 1024 * 1024 },
      (error, stdout, stderr) => {
        if (!error) {
          resolvePromise({ ok: true, path: String(stdout || '').replace(/\r?\n$/, '') })
          return
        }
        if (error.code === 'ENOENT') {
          resolvePromise({ ok: false, unavailable: true })
          return
        }
        if (error.code === 5) {
          resolvePromise({ ok: false, cancelled: true })
          return
        }
        const message = String(stderr || '').trim() || error.message || 'The file dialog could not be opened'
        if (error.code === 1 && !String(stderr || '').trim()) {
          resolvePromise({ ok: false, cancelled: true })
          return
        }
        resolvePromise({ ok: false, error: message })
      },
    )
  })
}

/**
 * Open the host's native file chooser when a Linux desktop dialog is available.
 * Returns `{ available: false }` when the caller should use its in-app browser.
 */
export async function pickNativeFile({
  mode = 'open',
  filter = 'any',
  title = '',
  initialPath = '',
  defaultName = '',
} = {}) {
  if (!(await hasZenity())) return { available: false }
  const saveMode = mode === 'save'
  const startDir = await resolveStartDirectory(initialPath)
  const args = buildZenityArgs({
    mode: saveMode ? 'save' : 'open',
    filter: filter === 'kdbx' ? 'kdbx' : 'any',
    title,
    startDir,
    defaultName,
  })
  const result = await runZenity(args)
  if (result.unavailable) {
    zenityAvailableCache = false
    return { available: false }
  }
  if (result.cancelled) return { available: true, cancelled: true }
  if (result.error) {
    throw new VaultError('native-dialog-failed', result.error)
  }
  if (!result.path) return { available: true, cancelled: true }
  return { available: true, path: result.path }
}
