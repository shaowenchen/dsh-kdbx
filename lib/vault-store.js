import { createHash, randomBytes } from 'node:crypto'
import { chmod, link, mkdir, open, readdir, readFile, realpath, rename, rm, stat, unlink } from 'node:fs/promises'
import { homedir } from 'node:os'
import { basename, dirname, isAbsolute, join, relative, resolve } from 'node:path'
import { VaultError, asVaultError } from './errors.js'
import * as engine from './engine.js'
import { generatePassword } from './passwords.js'
import { TotpError, generateTotp, readTotpConfig } from './totp.js'

function rawConfigValue(config, key, fallback) {
  const raw = config && typeof config === 'object' ? config[key] : undefined
  const value = raw && typeof raw.get === 'function' ? raw.get() : raw
  return value === undefined || value === null ? fallback : value
}

function booleanConfig(config, key, fallback) {
  const value = rawConfigValue(config, key, fallback)
  return typeof value === 'boolean' ? value : fallback
}

function numberConfig(config, key, fallback, min, max) {
  const value = Number(rawConfigValue(config, key, fallback))
  if (!Number.isFinite(value)) return fallback
  return Math.max(min, Math.min(max, value))
}

function expandHome(input) {
  if (typeof input !== 'string') throw new VaultError('invalid-argument', 'A file path is required')
  let value = input.trim()
  if (!value) throw new VaultError('invalid-argument', 'A file path is required')
  if (value === '~') return homedir()
  if (value.startsWith('~/')) return resolve(homedir(), value.slice(2))
  return resolve(value)
}

function pathWithin(root, target) {
  const rel = relative(root, target)
  return rel === '' || (!rel.startsWith('..') && !isAbsolute(rel))
}

function isoNow() {
  return new Date().toISOString()
}

function fingerprintOf(info) {
  return `${info.mtimeMs}:${info.size}:${info.ino}`
}

function sanitizeDisplayName(input, fallback = 'vault.kdbx') {
  let name = typeof input === 'string' ? input : ''
  name = name
    .replace(/[\\/]/g, '_')
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .replace(/^\.+/, '')
    .trim()
  if (!name) name = fallback
  if (name.length > 200) {
    const dot = name.lastIndexOf('.')
    const extension = dot > 0 && name.length - dot <= 16 ? name.slice(dot) : ''
    name = name.slice(0, 200 - extension.length) + extension
  }
  return name
}

