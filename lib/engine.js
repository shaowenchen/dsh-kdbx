import { argon2Sync } from 'node:crypto'
import * as kdbxweb from './vendor/kdbxweb.mjs'
import { VaultError } from './errors.js'
import { hasTotpFields } from './totp.js'

const {
  Kdbx,
  Credentials,
  ProtectedValue,
  KdbxUuid,
  KdbxError,
  KdbxBinaries,
  ByteUtils,
  Consts,
} = kdbxweb

const KDF_IDS = Consts.KdfId
const CIPHER_IDS = Consts.CipherId
const ERROR_CODES = Consts.ErrorCodes

const DEFAULT_ARGON2_MEMORY_MIB = 64
const DEFAULT_ARGON2_ITERATIONS = 3
const DEFAULT_ARGON2_PARALLELISM = 1
const MAX_ARGON2_PARALLELISM = 64

const KDF_LIMITS = {
  maxArgon2MemoryMiB: 1024,
  maxArgon2Iterations: 1000,
  maxAesKdfRounds: 100_000_000,
}

/** Adjust the cost limits checked before deriving a key from an untrusted file. */
export function setKdfLimits(limits = {}) {
  for (const key of ['maxArgon2MemoryMiB', 'maxArgon2Iterations', 'maxAesKdfRounds']) {
    if (limits[key] === undefined) continue
    const value = Number(limits[key])
    if (!Number.isFinite(value) || value < 1) {
      throw new VaultError('invalid-argument', `${key} must be a positive number`)
    }
    KDF_LIMITS[key] = Math.floor(value)
  }
}

let cryptoConfigured = false

/** Install Node's native Argon2 implementation into kdbxweb. */
export function configureKdbxCrypto() {
  if (cryptoConfigured) return
  cryptoConfigured = true
  kdbxweb.CryptoEngine.setArgon2Impl(
    async (password, salt, memory, iterations, length, parallelism, type, version) => {
      if (version !== 0x13) {
        throw new VaultError(
          'unsupported-feature',
          `This KDBX file uses Argon2 version 0x${Number(version).toString(16)}, which Node.js crypto does not implement`,
        )
      }
      if (memory > KDF_LIMITS.maxArgon2MemoryMiB * 1024) {
        throw new VaultError(
          'unsupported-feature',
          `This KDBX file requests ${Math.round((memory / 1024) * 100) / 100} MiB of Argon2 memory, above the plugin limit of ${KDF_LIMITS.maxArgon2MemoryMiB} MiB. Raise maxKdfMemoryMiB in the dsh-kdbx configuration to open it.`,
        )
      }
      if (iterations > KDF_LIMITS.maxArgon2Iterations) {
        throw new VaultError(
          'unsupported-feature',
          `This KDBX file requests ${iterations} Argon2 passes, above the plugin limit of ${KDF_LIMITS.maxArgon2Iterations}. Raise maxKdfIterations in the dsh-kdbx configuration to open it.`,
        )
      }
      if (parallelism > MAX_ARGON2_PARALLELISM) {
        throw new VaultError(
          'unsupported-feature',
          `This KDBX file requests Argon2 parallelism ${parallelism}, above the plugin limit of ${MAX_ARGON2_PARALLELISM}.`,
        )
      }
      const algorithm = type === kdbxweb.CryptoEngine.Argon2TypeArgon2id ? 'argon2id' : 'argon2d'
      try {
        const result = argon2Sync(algorithm, {
          message: Buffer.from(password),
          nonce: Buffer.from(salt),
          parallelism,
          tagLength: length,
          memory,
          passes: iterations,
        })
        return result.buffer.slice(result.byteOffset, result.byteOffset + result.byteLength)
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error)
        throw new VaultError('operation-failed', `Argon2 key derivation failed: ${message}`)
      }
    },
  )
}

export function toArrayBuffer(value) {
  if (value instanceof ArrayBuffer) return value
  if (ArrayBuffer.isView(value)) {
    return value.buffer.slice(value.byteOffset, value.byteOffset + value.byteLength)
  }
  const buffer = Buffer.from(value)
  return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength)
}

export function bufferFromArrayBuffer(value) {
  if (value instanceof ArrayBuffer) return Buffer.from(value)
  if (ArrayBuffer.isView(value)) return Buffer.from(value.buffer, value.byteOffset, value.byteLength)
  return Buffer.from(value)
}

export function mapKdbxError(error) {
  if (error instanceof VaultError) return error
  if (error instanceof KdbxError) {
    switch (error.code) {
      case ERROR_CODES.InvalidKey:
        return new VaultError('invalid-credentials', 'The master password or key file is incorrect')
      case ERROR_CODES.BadSignature:
        return new VaultError('not-kdbx', 'The selected file is not a KDBX database')
      case ERROR_CODES.InvalidVersion:
        return new VaultError('unsupported-format', 'The KDBX file version is not supported')
      case ERROR_CODES.Unsupported:
      case ERROR_CODES.NotImplemented:
        return new VaultError(
          'unsupported-feature',
          `This KDBX feature is not supported: ${error.message || error.code}`,
        )
      case ERROR_CODES.InvalidArg:
        if (/key\s?file/i.test(error.message || '')) {
          return new VaultError('invalid-keyfile', `The key file is invalid: ${error.message}`)
        }
        return new VaultError('invalid-argument', `Invalid KDBX argument: ${error.message || 'unknown'}`)
      case ERROR_CODES.FileCorrupt:
        return new VaultError('file-corrupt', `The KDBX file is corrupt or cannot be decrypted: ${error.message}`)
      case ERROR_CODES.MergeError:
        return new VaultError('merge-failed', `The databases could not be merged: ${error.message}`)
      default:
        return new VaultError('operation-failed', `KDBX error (${error.code}): ${error.message}`)
    }
  }
  const message = error instanceof Error ? error.message : String(error)
  if (/key\s?file/i.test(message)) return new VaultError('invalid-keyfile', message)
  return new VaultError('operation-failed', message || 'KDBX operation failed')
}

/**
 * Parse the KDBX header and reject unreasonable KDF costs before decrypting.
 * The KDF parameters come from the untrusted file, so they must be bounded
 * before Argon2/AES-KDF allocates memory or burns CPU.
 */
