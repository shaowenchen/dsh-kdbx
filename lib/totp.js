import { createHmac } from 'node:crypto'

const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'

export class TotpError extends Error {
  constructor(code, message) {
    super(message)
    this.name = 'TotpError'
    this.code = code
  }
}

function fieldText(fields, name) {
  const value = fields.get(name)
  if (value === undefined || value === null) return undefined
  if (typeof value.getText === 'function') return value.getText()
  return String(value)
}

/** Decode RFC 4648 base32, accepting lowercase, spaces, dashes and padding. */
export function decodeBase32(input) {
  const cleaned = String(input ?? '')
    .toUpperCase()
    .replace(/[\s-]/g, '')
    .replace(/=+$/g, '')
  if (cleaned.length === 0) return Buffer.alloc(0)
  const out = []
  let bits = 0
  let value = 0
  for (const char of cleaned) {
    const index = BASE32_ALPHABET.indexOf(char)
    if (index < 0) throw new TotpError('invalid-totp', `Invalid base32 character "${char}" in TOTP secret`)
    value = (value << 5) | index
    bits += 5
    if (bits >= 8) {
      bits -= 8
      out.push((value >>> bits) & 0xff)
    }
  }
  return Buffer.from(out)
}

export function normalizeAlgorithm(value) {
  const compact = String(value ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '')
  if (compact.includes('512')) return 'SHA512'
  if (compact.includes('256')) return 'SHA256'
  return 'SHA1'
}

function normalizeTotp(cfg) {
  let digits = Number.isInteger(cfg.digits) ? cfg.digits : 6
  if (digits < 6 || digits > 10) digits = 6
  let period = Number.isFinite(cfg.period) ? Math.floor(cfg.period) : 30
  if (period < 1 || period > 3600) period = 30
  const normalized = {
    secret: cfg.secret,
    period,
    digits,
    algorithm: normalizeAlgorithm(cfg.algorithm),
    issuer: cfg.issuer || '',
    account: cfg.account || '',
    source: cfg.source || 'fields',
  }
  const bytes = secretBytes(normalized.secret)
  if (bytes.length === 0) throw new TotpError('invalid-totp', 'The TOTP secret is empty')
  return normalized
}

function parseOtpAuth(uri, fields) {
  let url
  try {
    url = new URL(uri)
  } catch {
    return null
  }
  if (url.protocol !== 'otpauth:') return null
  const type = String(url.hostname || '').toLowerCase()
  if (type !== 'totp') {
    throw new TotpError('unsupported-totp', 'Only time-based one-time passwords (TOTP) are supported; this entry uses HOTP or another scheme')
  }
  const secret = url.searchParams.get('secret')
  if (!secret) throw new TotpError('invalid-totp', 'The otpauth URI has no secret')
  let label = ''
  try {
    label = decodeURIComponent(url.pathname.replace(/^\/+/, ''))
  } catch {
    label = url.pathname.replace(/^\/+/, '')
  }
  const issuerParam = url.searchParams.get('issuer') || ''
  let issuer = issuerParam
  let account = label
  const colon = label.indexOf(':')
  if (colon > 0) {
    if (!issuer) issuer = label.slice(0, colon).trim()
    account = label.slice(colon + 1).trim()
  }
  return normalizeTotp({
    secret: { kind: 'base32', value: secret },
    period: Number(url.searchParams.get('period') || 30),
    digits: Number(url.searchParams.get('digits') || 6),
    algorithm: url.searchParams.get('algorithm') || 'SHA1',
    issuer,
    account,
    source: 'otpauth',
  })
}

function parseSettings(value) {
  const result = {}
  if (!value) return result
  const text = String(value).trim()
  if (text.includes('=')) {
    for (const part of text.split(/[&;,]/)) {
      const [key, raw] = part.split('=')
      if (!key || raw === undefined) continue
      const name = key.trim().toLowerCase()
      if (name === 'period') result.period = Number(raw)
      if (name === 'digits') result.digits = Number(raw)
      if (name === 'algorithm') result.algorithm = raw
    }
    if (Object.keys(result).length > 0) return result
  }
  // KeeOtp / KeePassDX use "period;digits" or "period;digits;algorithm".
  const parts = text.split(/[;,]/).map((part) => part.trim()).filter(Boolean)
  if (parts.length > 0 && Number.isFinite(Number(parts[0]))) result.period = Number(parts[0])
  if (parts.length > 1 && Number.isFinite(Number(parts[1]))) result.digits = Number(parts[1])
  if (parts.length > 2 && parts[2]) result.algorithm = parts[2]
  return result
}