function toSafeFileName(input, fallback, extension = '') {
  let name = sanitizeDisplayName(input, fallback)
    .replace(/[<>:"|?*]/g, '_')
    .replace(/[. ]+$/g, '')
    .trim()
  if (!name) name = fallback
  if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i.test(name)) name = `_${name}`
  if (extension) {
    const lower = extension.toLowerCase()
    if (!name.toLowerCase().endsWith(lower)) {
      name = `${name.slice(0, Math.max(0, 200 - extension.length))}${extension}`
    }
  }
  return name
}

function publicConfig(config) {
  return {
    autoLockMinutes: config.autoLockMinutes,
    agentTools: config.agentTools,
    allowAgentReveal: config.allowAgentReveal,
    allowAgentMutations: config.allowAgentMutations,
    allowPasswordInTools: config.allowPasswordInTools,
    maxAttachmentBytes: config.maxAttachmentBytes,
    maxFileBytes: config.maxFileBytes,
    maxUploadBytes: config.maxUploadBytes,
    allowedRoots: [...config.allowedRoots],
    workspacesRoot: config.workspacesRoot,
    maxOpenVaults: config.maxOpenVaults,
    maxKdfMemoryMiB: config.maxKdfMemoryMiB,
    maxKdfIterations: config.maxKdfIterations,
    maxAesKdfRounds: config.maxAesKdfRounds,
  }
}

async function atomicWrite(path, data, { mode = 0o600, overwrite = true } = {}) {
  const directory = dirname(path)
  await mkdir(directory, { recursive: true })
  const temporary = join(
    directory,
    `.${basename(path)}.${process.pid}.${randomBytes(6).toString('hex')}.tmp`,
  )
  let handle
  try {
    handle = await open(temporary, 'wx', mode)
    await handle.writeFile(data)
    await handle.sync()
    await handle.close()
    handle = undefined
    if (overwrite) {
      await rename(temporary, path)
    } else {
      try {
        await link(temporary, path)
      } catch (error) {
        if (error && error.code === 'EEXIST') {
          throw new VaultError('file-exists', `File already exists: ${path}`, { path })
        }
        throw error
      }
      await unlink(temporary).catch(() => {})
    }
  } catch (error) {
    if (handle) await handle.close().catch(() => {})
    await unlink(temporary).catch(() => {})
    if (error instanceof VaultError) throw error
    throw new VaultError('save-failed', `Could not write ${path}: ${error instanceof Error ? error.message : String(error)}`, { path })
  }
  try {
    const dirHandle = await open(directory, 'r')
    try {
      await dirHandle.sync()
    } finally {
      await dirHandle.close()
    }
  } catch {
    // Directory fsync is best-effort; some filesystems do not support it.
  }
}

export class VaultStore {
  constructor({ ctx, config, tempRoot, vaultRoot } = {}) {
    this.ctx = ctx
    this.config = {
      autoLockMinutes: numberConfig(config, 'autoLockMinutes', 15, 0, 1440),
      agentTools: booleanConfig(config, 'agentTools', true),
      allowAgentReveal: booleanConfig(config, 'allowAgentReveal', true),
      allowAgentMutations: booleanConfig(config, 'allowAgentMutations', true),
      allowPasswordInTools: booleanConfig(config, 'allowPasswordInTools', false),
      maxAttachmentBytes: numberConfig(config, 'maxAttachmentBytes', 25 * 1024 * 1024, 1024, 1024 * 1024 * 1024),
      maxFileBytes: numberConfig(config, 'maxFileBytes', 256 * 1024 * 1024, 1024, 1024 * 1024 * 1024),
      maxUploadBytes: numberConfig(config, 'maxUploadBytes', 64 * 1024 * 1024, 1024, 1024 * 1024 * 1024),
      maxOpenVaults: numberConfig(config, 'maxOpenVaults', 8, 1, 64),
      maxKdfMemoryMiB: numberConfig(config, 'maxKdfMemoryMiB', 1024, 8, 65536),
      maxKdfIterations: numberConfig(config, 'maxKdfIterations', 1000, 1, 10000),
      maxAesKdfRounds: numberConfig(config, 'maxAesKdfRounds', 100_000_000, 1, 10_000_000_000),
      allowedRoots: (Array.isArray(rawConfigValue(config, 'allowedRoots', [])) ? rawConfigValue(config, 'allowedRoots', []) : [])
        .map((root) => {
          try {
            return expandHome(String(root))
          } catch {
            return ''
          }
        })
        .filter(Boolean),
      workspacesRoot: (() => {
        const value = rawConfigValue(config, 'workspacesRoot', '~/Workspaces')
        try {
          return value === undefined || value === null || String(value).trim() === ''
            ? expandHome('~/Workspaces')
            : expandHome(String(value))
        } catch {
          return expandHome('~/Workspaces')
        }
      })(),
    }
    this.sessions = new Map()
    this.queue = Promise.resolve()
    this.disposed = false
    const dataHome = process.env.DSH_HOME || join(homedir(), '.dsh')
    this.tempRoot = resolve(tempRoot || join(dataHome, 'kdbx-sessions'))
    this.vaultRoot = resolve(vaultRoot || join(dataHome, 'kdbx-vaults'))
    this.workspacesRoot = resolve(this.config.workspacesRoot)
    this.tempDir = null
    engine.configureKdbxCrypto()
    engine.setKdfLimits({
      maxArgon2MemoryMiB: this.config.maxKdfMemoryMiB,
      maxArgon2Iterations: this.config.maxKdfIterations,
      maxAesKdfRounds: this.config.maxAesKdfRounds,
    })
    this.autoLockTimer = setInterval(() => {
      this._autoLock().catch(() => {})
    }, 30_000)
    if (typeof this.autoLockTimer.unref === 'function') this.autoLockTimer.unref()
  }

  configStatus() {
    return {
      ...publicConfig(this.config),
      vaultDir: this.vaultRoot,
      workspacesRoot: this.workspacesRoot,
      rememberSupported: Boolean(this._credentialService()),
    }
  }

  async updateSettings({ autoLockMinutes } = {}) {
    return this.enqueue(async () => {
      if (autoLockMinutes !== undefined) {
        const value = Number(autoLockMinutes)
        if (!Number.isInteger(value) || value < 0 || value > 1440) {
          throw new VaultError('invalid-argument', 'autoLockMinutes must be an integer between 0 and 1440')
        }
        this.config.autoLockMinutes = value
      }
      return this.configStatus()
    })
  }

  _credentialService() {
    if (!this.ctx) return undefined
    try {
      if (typeof this.ctx.get === 'function') {
        const service = this.ctx.get('credentials')
        if (service) return service
      }
    } catch {
      // Service is optional.
    }
    try {
      return this.ctx.credentials
    } catch {
      return undefined
    }
  }

  _idForPath(path) {
    return createHash('sha256').update(path).digest('hex').slice(0, 24)
  }

  async _ensureTempDir() {
    if (this.tempDir) return this.tempDir
    await mkdir(this.tempRoot, { recursive: true, mode: 0o700 })
    await chmod(this.tempRoot, 0o700).catch(() => {})
    const dir = join(this.tempRoot, `${process.pid}-${randomBytes(6).toString('hex')}`)
    await mkdir(dir, { mode: 0o700 })
    await chmod(dir, 0o700).catch(() => {})
    this.tempDir = dir
    return dir
  }

  async _ensureVaultDir() {
    await mkdir(this.vaultRoot, { recursive: true, mode: 0o700 })
    await chmod(this.vaultRoot, 0o700).catch(() => {})
    return this.vaultRoot
  }

  _isManagedPath(path) {
    return pathWithin(this.vaultRoot, path)
  }

  async _writeUniqueFile(inputName, data, { extension = '' } = {}) {
    const dir = await this._ensureVaultDir()
    return await this._writeUniqueFileIn(dir, inputName, data, { extension })
  }

  async _writeUniqueFileIn(dir, inputName, data, { extension = '' } = {}) {
    await mkdir(dir, { recursive: true })
    const base = toSafeFileName(inputName, `vault${extension}`, extension)
    const dot = base.lastIndexOf('.')
    const stem = dot > 0 ? base.slice(0, dot) : base
    const ext = dot > 0 ? base.slice(dot) : extension
    for (let index = 0; index < 1000; index += 1) {
      const candidate = index === 0 ? base : `${stem}-${index + 1}${ext}`
      const path = join(dir, candidate)
      try {
        await atomicWrite(path, data, { overwrite: false })
        return path
      } catch (error) {
        if (error instanceof VaultError && error.code === 'file-exists') continue
        throw error
      }
    }
    throw new VaultError('operation-failed', `Could not allocate a unique file name for ${base}`)
  }

  async _scanKdbxFiles(root, source, { maxDepth = 6, maxFiles = 500 } = {}) {
    const results = []
    async function walk(dir, depth) {
      if (depth > maxDepth || results.length >= maxFiles) return
      let entries
      try {
        entries = await readdir(dir, { withFileTypes: true })
      } catch {
        return
      }
      entries.sort((a, b) => a.name.localeCompare(b.name))
      for (const entry of entries) {
        if (results.length >= maxFiles) break
        if (entry.name.startsWith('.') || entry.name === 'node_modules') continue
        if (entry.isSymbolicLink()) continue
        const full = join(dir, entry.name)
        let info
        try {
          info = await stat(full)
        } catch {
          continue
        }
        if (info.isDirectory()) {
          await walk(full, depth + 1)
        } else if (info.isFile() && /\.kdbx$/i.test(entry.name)) {
          const rel = relative(root, full).split('\\').join('/')
          const parts = rel.split('/')
          results.push({
            path: full,
            fileName: entry.name,
            relative: rel,
            workspace: parts.length > 1 ? parts[0] : '',
            source,
            size: info.size,
            mtimeMs: info.mtimeMs,
          })
        }
      }
    }
    await walk(root, 0)
    return results
  }

  async _removeManagedKeyFile(path) {
    if (!path || !pathWithin(this.vaultRoot, path)) return
    await unlink(path).catch(() => {})
  }

  _decodeBase64(value, { label = 'File data', maxBytes = this.config.maxUploadBytes, allowEmpty = false } = {}) {
    if (typeof value !== 'string' || value.trim() === '') {
      throw new VaultError('invalid-argument', `${label} is required`)
    }
    const text = value.trim()
    if (text.length % 4 !== 0 || !/^[A-Za-z0-9+/]*={0,2}$/.test(text)) {
      throw new VaultError('invalid-argument', `${label} is not valid base64`)
    }
    const padding = text.endsWith('==') ? 2 : (text.endsWith('=') ? 1 : 0)
    const estimated = Math.floor((text.length * 3) / 4) - padding
    if (estimated > maxBytes) {
      throw new VaultError('too-large', `${label} exceeds the ${maxBytes} byte limit`)
    }
    const bytes = Buffer.from(text, 'base64')
    if (!bytes.length && !allowEmpty) {
      throw new VaultError('invalid-argument', `${label} is empty`)
    }
    if (bytes.length > maxBytes) {
      throw new VaultError('too-large', `${label} exceeds the ${maxBytes} byte limit`)
    }
    return bytes
  }

  _decodeKeyFileBase64(value) {
    if (value === undefined || value === null || value === '') return undefined
    return this._decodeBase64(value, { label: 'Key file data', maxBytes: 1024 * 1024 })
  }

  _decodeUploadedVault(dataBase64) {
    const limit = Math.min(this.config.maxUploadBytes, this.config.maxFileBytes)
    return this._decodeBase64(dataBase64, { label: 'KDBX file data', maxBytes: limit })
  }

  async _writeTempVault(data) {
    const dir = await this._ensureTempDir()
    const path = join(dir, `${randomBytes(12).toString('hex')}.kdbx`)
    await atomicWrite(path, data, { overwrite: false })
    return path
  }

  async _removeTempFile(session) {
    if (!session || !session.temporary) return
    if (!this.tempDir || !pathWithin(this.tempDir, session.path)) return
    await unlink(session.path).catch(() => {})
  }

  async _makeTempSession({ path, db, credentials, displayName, keyFileName }) {
    const fileInfo = await stat(path)
    const now = Date.now()
    return {
      id: this._idForPath(path),
      path,
      aliases: new Set([displayName]),
      db,
      credentials,
      openedAt: now,
      lastAccessAt: now,
      lastSavedAt: now,
      dirty: false,
      revision: 1,
      fingerprint: fingerprintOf(fileInfo),
      fileSize: fileInfo.size,
      temporary: true,
      origin: 'browser',
      displayName,
      keyFileName,
    }
  }

  async _makeManagedSession({ path, db, credentials, aliases = [], keyFilePath }) {
    const fileInfo = await stat(path)
    const now = Date.now()
    return {
      id: this._idForPath(path),
      path,
      aliases: new Set(aliases.length > 0 ? aliases : [basename(path)]),
      db,
      credentials,
      openedAt: now,
      lastAccessAt: now,
      lastSavedAt: now,
      dirty: false,
      revision: 1,
      fingerprint: fingerprintOf(fileInfo),
      fileSize: fileInfo.size,
      temporary: false,
      origin: 'browser',
      displayName: basename(path),
      keyFilePath,
    }
  }

  _credentialKey(path) {
    return `dsh-kdbx/${this._idForPath(path)}`
  }

  async _readSavedCredential(path) {
    const service = this._credentialService()
    if (!service || typeof service.readRecord !== 'function') return undefined
    let record
    try {
      record = await service.readRecord(this._credentialKey(path))
    } catch {
      return undefined
    }
    if (!record || record.kind !== 'grant' || !record.payload || typeof record.payload !== 'object') return undefined
    const payload = record.payload
    return {
      password: typeof payload.password === 'string' ? payload.password : undefined,
      keyFileBase64: typeof payload.keyFileBase64 === 'string' && payload.keyFileBase64 ? payload.keyFileBase64 : undefined,
    }
  }

  async _rememberCredential(path, { password, keyFileBytes }) {
    const service = this._credentialService()
    if (!service || typeof service.modifyRecord !== 'function') {
      throw new VaultError('operation-failed', 'The DSH credential store is unavailable, so the master password cannot be remembered')
    }
    const hasPassword = typeof password === 'string' && password.length > 0
    const hasKeyFile = Boolean(keyFileBytes && keyFileBytes.byteLength > 0)
    if (!hasPassword && !hasKeyFile) {
      throw new VaultError('invalid-argument', 'Unlock with a password or key file before remembering credentials')
    }
    await service.modifyRecord(this._credentialKey(path), async () => ({
      kind: 'grant',
      payload: {
        password: hasPassword ? password : null,
        keyFileBase64: hasKeyFile ? Buffer.from(keyFileBytes).toString('base64') : null,
      },
    }))
  }

  /**
   * Keep a remembered credential useful after a rotation. If the new factors
   * cannot be reconstructed from the old record plus the supplied change, the
   * stale record is removed instead of being left to fail unexpectedly.
   */
  async _refreshRememberedCredential(session, { newPassword, newKeyFile, removeKeyFile }) {
    const service = this._credentialService()
    if (!service) return
    const existing = await this._readSavedCredential(session.path)
    if (!existing) return
    const finalCredentials = session.db.credentials
    const needsPassword = Boolean(finalCredentials && finalCredentials.passwordHash)
    const needsKeyFile = Boolean(finalCredentials && finalCredentials.keyFileHash)
    let password
    if (needsPassword) {
      if (newPassword !== undefined) password = newPassword || undefined
      else password = existing.password
    }
    let keyFileBytes
    if (needsKeyFile) {
      if (newKeyFile !== undefined && newKeyFile !== null) keyFileBytes = newKeyFile
      else if (!removeKeyFile && existing.keyFileBase64) keyFileBytes = Buffer.from(existing.keyFileBase64, 'base64')
    }
    const complete = (!needsPassword || Boolean(password)) && (!needsKeyFile || Boolean(keyFileBytes))
    if (complete) {
      try {
        await this._rememberCredential(session.path, { password, keyFileBytes })
        return
      } catch {
        // Fall through to deleting the stale record.
      }
    }
    try {
      if (typeof service.deleteRecord === 'function') {
        await service.deleteRecord(this._credentialKey(session.path))
      }
    } catch {
      // A stale credential is still preferable to failing a completed rotation.
    }
  }

  async forgetCredential({ path }) {
    return this.enqueue(async () => {
      const service = this._credentialService()
      if (!service || typeof service.deleteRecord !== 'function') {
        throw new VaultError('operation-failed', 'The DSH credential store is unavailable')
      }
      const resolved = await this._resolveExistingPath(path)
      await service.deleteRecord(this._credentialKey(resolved))
      const session = [...this.sessions.values()].find((candidate) => candidate.path === resolved)
      return { path: resolved, remembered: false, vault: session ? session.id : null }
    })
  }

  async status() {
    return this.enqueue(async () => {
      const vaults = []
      for (const session of this.sessions.values()) {
        vaults.push(await this._sessionInfo(session))
      }
      return { vaults, config: this.configStatus() }
    })
  }

  _assertAllowed(path) {
    if (this.tempDir && pathWithin(this.tempDir, path)) return
    if (pathWithin(this.vaultRoot, path)) return
    if (pathWithin(this.workspacesRoot, path)) return
    if (this.config.allowedRoots.length === 0) return
    if (!this.config.allowedRoots.some((root) => pathWithin(root, path))) {
      throw new VaultError('path-not-allowed', `Path is outside the configured allowedRoots: ${path}`, { path })
    }
  }

  async _resolveExistingPath(input) {
    const absolute = expandHome(input)
    let canonical
    try {
      canonical = await realpath(absolute)
    } catch {
      throw new VaultError('file-not-found', `File not found: ${absolute}`, { path: absolute })
    }
    this._assertAllowed(canonical)
    return canonical
  }

  async _resolveCreatePath(input) {
    const absolute = expandHome(input)
    let exists = false
    let canonical = absolute
    try {
      const info = await stat(absolute)
      exists = info.isFile()
      canonical = await realpath(absolute)
    } catch {
      exists = false
    }
    if (!exists) {
      const parent = dirname(absolute)
      await mkdir(parent, { recursive: true })
      canonical = join(await realpath(parent), basename(absolute))
    }
    this._assertAllowed(canonical)
    return { path: canonical, exists }
  }

  /**
   * List one Host directory for the in-app file browser used when a native
   * desktop file dialog is unavailable. Only directories and (optionally)
   * .kdbx files are returned; hidden entries are skipped.
   */
  async browse({ path: inputPath, filter = 'any' } = {}) {
    const fileFilter = filter === 'kdbx' ? 'kdbx' : 'any'
    const homeCandidate = this.config.allowedRoots[0] || homedir()
    let home
    try {
      home = await realpath(homeCandidate)
    } catch {
      home = homeCandidate
    }
    let start = home
    if (inputPath !== undefined && inputPath !== null && String(inputPath).trim() !== '') {
      const expanded = expandHome(String(inputPath))
      try {
        const info = await stat(expanded)
        start = info.isFile() ? dirname(expanded) : expanded
      } catch {
        throw new VaultError('file-not-found', `Directory not found: ${expanded}`, { path: expanded })
      }
    }
    let current
    try {
      current = await realpath(start)
    } catch {
      throw new VaultError('file-not-found', `Directory not found: ${start}`, { path: start })
    }
    this._assertAllowed(current)
    const info = await stat(current)
    if (!info.isDirectory()) throw new VaultError('invalid-argument', `Not a directory: ${current}`)
    const parentCandidate = dirname(current)
    const parentAllowed = parentCandidate !== current
      && (this.config.allowedRoots.length === 0
        || this.config.allowedRoots.some((root) => pathWithin(root, parentCandidate)))
    const parent = parentAllowed ? parentCandidate : null
    let entries
    try {
      entries = await readdir(current, { withFileTypes: true })
    } catch (error) {
      throw new VaultError('file-not-found', `Directory is not readable: ${current}`, { path: current })
    }
    const directories = []
    const files = []
    for (const entry of entries) {
      if (entry.name.startsWith('.')) continue
      const full = join(current, entry.name)
      let item
      try {
        item = await stat(full)
      } catch {
        continue
      }
      if (entry.isSymbolicLink()) {
        let canonical
        try {
          canonical = await realpath(full)
        } catch {
          continue
        }
        if (this.config.allowedRoots.length > 0
          && !this.config.allowedRoots.some((root) => pathWithin(root, canonical))) continue
      } else if (this.config.allowedRoots.length > 0
        && !this.config.allowedRoots.some((root) => pathWithin(root, full))) {
        continue
      }
      if (item.isDirectory()) {
        directories.push({ name: entry.name, path: full })
      } else if (item.isFile() && (fileFilter !== 'kdbx' || /\.kdbx$/i.test(entry.name))) {
        files.push({ name: entry.name, path: full, size: item.size, mtimeMs: item.mtimeMs })
      }
    }
    directories.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }))
    files.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }))
    let truncated = false
    if (directories.length > 500) {
      directories.length = 500
      truncated = true
    }
    if (files.length > 1000) {
      files.length = 1000
      truncated = true
    }
    return { path: current, home, parent, directories, files, truncated, filter: fileFilter }
  }

  /** Join a directory and a single filename for the in-app save browser. */
  async resolvePath({ directory, name } = {}) {
    const directoryPath = await this._resolveExistingPath(directory)
    const info = await stat(directoryPath)
    if (!info.isDirectory()) throw new VaultError('invalid-argument', `Not a directory: ${directoryPath}`)
    const fileName = String(name ?? '').trim()
    if (!fileName || fileName === '.' || fileName === '..' || /[\\/\0]/.test(fileName)) {
      throw new VaultError('invalid-argument', 'File name must be a single name without path separators')
    }
    const target = join(directoryPath, fileName)
    this._assertAllowed(target)
    let exists = false
    try {
      const targetInfo = await stat(target)
      if (targetInfo.isDirectory()) throw new VaultError('invalid-argument', 'The selected path is a directory')
      exists = targetInfo.isFile()
    } catch (error) {
      if (error instanceof VaultError) throw error
    }
    return { path: target, exists }
  }

  async _readFileChecked(path) {
    const info = await stat(path)
    if (info.size > this.config.maxFileBytes) {
      throw new VaultError('too-large', `File is larger than the ${this.config.maxFileBytes} byte limit: ${path}`, { path })
    }
    return readFile(path)
  }

  _touch(session) {
    session.lastAccessAt = Date.now()
  }

  _resolveSession(reference) {
    if (reference === undefined || reference === null || reference === '') {
      if (this.sessions.size === 1) return [...this.sessions.values()][0]
      throw new VaultError('invalid-argument', 'Specify a vault path or id; multiple vaults are open')
    }
    const value = String(reference)
    if (this.sessions.has(value)) return this.sessions.get(value)
    let candidate = value
    try {
      candidate = expandHome(value)
    } catch {
      candidate = value
    }
    for (const session of this.sessions.values()) {
      if (session.path === candidate || session.aliases.has(candidate)) return session
    }
    throw new VaultError('vault-locked', `Vault "${value}" is not open. Unlock it first.`)
  }

  _sessionInfo(session) {
    const info = engine.serializeDatabaseInfo(session.db)
    return this._attachSessionMetadata(info, session)
  }

  async _attachSessionMetadata(info, session) {
    const saved = await this._readSavedCredential(session.path)
    return {
      ...info,
      id: session.id,
      path: session.path,
      fileName: session.displayName || basename(session.path),
      temporary: Boolean(session.temporary),
      origin: session.origin || 'host',
      managed: this._isManagedPath(session.path),
      ...(session.keyFilePath ? {
        keyFile: {
          fileName: basename(session.keyFilePath),
          path: session.keyFilePath,
        },
      } : {}),
      dirty: session.dirty,
      revision: session.revision,
      openedAt: new Date(session.openedAt).toISOString(),
      lastAccessAt: new Date(session.lastAccessAt).toISOString(),
      lastSavedAt: session.lastSavedAt ? new Date(session.lastSavedAt).toISOString() : null,
      fileSize: session.fileSize ?? null,
      savedCredential: Boolean(saved),
    }
  }

  _assertCanOpenAnother() {
    if (this.sessions.size >= this.config.maxOpenVaults) {
      throw new VaultError('too-many-vaults', `At most ${this.config.maxOpenVaults} vaults can be open at once; lock one first`)
    }
  }

  async _keyFileBytes(keyFile) {
    if (keyFile === undefined || keyFile === null || keyFile === '') return undefined
    const path = await this._resolveExistingPath(keyFile)
    const info = await stat(path)
    if (info.size > 1024 * 1024) throw new VaultError('too-large', 'Key files are limited to 1 MiB')
    return readFile(path)
  }

  async unlock({
    path,
    password,
    keyFile,
    keyFileBase64,
    keyFileBytes,
    remember = false,
    allowSaved = true,
  } = {}) {
    return this.enqueue(async () => {
      const resolved = await this._resolveExistingPath(path)
      const existing = [...this.sessions.values()].find((session) => session.path === resolved)
      if (existing) {
        this._touch(existing)
        existing.aliases.add(expandHome(path))
        return existing
      }
      this._assertCanOpenAnother()
      let explicit = password !== undefined || keyFile !== undefined || keyFileBase64 !== undefined || keyFileBytes !== undefined
      let usePassword = typeof password === 'string' ? password : undefined
      let useKeyFileBytes = keyFileBytes
      if (keyFileBase64 !== undefined && keyFileBase64 !== null && keyFileBase64 !== '') {
        useKeyFileBytes = this._decodeKeyFileBase64(keyFileBase64)
      }
      let keyFilePath
      if (typeof keyFile === 'string' && keyFile.trim()) {
        keyFilePath = await this._resolveExistingPath(keyFile)
      }
      if (useKeyFileBytes === undefined) useKeyFileBytes = await this._keyFileBytes(keyFilePath || keyFile)
      let usedSaved = false
      if (!explicit && allowSaved) {
        const saved = await this._readSavedCredential(resolved)
        if (saved) {
          usePassword = saved.password
          useKeyFileBytes = saved.keyFileBase64 ? Buffer.from(saved.keyFileBase64, 'base64') : undefined
          usedSaved = true
        }
      }
      if (!engine.credentialsHaveSecret(usePassword, useKeyFileBytes)) {
        throw new VaultError(
          'invalid-argument',
          'A master password or key file is required. Unlock in the KDBX panel, provide passwordEnv, or remember a credential first.',
        )
      }
      const credentials = engine.createCredentials(usePassword, useKeyFileBytes)
      const data = await this._readFileChecked(resolved)
      const db = await engine.loadKdbx(data, credentials)
      const fileInfo = await stat(resolved)
      const now = Date.now()
      const id = this._idForPath(resolved)
      const session = {
        id,
        path: resolved,
        aliases: new Set([expandHome(path)]),
        db,
        credentials,
        openedAt: now,
        lastAccessAt: now,
        lastSavedAt: now,
        dirty: false,
        revision: 1,
        fingerprint: fingerprintOf(fileInfo),
        fileSize: fileInfo.size,
        temporary: false,
        origin: 'host',
        displayName: basename(resolved),
        keyFilePath,
      }
      this.sessions.set(id, session)
      if (remember && explicit) {
        try {
          await this._rememberCredential(resolved, { password: usePassword, keyFileBytes: useKeyFileBytes })
        } catch (error) {
          this.sessions.delete(id)
          throw error
        }
      }
      return session
    })
  }

  async listWorkspaceVaults() {
    const files = []
    const seen = new Set()
    const roots = [
      { root: this.workspacesRoot, source: 'workspaces' },
      { root: this.vaultRoot, source: 'plugin' },
    ]
    for (const { root, source } of roots) {
      let canonicalRoot
      try {
        canonicalRoot = await realpath(root)
      } catch {
        continue
      }
      const found = await this._scanKdbxFiles(canonicalRoot, source)
      for (const item of found) {
        let canonicalPath
        try {
          canonicalPath = await realpath(item.path)
        } catch {
          continue
        }
        if (seen.has(canonicalPath) || canonicalPath === canonicalRoot) continue
        seen.add(canonicalPath)
        files.push({
          ...item,
          path: canonicalPath,
          root: canonicalRoot,
        })
      }
    }
    files.sort((a, b) => {
      if (a.source !== b.source) return a.source === 'workspaces' ? -1 : 1
      return a.relative.localeCompare(b.relative, undefined, { sensitivity: 'base' })
    })
    return {
      root: this.workspacesRoot,
      vaultDir: this.vaultRoot,
      files,
    }
  }

  async uploadVault({ fileName, dataBase64 } = {}) {
    return this.enqueue(async () => {
      const data = this._decodeUploadedVault(dataBase64)
      if (data.length < 8 || data.readUInt32LE(0) !== 0x9aa2d903) {
        throw new VaultError('not-kdbx', 'Uploaded file is not a KDBX database')
      }
      const requestedName = toSafeFileName(fileName, 'vault.kdbx', '.kdbx')
      const writtenPath = await this._writeUniqueFile(requestedName, data, { extension: '.kdbx' })
      let root = this.vaultRoot
      try {
        root = await realpath(this.vaultRoot)
      } catch {
        // Keep the configured path when the directory cannot be canonicalized.
      }
      let path = writtenPath
      try {
        path = await realpath(writtenPath)
      } catch {
        // Keep the written path when it cannot be canonicalized.
      }
      const info = await stat(path)
      const rel = relative(root, path).split('\\').join('/')
      return {
        file: {
          path,
          fileName: basename(path),
          relative: rel,
          workspace: '',
          source: 'plugin',
          size: info.size,
          mtimeMs: info.mtimeMs,
          root,
        },
      }
    })
  }

  async deleteVaultFile({ path } = {}) {
    return this.enqueue(async () => {
      if (typeof path !== 'string' || path.trim() === '') {
        throw new VaultError('invalid-argument', 'A file path is required')
      }
      let canonical
      try {
        canonical = await realpath(expandHome(path))
      } catch {
        throw new VaultError('file-not-found', `File not found: ${path}`, { path })
      }
      if (!/\.kdbx$/i.test(canonical)) {
        throw new VaultError('invalid-argument', 'Only .kdbx files can be removed')
      }
      const roots = []
      for (const root of [this.workspacesRoot, this.vaultRoot]) {
        try {
          roots.push(await realpath(root))
        } catch {
          roots.push(resolve(root))
        }
      }
      if (!roots.some((root) => pathWithin(root, canonical))) {
        throw new VaultError('path-not-allowed', `Path is outside the configured vault roots: ${canonical}`, { path: canonical })
      }
      const info = await stat(canonical)
      if (!info.isFile()) throw new VaultError('invalid-argument', 'Only regular files can be removed')
      for (const session of [...this.sessions.values()]) {
        if (session.path !== canonical) continue
        this.sessions.delete(session.id)
        if (session.temporary) await this._removeTempFile(session)
      }
      try {
        await unlink(canonical)
      } catch (error) {
        if (error && error.code === 'ENOENT') {
          throw new VaultError('file-not-found', `File not found: ${canonical}`, { path: canonical })
        }
        throw new VaultError('operation-failed', `Could not remove ${canonical}: ${error instanceof Error ? error.message : String(error)}`, { path: canonical })
      }
      return { removed: canonical }
    })
  }

  async create({
    path,
    name,
    password,
    keyFile,
    generateKeyFile = false,
    overwrite = false,
    overwriteKeyFile = false,
    remember = false,
  } = {}) {
    return this.enqueue(async () => {
      const target = await this._resolveCreatePath(path)
      if (target.exists && !overwrite) {
        throw new VaultError('file-exists', `File already exists: ${target.path}`, { path: target.path })
      }
      if ([...this.sessions.values()].some((session) => session.path === target.path)) {
        throw new VaultError('vault-open', 'Lock the open vault before replacing its file')
      }
      this._assertCanOpenAnother()
      let keyFileBytes
      let keyFilePath
      let createdKeyFile = false
      if (generateKeyFile) {
        if (!keyFile) throw new VaultError('invalid-argument', 'A key file path is required to generate a key file')
        const keyTarget = await this._resolveCreatePath(keyFile)
        if (keyTarget.exists && !overwriteKeyFile) {
          throw new VaultError('file-exists', `Key file already exists: ${keyTarget.path}`, { path: keyTarget.path, kind: 'keyfile' })
        }
        keyFileBytes = await engine.generateKeyFileBytes(1)
        keyFilePath = keyTarget.path
        await atomicWrite(keyFilePath, keyFileBytes, { overwrite: overwriteKeyFile })
        createdKeyFile = true
      } else if (keyFile) {
        keyFilePath = await this._resolveExistingPath(keyFile)
        keyFileBytes = await this._keyFileBytes(keyFilePath)
      }
      if (!engine.credentialsHaveSecret(password, keyFileBytes)) {
        throw new VaultError('invalid-argument', 'Provide a master password, an existing key file, or generate a key file')
      }
      const credentials = engine.createCredentials(password, keyFileBytes)
      const db = engine.createKdbx(credentials, name || 'KDBX')
      try {
        const data = await engine.saveKdbx(db)
        await atomicWrite(target.path, data, { overwrite })
      } catch (error) {
        if (createdKeyFile && keyFilePath) await unlink(keyFilePath).catch(() => {})
        throw asVaultError(error)
      }
      const fileInfo = await stat(target.path)
      const now = Date.now()
      const id = this._idForPath(target.path)
      const session = {
        id,
        path: target.path,
        aliases: new Set([expandHome(path)]),
        db,
        credentials,
        openedAt: now,
        lastAccessAt: now,
        lastSavedAt: now,
        dirty: false,
        revision: 1,
        fingerprint: fingerprintOf(fileInfo),
        fileSize: fileInfo.size,
        temporary: false,
        origin: 'host',
        displayName: basename(target.path),
        keyFilePath,
      }
      this.sessions.set(id, session)
      if (remember) {
        try {
          await this._rememberCredential(target.path, { password, keyFileBytes })
        } catch (error) {
          this.sessions.delete(id)
          throw error
        }
      }
      return session
    })
  }

  /**
   * Open a KDBX file uploaded from the browser that displays this panel. The
   * bytes are copied into a private temporary work file so every existing
   * session/tool operation keeps working even when the browser and Host are
   * different machines. The browser writes the result back to its local file.
   */
  async openUploaded({ fileName, dataBase64, password, keyFileBase64 } = {}) {
    return this.enqueue(async () => {
      this._assertCanOpenAnother()
      const displayName = sanitizeDisplayName(fileName, 'vault.kdbx')
      const data = this._decodeUploadedVault(dataBase64)
      const keyFileBytes = this._decodeKeyFileBase64(keyFileBase64)
      if (!engine.credentialsHaveSecret(password, keyFileBytes)) {
        throw new VaultError(
          'invalid-argument',
          'A master password or key file is required to open the uploaded KDBX file',
        )
      }
      const credentials = engine.createCredentials(password, keyFileBytes)
      let db
      try {
        db = await engine.loadKdbx(data, credentials)
      } catch (error) {
        throw asVaultError(error)
      }
      const path = await this._writeTempVault(data)
      try {
        const session = await this._makeTempSession({
          path,
          db,
          credentials,
          displayName,
        })
        this.sessions.set(session.id, session)
        return session
      } catch (error) {
        await unlink(path).catch(() => {})
        throw error
      }
    })
  }

  async createUploaded({
    fileName,
    name,
    password,
    keyFileBase64,
    generateKeyFile = false,
  } = {}) {
    return this.enqueue(async () => {
      this._assertCanOpenAnother()
      const fallbackName = toSafeFileName(`${String(name || 'vault').trim() || 'vault'}.kdbx`, 'vault.kdbx', '.kdbx')
      const requestedName = toSafeFileName(fileName, fallbackName, '.kdbx')
      let keyFileBytes
      let keyFileGenerated = false
      if (generateKeyFile) {
        keyFileBytes = await engine.generateKeyFileBytes(1)
        keyFileGenerated = true
      } else {
        keyFileBytes = this._decodeKeyFileBase64(keyFileBase64)
      }
      if (!engine.credentialsHaveSecret(password, keyFileBytes)) {
        throw new VaultError('invalid-argument', 'Provide a master password, a key file, or generate a key file')
      }
      const credentials = engine.createCredentials(password, keyFileBytes)
      const db = engine.createKdbx(credentials, name || 'KDBX')
      let data
      try {
        data = await engine.saveKdbx(db)
      } catch (error) {
        throw asVaultError(error)
      }
      const path = await this._writeUniqueFile(requestedName, data, { extension: '.kdbx' })
      let keyFilePath
      try {
        if (keyFileBytes) {
          const keyName = `${basename(path).replace(/\.kdbx$/i, '') || 'vault'}.key`
          keyFilePath = await this._writeUniqueFile(keyName, keyFileBytes, { extension: '.key' })
        }
        const session = await this._makeManagedSession({
          path,
          db,
          credentials,
          aliases: [requestedName, basename(path)],
          keyFilePath,
        })
        this.sessions.set(session.id, session)
        return {
          session,
          keyFile: keyFilePath ? {
            fileName: basename(keyFilePath),
            path: keyFilePath,
            generated: keyFileGenerated,
          } : undefined,
        }
      } catch (error) {
        if (keyFilePath) await unlink(keyFilePath).catch(() => {})
        await unlink(path).catch(() => {})
        throw error
      }
    })
  }

  /** Return the current encrypted work copy, after flushing pending changes. */
  async exportBytes({ vault, force = false } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      this._touch(session)
      if (session.dirty) await this._saveSession(session, Boolean(force))
      const data = await this._readFileChecked(session.path)
      return {
        fileName: session.displayName || basename(session.path),
        size: data.length,
        revision: session.revision,
        temporary: Boolean(session.temporary),
        dataBase64: data.toString('base64'),
      }
    })
  }

  async mergeUploaded({ vault, fileName, dataBase64, password, keyFileBase64 } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      const remoteName = sanitizeDisplayName(fileName, 'remote.kdbx')
      const data = this._decodeUploadedVault(dataBase64)
      const keyFileBytes = this._decodeKeyFileBase64(keyFileBase64)
      if (!engine.credentialsHaveSecret(password, keyFileBytes)) {
        throw new VaultError('invalid-argument', 'The other vault requires a master password or key file to merge')
      }
      const remoteCredentials = engine.createCredentials(password, keyFileBytes)
      let remote
      try {
        remote = await engine.loadKdbx(data, remoteCredentials)
      } catch (error) {
        throw asVaultError(error)
      }
      engine.mergeKdbx(session.db, remote)
      session.dirty = true
      session.revision += 1
      this._touch(session)
      return { merged: remoteName, ...(await this._sessionInfo(session)) }
    })
  }

  /** Replace the Host work copy with bytes read from the browser's local file. */
  async reloadUploaded({ vault, dataBase64, force = false } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      if (session.dirty && !force) {
        throw new VaultError('vault-dirty', 'The vault has unsaved changes; save or force the reload')
      }
      const data = this._decodeUploadedVault(dataBase64)
      let db
      try {
        db = await engine.loadKdbx(data, session.credentials)
      } catch (error) {
        throw asVaultError(error)
      }
      await atomicWrite(session.path, data, { overwrite: true })
      const info = await stat(session.path)
      session.db = db
      session.dirty = false
      session.revision += 1
      session.fingerprint = fingerprintOf(info)
      session.fileSize = info.size
      session.lastAccessAt = Date.now()
      session.lastSavedAt = Date.now()
      return session
    })
  }

  async _saveSession(session, force = false) {
    if (!force) {
      let current
      try {
        current = await stat(session.path)
      } catch {
        throw new VaultError('file-changed', `The vault file is missing: ${session.path}. Use force to write it again.`, { path: session.path })
      }
      if (fingerprintOf(current) !== session.fingerprint) {
        throw new VaultError(
          'file-changed',
          'The vault file changed on disk after it was unlocked. Reload or save with force to overwrite it.',
          { path: session.path },
        )
      }
    }
    const bytes = await engine.saveKdbx(session.db)
    await atomicWrite(session.path, bytes, { overwrite: true })
    const info = await stat(session.path)
    session.fingerprint = fingerprintOf(info)
    session.fileSize = info.size
    session.dirty = false
    session.revision += 1
    session.lastSavedAt = Date.now()
    return session
  }

  async save({ vault, force = false } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      this._touch(session)
      await this._saveSession(session, Boolean(force))
      return this._sessionInfo(session)
    })
  }

  async lock({ vault, force = false } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      if (session.dirty) {
        if (force) {
          session.dirty = false
        } else {
          await this._saveSession(session, false)
        }
      }
      this.sessions.delete(session.id)
      await this._removeTempFile(session)
      return {
        locked: true,
        id: session.id,
        path: session.path,
        fileName: session.displayName || basename(session.path),
        temporary: Boolean(session.temporary),
      }
    })
  }

  async reload({ vault, force = false } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      if (session.dirty && !force) {
        throw new VaultError('vault-dirty', 'The vault has unsaved changes; save or force the reload')
      }
      const data = await this._readFileChecked(session.path)
      const db = await engine.loadKdbx(data, session.credentials)
      const info = await stat(session.path)
      session.db = db
      session.dirty = false
      session.revision += 1
      session.fingerprint = fingerprintOf(info)
      session.fileSize = info.size
      session.lastAccessAt = Date.now()
      session.lastSavedAt = Date.now()
      return session
    })
  }

  async info({ vault } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      this._touch(session)
      return this._sessionInfo(session)
    })
  }

  /** Refresh the idle timer without performing a user-visible vault operation. */
  async touch({ vault } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      this._touch(session)
      return { id: session.id, lastAccessAt: new Date(session.lastAccessAt).toISOString() }
    })
  }

  async tree({ vault } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      this._touch(session)
      return await this._treePayload(session)
    })
  }

  async _treePayload(session) {
    return {
      vault: await this._sessionInfo(session),
      tree: engine.serializeGroupTree(session.db),
      groups: engine.flattenGroups(session.db),
    }
  }

  async list({ vault, groupId, query, limit, offset, recursive = false } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      this._touch(session)
      return engine.listEntries(session.db, { groupId, query, limit, offset, recursive })
    })
  }

  async getEntry({ vault, entryId, reveal = false, includeHistory = false } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      this._touch(session)
      const entry = engine.findEntry(session.db, entryId)
      return engine.serializeEntry(entry, { db: session.db, reveal: Boolean(reveal), includeHistory: Boolean(includeHistory) })
    })
  }

  async createEntry({ vault, groupId, fields, tags, icon, customIconId, expires, expiryTime, overrideUrl, fgColor, bgColor, customData, reveal = false } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      const entry = engine.createEntry(session.db, groupId, {
        fields,
        tags,
        icon,
        customIconId,
        expires,
        expiryTime,
        overrideUrl,
        fgColor,
        bgColor,
        customData,
      })
      session.dirty = true
      session.revision += 1
      this._touch(session)
      return engine.serializeEntry(entry, { db: session.db, reveal: Boolean(reveal), includeHistory: false })
    })
  }

  async updateEntry({ vault, entryId, patch, reveal = false } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      const entry = engine.updateEntry(session.db, entryId, patch)
      session.dirty = true
      session.revision += 1
      this._touch(session)
      return engine.serializeEntry(entry, { db: session.db, reveal: Boolean(reveal), includeHistory: false })
    })
  }

  async deleteEntry({ vault, entryId, permanent = false } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      const result = engine.deleteEntry(session.db, entryId, { permanent: Boolean(permanent) })
      session.dirty = true
      session.revision += 1
      this._touch(session)
      return result
    })
  }

  async restoreEntry({ vault, entryId, groupId } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      const entry = engine.restoreEntry(session.db, entryId, groupId)
      session.dirty = true
      session.revision += 1
      this._touch(session)
      return engine.serializeEntry(entry, { db: session.db, reveal: true, includeHistory: false })
    })
  }

  async createGroup({ vault, parentId, name, ...options } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      const group = engine.createGroup(session.db, parentId, name, options)
      session.dirty = true
      session.revision += 1
      this._touch(session)
      return await this._treePayload(session)
    })
  }

  async updateGroup({ vault, groupId, patch } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      engine.updateGroup(session.db, groupId, patch)
      session.dirty = true
      session.revision += 1
      this._touch(session)
      return await this._treePayload(session)
    })
  }

  async deleteGroup({ vault, groupId, permanent = false } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      const result = engine.deleteGroup(session.db, groupId, { permanent: Boolean(permanent) })
      session.dirty = true
      session.revision += 1
      this._touch(session)
      return result
    })
  }

  async createRecycleBin({ vault } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      engine.createRecycleBin(session.db)
      session.dirty = true
      session.revision += 1
      this._touch(session)
      return await this._treePayload(session)
    })
  }

  async restoreGroup({ vault, groupId, parentId } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      engine.restoreGroup(session.db, groupId, parentId)
      session.dirty = true
      session.revision += 1
      this._touch(session)
      return await this._treePayload(session)
    })
  }

  async emptyRecycleBin({ vault } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      const result = engine.emptyRecycleBin(session.db)
      session.dirty = true
      session.revision += 1
      this._touch(session)
      return result
    })
  }

  async history({ vault, entryId, reveal = false } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      this._touch(session)
      return engine.getEntryHistory(session.db, entryId, { reveal: Boolean(reveal) })
    })
  }

  async restoreHistory({ vault, entryId, index, reveal = false } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      const entry = engine.restoreHistory(session.db, entryId, index)
      session.dirty = true
      session.revision += 1
      this._touch(session)
      return engine.serializeEntry(entry, { db: session.db, reveal: Boolean(reveal), includeHistory: false })
    })
  }

  async listAttachments({ vault, entryId } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      this._touch(session)
      return engine.listAttachments(session.db, engine.findEntry(session.db, entryId))
    })
  }

  async getAttachment({ vault, entryId, name } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      this._touch(session)
      const bytes = engine.readAttachment(session.db, entryId, name)
      return {
        name: String(name),
        size: bytes.length,
        dataBase64: bytes.toString('base64'),
      }
    })
  }

  async addAttachment({ vault, entryId, name, dataBase64, protected: protectedBinary = false, overwrite = false, reveal = false } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      let bytes
      try {
        bytes = Buffer.from(String(dataBase64 || ''), 'base64')
      } catch {
        throw new VaultError('invalid-argument', 'Attachment data is not valid base64')
      }
      if (bytes.length === 0) throw new VaultError('invalid-argument', 'Attachment data is empty')
      if (bytes.length > this.config.maxAttachmentBytes) {
        throw new VaultError('too-large', `Attachments are limited to ${this.config.maxAttachmentBytes} bytes`)
      }
      await engine.addAttachment(session.db, entryId, name, bytes, { protected: protectedBinary, overwrite })
      session.dirty = true
      session.revision += 1
      this._touch(session)
      const entry = engine.findEntry(session.db, entryId)
      return {
        attachments: engine.listAttachments(session.db, entry),
        entry: engine.serializeEntry(entry, { db: session.db, reveal: Boolean(reveal), includeHistory: false }),
      }
    })
  }

  async deleteAttachment({ vault, entryId, name, reveal = false } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      engine.removeAttachment(session.db, entryId, name)
      session.dirty = true
      session.revision += 1
      this._touch(session)
      const entry = engine.findEntry(session.db, entryId)
      return {
        attachments: engine.listAttachments(session.db, entry),
        entry: engine.serializeEntry(entry, { db: session.db, reveal: Boolean(reveal), includeHistory: false }),
      }
    })
  }

  async totp({ vault, entryId, now } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      const entry = engine.findEntry(session.db, entryId)
      try {
        const config = readTotpConfig(entry.fields)
        return generateTotp(config, now)
      } catch (error) {
        if (error instanceof TotpError) throw new VaultError(error.code, error.message)
        throw asVaultError(error)
      }
    })
  }

  generatePassword(options) {
    return generatePassword(options)
  }

  async cleanup({ vault } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      const result = engine.cleanupKdbx(session.db)
      session.dirty = true
      session.revision += 1
      this._touch(session)
      return result
    })
  }

  async changeCredentials({
    vault,
    newPassword,
    keyFile,
    keyFileBase64,
    generateKeyFile = false,
    overwriteKeyFile = false,
    removeKeyFile = false,
  } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      const managed = this._isManagedPath(session.path)
      const oldKeyFilePath = session.keyFilePath
      if (removeKeyFile && (generateKeyFile || keyFile || keyFileBase64)) {
        throw new VaultError('invalid-argument', 'Cannot remove and replace the key file at the same time')
      }
      let newKeyFile
      let newKeyFilePath
      let createdKeyFilePath
      let generatedKeyFile
      if (generateKeyFile) {
        if (keyFile) {
          const keyTarget = await this._resolveCreatePath(keyFile)
          if (keyTarget.exists && !overwriteKeyFile) {
            throw new VaultError('file-exists', `Key file already exists: ${keyTarget.path}`, { path: keyTarget.path, kind: 'keyfile' })
          }
          newKeyFile = await engine.generateKeyFileBytes(1)
          await atomicWrite(keyTarget.path, newKeyFile, { overwrite: overwriteKeyFile })
          newKeyFilePath = keyTarget.path
        } else {
          newKeyFile = await engine.generateKeyFileBytes(1)
          const sourceName = (session.displayName || basename(session.path)).replace(/\.kdbx$/i, '') || 'vault'
          if (managed) {
            createdKeyFilePath = await this._writeUniqueFile(`${sourceName}.key`, newKeyFile, { extension: '.key' })
            newKeyFilePath = createdKeyFilePath
          } else {
            generatedKeyFile = {
              fileName: `${sourceName}.key`,
              dataBase64: Buffer.from(newKeyFile).toString('base64'),
            }
          }
        }
      } else if (keyFile) {
        newKeyFilePath = await this._resolveExistingPath(keyFile)
        newKeyFile = await this._keyFileBytes(newKeyFilePath)
      } else if (keyFileBase64) {
        newKeyFile = this._decodeKeyFileBase64(keyFileBase64)
        if (managed) {
          const sourceName = (session.displayName || basename(session.path)).replace(/\.kdbx$/i, '') || 'vault'
          createdKeyFilePath = await this._writeUniqueFile(`${sourceName}.key`, newKeyFile, { extension: '.key' })
          newKeyFilePath = createdKeyFilePath
        }
      }
      if (newPassword === undefined && newKeyFile === undefined && !removeKeyFile) {
        if (createdKeyFilePath) await unlink(createdKeyFilePath).catch(() => {})
        throw new VaultError('invalid-argument', 'Provide a new password, a key file, or removeKeyFile')
      }
      try {
        await engine.changeCredentials(session.db, { newPassword, newKeyFile, removeKeyFile })
      } catch (error) {
        if (createdKeyFilePath) await unlink(createdKeyFilePath).catch(() => {})
        throw asVaultError(error)
      }
      session.credentials = session.db.credentials
      session.dirty = true
      session.revision += 1
      this._touch(session)
      if (removeKeyFile) {
        session.keyFilePath = undefined
        if (oldKeyFilePath) await this._removeManagedKeyFile(oldKeyFilePath)
      } else if (newKeyFilePath) {
        session.keyFilePath = newKeyFilePath
        if (oldKeyFilePath && oldKeyFilePath !== newKeyFilePath) {
          await this._removeManagedKeyFile(oldKeyFilePath)
        }
      }
      await this._saveSession(session, false)
      await this._refreshRememberedCredential(session, {
        newPassword,
        newKeyFile,
        removeKeyFile: Boolean(removeKeyFile),
      })
      const info = await this._sessionInfo(session)
      return generatedKeyFile ? { ...info, generatedKeyFile } : info
    })
  }

  async setVersion({ vault, version } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      engine.setKdbxVersion(session.db, version)
      session.dirty = true
      session.revision += 1
      this._touch(session)
      await this._saveSession(session, false)
      return this._sessionInfo(session)
    })
  }

  async setKdf({ vault, kdf } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      engine.setKdbxKdf(session.db, kdf)
      session.dirty = true
      session.revision += 1
      this._touch(session)
      await this._saveSession(session, false)
      return this._sessionInfo(session)
    })
  }

  async merge({ vault, path, password, keyFile, keyFileBytes, allowSaved = true } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      const remotePath = await this._resolveExistingPath(path)
      if (remotePath === session.path) throw new VaultError('invalid-argument', 'A vault cannot be merged with itself')
      let usePassword = typeof password === 'string' ? password : undefined
      let useKeyFileBytes = keyFileBytes
      if (useKeyFileBytes === undefined) useKeyFileBytes = await this._keyFileBytes(keyFile)
      if (usePassword === undefined && useKeyFileBytes === undefined && allowSaved) {
        const saved = await this._readSavedCredential(remotePath)
        if (saved) {
          usePassword = saved.password
          useKeyFileBytes = saved.keyFileBase64 ? Buffer.from(saved.keyFileBase64, 'base64') : undefined
        }
      }
      if (!engine.credentialsHaveSecret(usePassword, useKeyFileBytes)) {
        throw new VaultError('invalid-argument', 'The other vault requires a master password or key file to merge')
      }
      const remoteCredentials = engine.createCredentials(usePassword, useKeyFileBytes)
      const remoteData = await this._readFileChecked(remotePath)
      const remote = await engine.loadKdbx(remoteData, remoteCredentials)
      engine.mergeKdbx(session.db, remote)
      session.dirty = true
      session.revision += 1
      this._touch(session)
      return { merged: remotePath, ...(await this._sessionInfo(session)) }
    })
  }

  async generateKeyFile({ path, overwrite = false } = {}) {
    return this.enqueue(async () => {
      const target = await this._resolveCreatePath(path)
      if (target.exists && !overwrite) {
        throw new VaultError('file-exists', `Key file already exists: ${target.path}`, { path: target.path, kind: 'keyfile' })
      }
      const bytes = await engine.generateKeyFileBytes(1)
      await atomicWrite(target.path, bytes, { overwrite })
      return { path: target.path, size: bytes.length }
    })
  }

  async listIcons({ vault } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      this._touch(session)
      return engine.listCustomIcons(session.db)
    })
  }

  async addIcon({ vault, dataBase64, name = '' } = {}) {
    return this.enqueue(async () => {
      const session = this._resolveSession(vault)
      const result = engine.addCustomIcon(session.db, dataBase64, name)
      session.dirty = true
      session.revision += 1
      this._touch(session)
      return result
    })
  }

  async _autoLock() {
    if (this.disposed) return
    const minutes = this.config.autoLockMinutes
    if (!(minutes > 0)) return
    const cutoff = Date.now() - minutes * 60_000
    await this.enqueue(async () => {
      for (const session of [...this.sessions.values()]) {
        if (session.lastAccessAt > cutoff) continue
        if (session.dirty) {
          try {
            await this._saveSession(session, false)
          } catch {
            continue
          }
        }
        this.sessions.delete(session.id)
        await this._removeTempFile(session)
      }
    })
  }

  enqueue(operation) {
    if (this.disposed) return Promise.reject(new VaultError('operation-failed', 'The KDBX plugin is shutting down'))
    const run = this.queue.then(operation)
    this.queue = run.catch(() => {})
    return run
  }

  async dispose() {
    if (this.disposed) return
    this.disposed = true
    clearInterval(this.autoLockTimer)
    await this.queue.catch(() => {})
    for (const session of [...this.sessions.values()]) {
      if (!session.temporary && session.dirty) {
        try {
          await this._saveSession(session, false)
        } catch {
          // Never keep an unload blocked on a conflicting file; the user can unlock and retry.
        }
      }
    }
    this.sessions.clear()
    if (this.tempDir) {
      const dir = this.tempDir
      this.tempDir = null
      await rm(dir, { recursive: true, force: true }).catch(() => {})
    }
  }
}