export function assertKdfLimits(data) {
  let header
  try {
    header = kdbxweb.KdbxHeader.read(new kdbxweb.BinaryStream(toArrayBuffer(data)), {})
  } catch (error) {
    throw mapKdbxError(error)
  }
  if (header.versionMajor < 4) {
    const rounds = header.keyEncryptionRounds
    if (typeof rounds === 'number' && rounds > KDF_LIMITS.maxAesKdfRounds) {
      throw new VaultError(
        'unsupported-feature',
        `This KDBX file requests ${rounds} AES-KDF rounds, above the plugin limit of ${KDF_LIMITS.maxAesKdfRounds}. Raise maxAesKdfRounds in the dsh-kdbx configuration to open it.`,
      )
    }
    return
  }
  const parameters = header.kdfParameters
  if (!parameters) return
  const uuid = parameters.get('$UUID')
  const id = uuid && typeof uuid.byteLength === 'number' ? ByteUtils.bytesToBase64(uuid) : ''
  if (id === KDF_IDS.Argon2d || id === KDF_IDS.Argon2id) {
    const memoryBytes = numberValue(parameters.get('M'))
    const iterations = numberValue(parameters.get('I'))
    const parallelism = numberValue(parameters.get('P'))
    const version = numberValue(parameters.get('V'))
    if (version !== 0x13 && version !== undefined) {
      throw new VaultError(
        'unsupported-feature',
        `This KDBX file uses Argon2 version 0x${Number(version).toString(16)}, which Node.js crypto does not implement.`,
      )
    }
    if (typeof memoryBytes === 'number') {
      const memoryMiB = memoryBytes / 1024 / 1024
      if (memoryMiB > KDF_LIMITS.maxArgon2MemoryMiB + 0.001) {
        throw new VaultError(
          'unsupported-feature',
          `This KDBX file requests ${Math.round(memoryMiB * 100) / 100} MiB of Argon2 memory, above the plugin limit of ${KDF_LIMITS.maxArgon2MemoryMiB} MiB. Raise maxKdfMemoryMiB in the dsh-kdbx configuration to open it.`,
        )
      }
    }
    if (typeof iterations === 'number' && iterations > KDF_LIMITS.maxArgon2Iterations) {
      throw new VaultError(
        'unsupported-feature',
        `This KDBX file requests ${iterations} Argon2 passes, above the plugin limit of ${KDF_LIMITS.maxArgon2Iterations}. Raise maxKdfIterations in the dsh-kdbx configuration to open it.`,
      )
    }
    if (typeof parallelism === 'number' && parallelism > MAX_ARGON2_PARALLELISM) {
      throw new VaultError(
        'unsupported-feature',
        `This KDBX file requests Argon2 parallelism ${parallelism}, above the plugin limit of ${MAX_ARGON2_PARALLELISM}.`,
      )
    }
    return
  }
  if (id === KDF_IDS.Aes) {
    const rounds = numberValue(parameters.get('R'))
    if (typeof rounds === 'number' && rounds > KDF_LIMITS.maxAesKdfRounds) {
      throw new VaultError(
        'unsupported-feature',
        `This KDBX file requests ${rounds} AES-KDF rounds, above the plugin limit of ${KDF_LIMITS.maxAesKdfRounds}. Raise maxAesKdfRounds in the dsh-kdbx configuration to open it.`,
      )
    }
  }
}

export function createCredentials(password, keyFileBytes) {
  const protectedPassword =
    typeof password === 'string' && password.length > 0
      ? ProtectedValue.fromString(password)
      : null
  let keyFile = null
  if (keyFileBytes !== undefined && keyFileBytes !== null) {
    keyFile = toArrayBuffer(keyFileBytes)
  }
  return new Credentials(protectedPassword, keyFile)
}

export function credentialsHaveSecret(password, keyFileBytes) {
  return (typeof password === 'string' && password.length > 0) || Boolean(keyFileBytes && keyFileBytes.byteLength > 0)
}

export async function loadKdbx(data, credentials) {
  assertKdfLimits(data)
  try {
    return await Kdbx.load(toArrayBuffer(data), credentials)
  } catch (error) {
    throw mapKdbxError(error)
  }
}

export async function saveKdbx(db) {
  try {
    return bufferFromArrayBuffer(await db.save())
  } catch (error) {
    throw mapKdbxError(error)
  }
}

function setArgon2Strength(db, { memoryMiB, iterations, parallelism } = {}) {
  const parameters = db.header.kdfParameters
  if (!parameters) return
  const VT = kdbxweb.VarDictionary.ValueType
  const memory = Math.max(8, Math.floor(memoryMiB ?? DEFAULT_ARGON2_MEMORY_MIB))
  const passes = Math.max(1, Math.floor(iterations ?? DEFAULT_ARGON2_ITERATIONS))
  const lanes = Math.max(1, Math.floor(parallelism ?? DEFAULT_ARGON2_PARALLELISM))
  parameters.set('M', VT.UInt64, kdbxweb.Int64.from(memory * 1024 * 1024))
  parameters.set('I', VT.UInt64, kdbxweb.Int64.from(passes))
  parameters.set('P', VT.UInt32, lanes)
}

export function createKdbx(credentials, name) {
  const db = Kdbx.create(credentials, name || 'KDBX')
  db.setKdf(KDF_IDS.Argon2id)
  setArgon2Strength(db)
  return db
}

export function setKdbxKdf(db, kdf) {
  const key = String(kdf || 'argon2id').toLowerCase()
  if (key !== 'argon2id' && key !== 'argon2d' && key !== 'aes') {
    throw new VaultError('invalid-argument', 'kdf must be one of argon2id, argon2d or aes')
  }
  if (db.versionMajor < 4 && key !== 'aes') {
    throw new VaultError('invalid-argument', 'Argon2 key derivation requires KDBX 4; upgrade the database first')
  }
  if (key === 'aes') db.setKdf(KDF_IDS.Aes)
  else {
    db.setKdf(key === 'argon2id' ? KDF_IDS.Argon2id : KDF_IDS.Argon2d)
    setArgon2Strength(db)
  }
  db.meta.settingsChanged = new Date()
  return db
}

export function setKdbxVersion(db, version) {
  const target = Number(version)
  if (target !== 3 && target !== 4) {
    throw new VaultError('invalid-argument', 'version must be 3 or 4')
  }
  if (db.versionMajor === target) return db
  db.setVersion(target)
  if (target === 4) {
    db.setKdf(KDF_IDS.Argon2id)
    setArgon2Strength(db)
  }
  db.meta.settingsChanged = new Date()
  return db
}