/** Read the TOTP configuration stored in a KeePass entry's fields. */
export function readTotpConfig(fields) {
  const otp = fieldText(fields, 'otp') ?? fieldText(fields, 'OTP')
  if (otp && /^otpauth:/i.test(otp.trim())) {
    const parsed = parseOtpAuth(otp.trim(), fields)
    if (parsed) return parsed
  }

  const settings = parseSettings(fieldText(fields, 'TOTP Settings'))
  const seed =
    fieldText(fields, 'TimeOtp-Secret-Base32') ??
    fieldText(fields, 'TOTP Seed') ??
    (otp && otp.trim() ? otp.trim() : undefined)
  const base64 = fieldText(fields, 'TimeOtp-Secret-Base64')
  const hex = fieldText(fields, 'TimeOtp-Secret-Hex')
  if (!seed && !base64 && !hex) return null

  let secret = { kind: 'base32', value: seed ?? '' }
  if (!seed && base64) secret = { kind: 'base64', value: base64 }
  if (!seed && !base64 && hex) secret = { kind: 'hex', value: hex }

  const timePeriod = fieldText(fields, 'TimeOtp-Period')
  const timeLength = fieldText(fields, 'TimeOtp-Length')
  const timeAlgorithm = fieldText(fields, 'TimeOtp-Algorithm')
  const period = Number(timePeriod || settings.period || 30)
  const digits = Number(timeLength || settings.digits || 6)
  const algorithm = timeAlgorithm || settings.algorithm || 'SHA1'
  const issuer = fieldText(fields, 'TOTP Issuer') || ''
  const account = fieldText(fields, 'TOTP Account') || ''
  return normalizeTotp({
    secret,
    period,
    digits,
    algorithm,
    issuer,
    account,
    source: otp ? 'otp' : 'fields',
  })
}

function secretBytes(secret) {
  if (!secret) throw new TotpError('invalid-totp', 'The TOTP secret is missing')
  if (secret.kind === 'base64') {
    const cleaned = String(secret.value).replace(/\s+/g, '')
    if (!/^[A-Za-z0-9+/=_-]+$/.test(cleaned)) throw new TotpError('invalid-totp', 'Invalid base64 TOTP secret')
    const normalized = cleaned.replace(/-/g, '+').replace(/_/g, '/')
    return Buffer.from(normalized, 'base64')
  }
  if (secret.kind === 'hex') {
    const cleaned = String(secret.value).replace(/\s+/g, '')
    if (!/^[0-9a-fA-F]+$/.test(cleaned) || cleaned.length % 2 !== 0) {
      throw new TotpError('invalid-totp', 'Invalid hex TOTP secret')
    }
    return Buffer.from(cleaned, 'hex')
  }
  return decodeBase32(secret.value)
}

/** Generate the current TOTP code and its useful metadata. */
export function generateTotp(config, now = Date.now()) {
  if (!config) throw new TotpError('no-totp', 'This entry has no TOTP configuration')
  const bytes = secretBytes(config.secret)
  if (bytes.length === 0) throw new TotpError('invalid-totp', 'The TOTP secret is empty')
  const seconds = Math.floor(now / 1000)
  const counter = Math.floor(seconds / config.period)
  const counterBytes = Buffer.alloc(8)
  counterBytes.writeBigUInt64BE(BigInt(counter))
  const algorithm = config.algorithm.toLowerCase()
  const digest = createHmac(algorithm, bytes).update(counterBytes).digest()
  const offset = digest[digest.length - 1] & 0x0f
  const binary =
    ((digest[offset] & 0x7f) << 24) |
    ((digest[offset + 1] & 0xff) << 16) |
    ((digest[offset + 2] & 0xff) << 8) |
    (digest[offset + 3] & 0xff)
  const modulo = 10 ** config.digits
  const code = String(binary % modulo).padStart(config.digits, '0')
  const remaining = config.period - (seconds % config.period)
  return {
    code,
    remaining,
    period: config.period,
    digits: config.digits,
    algorithm: config.algorithm,
    issuer: config.issuer,
    account: config.account,
    nextChangeAt: (counter + 1) * config.period * 1000,
    source: config.source,
  }
}

export const TOTP_FIELD_NAMES = [
  'otp',
  'OTP',
  'TOTP Seed',
  'TOTP Settings',
  'TimeOtp-Secret-Base32',
  'TimeOtp-Secret-Base64',
  'TimeOtp-Secret-Hex',
]

export function hasTotpFields(fields) {
  return TOTP_FIELD_NAMES.some((name) => fields.has(name))
}