export async function changeCredentials(db, { newPassword, newKeyFile, removeKeyFile = false }) {
  const previous = db.credentials
  const next = new Credentials(null)
  if (newPassword !== undefined) {
    await next.setPassword(
      newPassword === null || newPassword === '' ? null : ProtectedValue.fromString(String(newPassword)),
    )
  } else if (previous.passwordHash) {
    next.passwordHash = previous.passwordHash.clone()
  }
  if (removeKeyFile) {
    await next.setKeyFile(null)
  } else if (newKeyFile !== undefined && newKeyFile !== null) {
    await next.setKeyFile(toArrayBuffer(newKeyFile))
  } else if (previous.keyFileHash) {
    next.keyFileHash = previous.keyFileHash.clone()
  }
  if (!next.passwordHash && !next.keyFileHash) {
    throw new VaultError('invalid-argument', 'A vault must keep a password, a key file, or both')
  }
  db.credentials = next
  db.meta.settingsChanged = new Date()
}

export async function generateKeyFileBytes(version = 1) {
  const bytes = await Credentials.createRandomKeyFile(version === 2 ? 2 : 1)
  return Buffer.from(bytes)
}

function fieldText(value) {
  if (value === undefined || value === null) return ''
  if (value instanceof ProtectedValue) return value.getText()
  return String(value)
}

export function entryFieldText(entry, name) {
  return fieldText(entry.fields.get(name))
}

function entryDisplayText(entry) {
  for (const name of ['Title', 'UserName', 'URL']) {
    const value = entryFieldText(entry, name)
    if (typeof value === 'string' && value.trim()) return value
  }
  return ''
}

function fieldOutput(value, reveal) {
  const protectedField = value instanceof ProtectedValue
  if (protectedField) {
    return {
      protected: true,
      value: reveal ? value.getText() : null,
      hasValue: value.byteLength > 0,
    }
  }
  const text = value === undefined || value === null ? '' : String(value)
  return { protected: false, value: text, hasValue: text.length > 0 }
}

function iso(value) {
  return value instanceof Date && !Number.isNaN(value.getTime()) ? value.toISOString() : null
}

function isExpired(entry, now = Date.now()) {
  return Boolean(entry.times.expires && entry.times.expiryTime && entry.times.expiryTime.getTime() <= now)
}

function customIconId(value) {
  return value && typeof value.id === 'string' ? value.id : null
}

function binarySize(db, binary) {
  try {
    return readBinaryBytes(db, binary).length
  } catch {
    return null
  }
}

export function readBinaryBytes(db, binary) {
  let value = binary
  if (KdbxBinaries.isKdbxBinaryWithHash(value)) value = value.value
  if (value instanceof ProtectedValue) return Buffer.from(value.getBinary())
  if (value instanceof ArrayBuffer) return Buffer.from(value)
  if (ArrayBuffer.isView(value)) return Buffer.from(value.buffer, value.byteOffset, value.byteLength)
  if (value && typeof value.hash === 'string') {
    const stored = db.binaries.getValueByHash(value.hash)
    if (stored instanceof ProtectedValue) return Buffer.from(stored.getBinary())
    if (stored instanceof ArrayBuffer) return Buffer.from(stored)
    if (ArrayBuffer.isView(stored)) return Buffer.from(stored.buffer, stored.byteOffset, stored.byteLength)
  }
  return Buffer.alloc(0)
}

export function isProtectedBinary(binary) {
  const value = KdbxBinaries.isKdbxBinaryWithHash(binary) ? binary.value : binary
  return value instanceof ProtectedValue
}

export function listAttachments(db, entry) {
  const items = []
  for (const [name, binary] of entry.binaries) {
    items.push({
      name,
      size: binarySize(db, binary),
      protected: isProtectedBinary(binary),
    })
  }
  items.sort((a, b) => a.name.localeCompare(b.name))
  return items
}

export function findEntry(db, entryId) {
  const id = String(entryId ?? '')
  if (!id) throw new VaultError('invalid-argument', 'entry id is required')
  const root = db.getDefaultGroup()
  for (const entry of root.allEntries()) {
    if (entry.uuid.id === id) return entry
  }
  throw new VaultError('entry-not-found', `No entry with id "${id}" exists in this vault`)
}

export function resolveGroup(db, groupId, { defaultRoot = true } = {}) {
  if (groupId === undefined || groupId === null || groupId === '' || groupId === 'root') {
    if (defaultRoot) return db.getDefaultGroup()
    throw new VaultError('invalid-argument', 'group id is required')
  }
  const group = db.getGroup(String(groupId))
  if (!group) throw new VaultError('group-not-found', `No group with id "${groupId}" exists in this vault`)
  return group
}

function recycleBinGroup(db) {
  const uuid = db.meta.recycleBinUuid
  return uuid ? db.getGroup(uuid.id) : undefined
}

function entriesExcludingRecycle(db) {
  const root = db.getDefaultGroup()
  const recycle = recycleBinGroup(db)
  if (!recycle) return [...root.allEntries()]
  const recycledGroups = new Set([...recycle.allGroups()].map((group) => group.uuid.id))
  return [...root.allEntries()].filter((entry) => !recycledGroups.has(entry.parentGroup?.uuid.id))
}

function collectGroupEntries(group, db, recursive) {
  if (!recursive) return [...group.entries]
  const recycle = recycleBinGroup(db)
  const out = []
  const walk = (current) => {
    for (const entry of current.entries) out.push(entry)
    for (const child of current.groups) {
      if (recycle && child.uuid.id === recycle.uuid.id) continue
      walk(child)
    }
  }
  walk(group)
  return out
}

function countGroupsExcludingRecycle(group, db) {
  const recycle = recycleBinGroup(db)
  let count = 1
  for (const child of group.groups) {
    if (recycle && child.uuid.id === recycle.uuid.id) continue
    count += countGroupsExcludingRecycle(child, db)
  }
  return count
}

export function isRecycleBin(group, db) {
  const recycle = db.meta.recycleBinUuid
  return Boolean(recycle && group && group.uuid.id === recycle.id)
}

function isInRecycleBin(entry, db) {
  const recycle = recycleBinGroup(db)
  return Boolean(recycle && entry.parentGroup && entry.parentGroup.uuid.id === recycle.uuid.id)
}

function serializeGroupNode(group, db) {
  const recycleId = db.meta.recycleBinUuid?.id
  const children = [...group.groups].sort((a, b) => {
    const aRecycle = a.uuid.id === recycleId ? 1 : 0
    const bRecycle = b.uuid.id === recycleId ? 1 : 0
    if (aRecycle !== bRecycle) return aRecycle - bRecycle
    return (a.name || '').localeCompare(b.name || '', undefined, { sensitivity: 'base' })
  })
  return {
    id: group.uuid.id,
    name: group.name || '',
    notes: group.notes || '',
    icon: group.icon ?? null,
    customIconId: customIconId(group.customIcon),
    tags: [...(group.tags || [])],
    expanded: group.expanded !== false,
    parentId: group.parentGroup ? group.parentGroup.uuid.id : null,
    isRoot: group === db.getDefaultGroup(),
    isRecycleBin: Boolean(recycleId && group.uuid.id === recycleId),
    enableAutoType: group.enableAutoType ?? null,
    enableSearching: group.enableSearching ?? null,
    directEntryCount: group.entries.length,
    directGroupCount: group.groups.length,
    totalEntryCount: collectGroupEntries(group, db, true).length,
    totalGroupCount: countGroupsExcludingRecycle(group, db),
    groups: children.map((child) => serializeGroupNode(child, db)),
  }
}

export function serializeGroupTree(db) {
  return serializeGroupNode(db.getDefaultGroup(), db)
}

export function flattenGroups(db) {
  const out = []
  const walk = (node, depth, path) => {
    out.push({
      id: node.id,
      name: node.name,
      path,
      depth,
      isRoot: node.isRoot,
      isRecycleBin: node.isRecycleBin,
      directEntryCount: node.directEntryCount,
      totalEntryCount: node.totalEntryCount,
    })
    for (const child of node.groups) {
      walk(child, depth + 1, path ? `${path} / ${child.name || '(unnamed)'}` : child.name || '(unnamed)')
    }
  }
  walk(serializeGroupTree(db), 0, '')
  return out
}

export function serializeEntrySummary(entry) {
  const out = {}
  for (const name of ['Title', 'UserName', 'URL', 'Notes', 'Password']) {
    out[name] = fieldOutput(entry.fields.get(name), false)
  }
  const title = out.Title.protected ? '••••••••' : out.Title.value
  const username = out.UserName.protected ? null : out.UserName.value
  const url = out.URL.protected ? null : out.URL.value
  const hasText = (value) => typeof value === 'string' && value.trim() !== ''
  const displayTitle = hasText(title)
    ? title
    : (hasText(username) ? username : (hasText(url) ? url : '(untitled)'))
  return {
    id: entry.uuid.id,
    groupId: entry.parentGroup ? entry.parentGroup.uuid.id : null,
    title: displayTitle,
    username,
    url,
    hasPassword: out.Password.hasValue,
    hasNotes: out.Notes.hasValue,
    hasTotp: hasTotpFields(entry.fields),
    attachmentCount: entry.binaries.size,
    tags: [...(entry.tags || [])],
    icon: entry.icon ?? null,
    customIconId: customIconId(entry.customIcon),
    expires: Boolean(entry.times.expires),
    expiryTime: iso(entry.times.expiryTime),
    expired: isExpired(entry),
    lastModTime: iso(entry.times.lastModTime),
    creationTime: iso(entry.times.creationTime),
  }
}

function serializeHistory(db, entry, reveal) {
  return entry.history.map((snapshot, index) => ({
    index,
    ...serializeEntry(snapshot, { db, reveal, includeHistory: false }),
  }))
}

export function serializeEntry(entry, { db, reveal = false, includeHistory = false } = {}) {
  const fields = [...entry.fields].map(([name, value]) => {
    const output = fieldOutput(value, reveal)
    return { name, ...output }
  })
  const field = (name) => fieldOutput(entry.fields.get(name), reveal)
  const password = field('Password')
  const title = field('Title')
  return {
    id: entry.uuid.id,
    groupId: entry.parentGroup ? entry.parentGroup.uuid.id : null,
    title: title.protected && !reveal ? null : title.value,
    username: field('UserName').protected && !reveal ? null : field('UserName').value,
    password: password.protected && !reveal ? null : password.value,
    url: field('URL').protected && !reveal ? null : field('URL').value,
    notes: field('Notes').protected && !reveal ? null : field('Notes').value,
    hasPassword: password.hasValue,
    fields,
    tags: [...(entry.tags || [])],
    icon: entry.icon ?? null,
    customIconId: customIconId(entry.customIcon),
    fgColor: entry.fgColor || null,
    bgColor: entry.bgColor || null,
    overrideUrl: entry.overrideUrl || null,
    qualityCheck: typeof entry.qualityCheck === 'boolean' ? entry.qualityCheck : null,
    expires: Boolean(entry.times.expires),
    expiryTime: iso(entry.times.expiryTime),
    expired: isExpired(entry),
    times: {
      creationTime: iso(entry.times.creationTime),
      lastModTime: iso(entry.times.lastModTime),
      lastAccessTime: iso(entry.times.lastAccessTime),
      expiryTime: iso(entry.times.expiryTime),
      locationChanged: iso(entry.times.locationChanged),
      expires: Boolean(entry.times.expires),
      usageCount: entry.times.usageCount ?? 0,
    },
    hasTotp: hasTotpFields(entry.fields),
    attachments: db ? listAttachments(db, entry) : [...entry.binaries.keys()].sort((a, b) => a.localeCompare(b)),
    historyCount: entry.history.length,
    history: includeHistory ? serializeHistory(db, entry, reveal) : undefined,
    autoType: entry.autoType ? JSON.parse(JSON.stringify(entry.autoType)) : null,
    customData: entry.customData
      ? Object.fromEntries([...entry.customData].map(([key, item]) => [key, item?.value ?? null]))
      : null,
  }
}

function fieldDisplay(fields, name, reveal = false) {
  return fieldOutput(fields.get(name), reveal)
}

export function entryMatchesQuery(entry, query) {
  const needle = String(query || '').trim().toLowerCase()
  if (!needle) return true
  for (const [name, value] of entry.fields) {
    if (name.toLowerCase().includes(needle)) return true
    if (value instanceof ProtectedValue) continue
    if (String(value ?? '').toLowerCase().includes(needle)) return true
  }
  return (entry.tags || []).some((tag) => String(tag).toLowerCase().includes(needle))
}

export function listEntries(db, options = {}) {
  const query = typeof options.query === 'string' ? options.query.trim() : ''
  let entries
  if (query) {
    if (options.groupId === undefined || options.groupId === null || options.groupId === '' || options.groupId === 'all') {
      entries = entriesExcludingRecycle(db)
    } else {
      entries = collectGroupEntries(resolveGroup(db, options.groupId), db, true)
    }
    entries = entries.filter((entry) => entryMatchesQuery(entry, query))
  } else if (options.groupId === 'all' || options.groupId === undefined || options.groupId === null || options.groupId === '') {
    entries = entriesExcludingRecycle(db)
  } else {
    const group = resolveGroup(db, options.groupId)
    entries = collectGroupEntries(group, db, Boolean(options.recursive))
  }
  entries.sort((a, b) => {
    const titleCompare = entryDisplayText(a).localeCompare(entryDisplayText(b), undefined, { sensitivity: 'base' })
    if (titleCompare !== 0) return titleCompare
    return entryFieldText(a, 'UserName').localeCompare(entryFieldText(b, 'UserName'), undefined, { sensitivity: 'base' })
  })
  const total = entries.length
  const limit = Math.max(1, Math.min(1000, Number.isFinite(Number(options.limit)) ? Math.floor(Number(options.limit)) : 200))
  const offset = Math.max(0, Number.isFinite(Number(options.offset)) ? Math.floor(Number(options.offset)) : 0)
  return {
    total,
    offset,
    limit,
    entries: entries.slice(offset, offset + limit).map(serializeEntrySummary),
  }
}

function normalizeFieldsInput(input) {
  const result = []
  if (input === undefined || input === null) return result
  if (Array.isArray(input)) {
    for (const item of input) {
      if (!item || typeof item !== 'object') throw new VaultError('invalid-argument', 'Each field must be an object')
      result.push({
        name: String(item.name ?? '').trim(),
        value: item.value,
        protected: typeof item.protected === 'boolean' ? item.protected : undefined,
      })
    }
  } else if (typeof input === 'object') {
    for (const [name, value] of Object.entries(input)) {
      result.push({ name: String(name).trim(), value, protected: undefined })
    }
  } else {
    throw new VaultError('invalid-argument', 'fields must be an object or an array of {name, value, protected}')
  }
  for (const item of result) {
    if (!item.name) throw new VaultError('invalid-argument', 'Field names must not be empty')
    if (item.value === null || item.value === undefined) {
      throw new VaultError('invalid-argument', `Field "${item.name}" has no value; use removeFields to delete a field`)
    }
    if (typeof item.value === 'object') {
      throw new VaultError('invalid-argument', `Field "${item.name}" value must be a string`)
    }
    item.value = String(item.value)
  }
  return result
}

function normalizeTagsInput(input) {
  if (input === undefined) return undefined
  if (input === null) return []
  const values = Array.isArray(input) ? input : String(input).split(/[,;]/)
  return [...new Set(values.map((value) => String(value).trim()).filter(Boolean))]
}

function validateCustomIcon(db, id) {
  if (id === null || id === '') return null
  const value = String(id)
  if (!db.meta.customIcons.has(value)) throw new VaultError('custom-icon-not-found', `No custom icon with id "${value}" exists`)
  return new KdbxUuid(value)
}

function parseDateInput(value, name) {
  if (value === null) return null
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) throw new VaultError('invalid-argument', `${name} must be a valid date`)
  return date
}

function parseColor(value) {
  if (value === null || value === undefined || value === '') return undefined
  const color = String(value)
  if (!/^#[0-9a-fA-F]{6}$/.test(color)) throw new VaultError('invalid-argument', 'Colors must be in #RRGGBB format')
  return color
}

function validateIcon(value) {
  const icon = Number(value)
  if (!Number.isInteger(icon) || icon < 0 || icon > 68) throw new VaultError('invalid-argument', 'icon must be an integer between 0 and 68')
  return icon
}

export function updateEntry(db, entryId, patch = {}) {
  const entry = findEntry(db, entryId)
  if (!patch || typeof patch !== 'object') throw new VaultError('invalid-argument', 'patch must be an object')

  const fieldChanges = []
  for (const item of normalizeFieldsInput(patch.fields)) {
    const existing = entry.fields.get(item.name)
    const wasProtected = existing instanceof ProtectedValue
    const shouldProtect = item.protected === undefined
      ? (wasProtected || (existing === undefined && item.name === 'Password'))
      : item.protected
    if (existing !== undefined) {
      const sameValue = fieldText(existing) === item.value
      if (sameValue && wasProtected === shouldProtect) continue
    }
    fieldChanges.push({ ...item, protected: shouldProtect })
  }
  const removeFields = Array.isArray(patch.removeFields)
    ? [...new Set(patch.removeFields.map((name) => String(name).trim()).filter(Boolean))]
    : []
  for (const name of removeFields) {
    if (!entry.fields.has(name)) continue
    fieldChanges.push({ name, remove: true })
  }

  const tags = normalizeTagsInput(patch.tags)
  const tagsChanged = tags !== undefined && JSON.stringify(tags) !== JSON.stringify(entry.tags || [])
  let iconChanged = false
  if (patch.icon !== undefined) {
    const next = validateIcon(patch.icon)
    if (entry.icon !== next) {
      entry.icon = next
      iconChanged = true
    }
  }
  let customIconChanged = false
  if (patch.customIconId !== undefined) {
    const next = validateCustomIcon(db, patch.customIconId)
    const current = customIconId(entry.customIcon)
    if ((next ? next.id : null) !== current) {
      entry.customIcon = next ?? undefined
      customIconChanged = true
    }
  }
  let colorsChanged = false
  if (patch.fgColor !== undefined) {
    const next = parseColor(patch.fgColor)
    if ((entry.fgColor || undefined) !== next) {
      entry.fgColor = next
      colorsChanged = true
    }
  }
  if (patch.bgColor !== undefined) {
    const next = parseColor(patch.bgColor)
    if ((entry.bgColor || undefined) !== next) {
      entry.bgColor = next
      colorsChanged = true
    }
  }
  let overrideUrlChanged = false
  if (patch.overrideUrl !== undefined) {
    const next = patch.overrideUrl === null || patch.overrideUrl === '' ? undefined : String(patch.overrideUrl)
    if ((entry.overrideUrl || undefined) !== next) {
      entry.overrideUrl = next
      overrideUrlChanged = true
    }
  }
  let expiresChanged = false
  if (patch.expires !== undefined) {
    const next = Boolean(patch.expires)
    if (Boolean(entry.times.expires) !== next) {
      entry.times.expires = next
      expiresChanged = true
    }
  }
  if (patch.expiryTime !== undefined) {
    const next = parseDateInput(patch.expiryTime, 'expiryTime')
    if (next === null) {
      if (entry.times.expiryTime !== undefined) {
        entry.times.expiryTime = undefined
        expiresChanged = true
      }
    } else if (!entry.times.expiryTime || entry.times.expiryTime.getTime() !== next.getTime()) {
      entry.times.expiryTime = next
      expiresChanged = true
    }
  }
  let autoTypeChanged = false
  if (patch.autoType !== undefined) {
    if (!patch.autoType || typeof patch.autoType !== 'object') throw new VaultError('invalid-argument', 'autoType must be an object')
    const next = JSON.parse(JSON.stringify(patch.autoType))
    const current = JSON.stringify(entry.autoType)
    const merged = JSON.stringify(next)
    if (current !== merged) {
      entry.autoType = {
        enabled: Boolean(next.enabled),
        obfuscation: Number.isInteger(next.obfuscation) ? next.obfuscation : 0,
        defaultSequence: typeof next.defaultSequence === 'string' ? next.defaultSequence : undefined,
        items: Array.isArray(next.items)
          ? next.items.map((item) => ({
              window: String(item.window ?? ''),
              keystrokeSequence: String(item.keystrokeSequence ?? ''),
            }))
          : [],
      }
      autoTypeChanged = true
    }
  }
  if (patch.qualityCheck !== undefined) {
    const next = patch.qualityCheck === null ? undefined : Boolean(patch.qualityCheck)
    if (entry.qualityCheck !== next) {
      entry.qualityCheck = next
      iconChanged = true
    }
  }

  let moveTarget
  if (patch.groupId !== undefined) {
    moveTarget = resolveGroup(db, patch.groupId)
    if (isRecycleBin(moveTarget, db)) {
      throw new VaultError('invalid-argument', 'Move to the recycle bin is done with the delete action')
    }
  }
  const moveChanged = Boolean(moveTarget && (!entry.parentGroup || entry.parentGroup.uuid.id !== moveTarget.uuid.id))
  const contentChanged =
    fieldChanges.length > 0 || tagsChanged || iconChanged || customIconChanged || colorsChanged ||
    overrideUrlChanged || expiresChanged || autoTypeChanged
  if (!contentChanged && !moveChanged) return entry

  if (contentChanged) entry.pushHistory()
  if (tags !== undefined) entry.tags = tags
  for (const change of fieldChanges) {
    if (change.remove) entry.fields.delete(change.name)
    else if (change.protected) entry.fields.set(change.name, ProtectedValue.fromString(change.value))
    else entry.fields.set(change.name, change.value)
  }
  if (moveTarget) db.move(entry, moveTarget)
  entry.times.update()
  return entry
}

export async function addAttachment(db, entryId, name, bytes, { protected: protectedBinary = false, overwrite = false } = {}) {
  const entry = findEntry(db, entryId)
  const attachmentName = String(name ?? '').trim()
  if (!attachmentName) throw new VaultError('invalid-argument', 'Attachment name is required')
  if (attachmentName.length > 512) throw new VaultError('invalid-argument', 'Attachment name is too long')
  if (entry.binaries.has(attachmentName) && !overwrite) {
    throw new VaultError('attachment-exists', `An attachment named "${attachmentName}" already exists`)
  }
  if (!bytes || bytes.length === 0) throw new VaultError('invalid-argument', 'Attachment is empty')
  entry.pushHistory()
  const value = protectedBinary
    ? ProtectedValue.fromBinary(toArrayBuffer(Buffer.from(bytes)))
    : new Uint8Array(Buffer.from(bytes))
  let binary
  try {
    binary = await db.createBinary(value)
  } catch (error) {
    throw mapKdbxError(error)
  }
  entry.binaries.set(attachmentName, binary)
  entry.times.update()
  return listAttachments(db, entry)
}

export function removeAttachment(db, entryId, name) {
  const entry = findEntry(db, entryId)
  const attachmentName = String(name ?? '')
  if (!entry.binaries.has(attachmentName)) {
    throw new VaultError('attachment-not-found', `No attachment named "${attachmentName}" exists on this entry`)
  }
  entry.pushHistory()
  entry.binaries.delete(attachmentName)
  entry.times.update()
  return listAttachments(db, entry)
}

export function readAttachment(db, entryId, name) {
  const entry = findEntry(db, entryId)
  const attachmentName = String(name ?? '')
  const binary = entry.binaries.get(attachmentName)
  if (!binary) throw new VaultError('attachment-not-found', `No attachment named "${attachmentName}" exists on this entry`)
  return readBinaryBytes(db, binary)
}

export function getEntryHistory(db, entryId, { reveal = false } = {}) {
  const entry = findEntry(db, entryId)
  return { id: entry.uuid.id, count: entry.history.length, history: serializeHistory(db, entry, reveal) }
}

export function restoreHistory(db, entryId, index) {
  const entry = findEntry(db, entryId)
  const at = Number(index)
  if (!Number.isInteger(at) || at < 0 || at >= entry.history.length) {
    throw new VaultError('invalid-argument', `History index must be between 0 and ${Math.max(0, entry.history.length - 1)}`)
  }
  const historical = entry.history[at]
  entry.pushHistory()
  entry.copyFrom(historical)
  entry.removeHistory(at, 1)
  entry.times.update()
  return entry
}

export function createEntry(db, groupId, input = {}) {
  if (!input || typeof input !== 'object') throw new VaultError('invalid-argument', 'entry input must be an object')
  const group = resolveGroup(db, groupId)
  if (isRecycleBin(group, db)) throw new VaultError('invalid-argument', 'New entries cannot be created inside the recycle bin')
  const entry = db.createEntry(group)
  for (const item of normalizeFieldsInput(input.fields)) {
    const shouldProtect = item.protected === undefined ? item.name === 'Password' : item.protected
    entry.fields.set(item.name, shouldProtect ? ProtectedValue.fromString(item.value) : item.value)
  }
  if (!entry.fields.has('Title')) entry.fields.set('Title', '')
  if (!entry.fields.has('UserName')) entry.fields.set('UserName', '')
  if (!entry.fields.has('Password')) entry.fields.set('Password', ProtectedValue.fromString(''))
  if (!entry.fields.has('URL')) entry.fields.set('URL', '')
  if (!entry.fields.has('Notes')) entry.fields.set('Notes', '')
  const tags = normalizeTagsInput(input.tags)
  if (tags) entry.tags = tags
  if (input.icon !== undefined) {
    entry.icon = validateIcon(input.icon)
  } else {
    entry.icon = Consts.Icons.Key
  }
  if (input.customIconId !== undefined) entry.customIcon = validateCustomIcon(db, input.customIconId) ?? undefined
  if (input.fgColor !== undefined) entry.fgColor = parseColor(input.fgColor)
  if (input.bgColor !== undefined) entry.bgColor = parseColor(input.bgColor)
  if (input.overrideUrl !== undefined) entry.overrideUrl = input.overrideUrl ? String(input.overrideUrl) : undefined
  if (input.expiryTime !== undefined) entry.times.expiryTime = parseDateInput(input.expiryTime, 'expiryTime') ?? undefined
  if (input.expires !== undefined) entry.times.expires = Boolean(input.expires)
  for (const [name, value] of Object.entries(input.customData || {})) {
    if (!entry.customData) entry.customData = new Map()
    entry.customData.set(String(name), { value: String(value), lastModified: new Date() })
  }
  entry.times.update()
  return entry
}

export function deleteEntry(db, entryId, { permanent = false } = {}) {
  const entry = findEntry(db, entryId)
  const alreadyInTrash = isInRecycleBin(entry, db)
  const recycle = recycleBinGroup(db)
  if (permanent || alreadyInTrash || !recycle || !db.meta.recycleBinEnabled) {
    db.move(entry, null)
    return { id: entry.uuid.id, permanent: true }
  }
  db.move(entry, recycle)
  entry.times.update()
  return { id: entry.uuid.id, permanent: false, movedTo: recycle.uuid.id }
}

export function restoreEntry(db, entryId, groupId) {
  const entry = findEntry(db, entryId)
  const recycle = recycleBinGroup(db)
  if (!recycle || !entry.parentGroup || entry.parentGroup.uuid.id !== recycle.uuid.id) {
    throw new VaultError('invalid-argument', 'This entry is not in the recycle bin')
  }
  let target
  if (groupId !== undefined && groupId !== null && groupId !== '') {
    target = resolveGroup(db, groupId)
  } else if (entry.previousParentGroup && !isRecycleBin({ uuid: entry.previousParentGroup }, db)) {
    target = db.getGroup(entry.previousParentGroup.id)
  }
  if (!target || isRecycleBin(target, db)) target = db.getDefaultGroup()
  if (isRecycleBin(target, db)) throw new VaultError('invalid-argument', 'Choose a group outside the recycle bin')
  db.move(entry, target)
  entry.times.update()
  return entry
}

export function createGroup(db, parentId, name, input = {}) {
  const parent = resolveGroup(db, parentId)
  if (isRecycleBin(parent, db)) throw new VaultError('invalid-argument', 'New groups cannot be created inside the recycle bin')
  const groupName = String(name ?? '').trim()
  if (!groupName) throw new VaultError('invalid-argument', 'Group name is required')
  const group = db.createGroup(parent, groupName)
  if (input.notes !== undefined) group.notes = String(input.notes)
  if (input.tags !== undefined) group.tags = normalizeTagsInput(input.tags) || []
  if (input.icon !== undefined) group.icon = validateIcon(input.icon)
  if (input.customIconId !== undefined) group.customIcon = validateCustomIcon(db, input.customIconId) ?? undefined
  if (input.expanded !== undefined) group.expanded = Boolean(input.expanded)
  if (input.enableAutoType !== undefined) group.enableAutoType = input.enableAutoType === null ? null : Boolean(input.enableAutoType)
  if (input.enableSearching !== undefined) group.enableSearching = input.enableSearching === null ? null : Boolean(input.enableSearching)
  group.times.update()
  return group
}

function isDescendantGroup(candidate, ancestor) {
  let current = candidate
  while (current) {
    if (current === ancestor) return true
    current = current.parentGroup
  }
  return false
}

export function updateGroup(db, groupId, patch = {}) {
  const group = resolveGroup(db, groupId, { defaultRoot: false })
  if (!patch || typeof patch !== 'object') throw new VaultError('invalid-argument', 'patch must be an object')
  const root = db.getDefaultGroup()
  let changed = false
  if (patch.name !== undefined) {
    const name = String(patch.name).trim()
    if (!name) throw new VaultError('invalid-argument', 'Group name is required')
    if (group.name !== name) {
      group.name = name
      changed = true
    }
  }
  if (patch.notes !== undefined) {
    const notes = String(patch.notes)
    if ((group.notes || '') !== notes) {
      group.notes = notes
      changed = true
    }
  }
  if (patch.tags !== undefined) {
    const tags = normalizeTagsInput(patch.tags) || []
    if (JSON.stringify(tags) !== JSON.stringify(group.tags || [])) {
      group.tags = tags
      changed = true
    }
  }
  if (patch.icon !== undefined) {
    const icon = validateIcon(patch.icon)
    if (group.icon !== icon) {
      group.icon = icon
      changed = true
    }
  }
  if (patch.customIconId !== undefined) {
    const next = validateCustomIcon(db, patch.customIconId)
    if ((next ? next.id : null) !== customIconId(group.customIcon)) {
      group.customIcon = next ?? undefined
      changed = true
    }
  }
  if (patch.expanded !== undefined) {
    const expanded = Boolean(patch.expanded)
    if (group.expanded !== expanded) {
      group.expanded = expanded
      changed = true
    }
  }
  if (patch.enableAutoType !== undefined) {
    const next = patch.enableAutoType === null ? null : Boolean(patch.enableAutoType)
    if (group.enableAutoType !== next) {
      group.enableAutoType = next
      changed = true
    }
  }
  if (patch.enableSearching !== undefined) {
    const next = patch.enableSearching === null ? null : Boolean(patch.enableSearching)
    if (group.enableSearching !== next) {
      group.enableSearching = next
      changed = true
    }
  }
  if (patch.parentId !== undefined) {
    if (group === root) throw new VaultError('invalid-argument', 'The root group cannot be moved')
    if (isRecycleBin(group, db)) throw new VaultError('invalid-argument', 'The recycle bin cannot be moved')
    const target = resolveGroup(db, patch.parentId, { defaultRoot: false })
    if (isRecycleBin(target, db)) throw new VaultError('invalid-argument', 'The recycle bin cannot be a parent group')
    if (isDescendantGroup(target, group)) throw new VaultError('invalid-argument', 'A group cannot be moved into itself or one of its descendants')
    if (!group.parentGroup || group.parentGroup.uuid.id !== target.uuid.id) {
      db.move(group, target)
      changed = true
    }
  }
  if (changed) group.times.update()
  return group
}

export function deleteGroup(db, groupId, { permanent = false } = {}) {
  const group = resolveGroup(db, groupId, { defaultRoot: false })
  const root = db.getDefaultGroup()
  if (group === root) throw new VaultError('invalid-argument', 'The root group cannot be deleted')
  if (isRecycleBin(group, db)) throw new VaultError('invalid-argument', 'The recycle bin cannot be deleted; empty it instead')
  const recycle = recycleBinGroup(db)
  const alreadyInTrash = Boolean(recycle && group.parentGroup && group.parentGroup.uuid.id === recycle.uuid.id)
  if (permanent || alreadyInTrash || !recycle || !db.meta.recycleBinEnabled) {
    db.move(group, null)
    return { id: group.uuid.id, permanent: true }
  }
  db.move(group, recycle)
  group.times.update()
  return { id: group.uuid.id, permanent: false, movedTo: recycle.uuid.id }
}

export function restoreGroup(db, groupId, parentId) {
  const group = resolveGroup(db, groupId, { defaultRoot: false })
  const recycle = recycleBinGroup(db)
  if (!recycle || !group.parentGroup || group.parentGroup.uuid.id !== recycle.uuid.id) {
    throw new VaultError('invalid-argument', 'This group is not in the recycle bin')
  }
  let target
  if (parentId !== undefined && parentId !== null && parentId !== '') {
    target = resolveGroup(db, parentId, { defaultRoot: false })
  } else if (group.previousParentGroup) {
    target = db.getGroup(group.previousParentGroup.id)
  }
  if (!target || isRecycleBin(target, db) || isDescendantGroup(target, group)) target = db.getDefaultGroup()
  if (isRecycleBin(target, db)) throw new VaultError('invalid-argument', 'Choose a group outside the recycle bin')
  db.move(group, target)
  group.times.update()
  return group
}

export function emptyRecycleBin(db) {
  const recycle = recycleBinGroup(db)
  if (!recycle) return { removedEntries: 0, removedGroups: 0 }
  let removedEntries = 0
  let removedGroups = 0
  for (const entry of [...recycle.entries]) {
    db.move(entry, null)
    removedEntries += 1
  }
  for (const group of [...recycle.groups]) {
    removedGroups += 1
    db.move(group, null)
  }
  recycle.times.update()
  return { removedEntries, removedGroups }
}

export function createRecycleBin(db) {
  if (recycleBinGroup(db)) return recycleBinGroup(db)
  db.createRecycleBin()
  return recycleBinGroup(db)
}

export function hasCredentialSecret(db) {
  return Boolean(db.credentials && (db.credentials.passwordHash || db.credentials.keyFileHash))
}

export function mergeKdbx(db, remote) {
  try {
    db.merge(remote)
  } catch (error) {
    throw mapKdbxError(error)
  }
  return db
}

export function cleanupKdbx(db) {
  const before = {
    customIcons: db.meta.customIcons.size,
    binaries: db.binaries.getAllWithHashes().length,
  }
  db.cleanup({ historyRules: true, customIcons: true, binaries: true })
  return {
    removedCustomIcons: Math.max(0, before.customIcons - db.meta.customIcons.size),
    removedBinaries: Math.max(0, before.binaries - db.binaries.getAllWithHashes().length),
  }
}

export function listCustomIcons(db) {
  return [...db.meta.customIcons].map(([id, icon]) => ({
    id,
    name: icon?.name || '',
    size: icon?.data?.byteLength ?? 0,
    dataBase64: icon?.data ? ByteUtils.bytesToBase64(icon.data) : '',
  }))
}

export function addCustomIcon(db, dataBase64, name = '') {
  const raw = String(dataBase64 || '').replace(/^data:[^,]+,/, '')
  if (!raw) throw new VaultError('invalid-argument', 'Icon data is required')
  let bytes
  try {
    bytes = Buffer.from(raw, 'base64')
  } catch {
    throw new VaultError('invalid-argument', 'Icon data is not valid base64')
  }
  if (bytes.length === 0) throw new VaultError('invalid-argument', 'Icon data is empty')
  if (bytes.length > 1024 * 1024) throw new VaultError('too-large', 'Custom icons are limited to 1 MiB')
  const id = KdbxUuid.random().id
  db.meta.customIcons.set(id, {
    data: toArrayBuffer(bytes),
    name: String(name || ''),
    lastModified: new Date(),
  })
  return { id, name: String(name || ''), size: bytes.length }
}

export function customIconIdOf(obj) {
  return customIconId(obj?.customIcon)
}

function numberValue(value) {
  if (typeof value === 'number') return value
  if (value && typeof value.value === 'number') return value.value
  return undefined
}

export function kdfInfo(db) {
  if (db.versionMajor < 4) {
    return {
      algorithm: 'AES-KDF',
      rounds: db.header.keyEncryptionRounds ?? null,
      memoryMiB: null,
      iterations: null,
      parallelism: null,
    }
  }
  const params = db.header.kdfParameters
  if (!params) return { algorithm: 'unknown' }
  const uuid = params.get('$UUID')
  const id = uuid && typeof uuid.byteLength === 'number' ? ByteUtils.bytesToBase64(uuid) : ''
  const memory = numberValue(params.get('M'))
  return {
    algorithm: id === KDF_IDS.Argon2id ? 'Argon2id' : id === KDF_IDS.Argon2d ? 'Argon2d' : id === KDF_IDS.Aes ? 'AES-KDF' : 'unknown',
    rounds: numberValue(params.get('R')) ?? null,
    memoryMiB: typeof memory === 'number' ? Math.round((memory / 1024 / 1024) * 100) / 100 : null,
    iterations: numberValue(params.get('I')) ?? null,
    parallelism: numberValue(params.get('P')) ?? null,
    version: numberValue(params.get('V')) ?? null,
  }
}

export function cipherInfo(db) {
  const id = db.header.dataCipherUuid?.id || ''
  return id === CIPHER_IDS.ChaCha20 ? 'ChaCha20' : id === CIPHER_IDS.Aes ? 'AES-256-CBC' : id || 'unknown'
}

export function serializeDatabaseInfo(db) {
  const root = db.getDefaultGroup()
  const recycle = recycleBinGroup(db)
  const allGroups = [...root.allGroups()]
  const liveEntries = entriesExcludingRecycle(db)
  return {
    name: db.meta.name || '',
    description: db.meta.desc || '',
    format: `KDBX ${db.versionMajor}.${db.versionMinor}`,
    version: { major: db.versionMajor, minor: db.versionMinor },
    generator: db.meta.generator || '',
    kdf: kdfInfo(db),
    cipher: cipherInfo(db),
    compression: db.header.compression === Consts.CompressionAlgorithm.GZip ? 'GZip' : 'None',
    recycleBinEnabled: Boolean(db.meta.recycleBinEnabled),
    recycleBinId: recycle ? recycle.uuid.id : null,
    entryCount: liveEntries.length,
    recycleBinEntryCount: recycle ? [...recycle.allEntries()].length : 0,
    groupCount: allGroups.length,
    customIconCount: db.meta.customIcons.size,
    historyMaxItems: db.meta.historyMaxItems ?? null,
    historyMaxSize: db.meta.historyMaxSize ?? null,
    defaultUser: db.meta.defaultUser || '',
  }
}

export {
  kdbxweb,
  ProtectedValue,
  KdbxUuid,
  KDF_IDS,
}
