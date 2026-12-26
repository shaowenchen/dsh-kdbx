import test from 'node:test'
import assert from 'node:assert/strict'
import {
  decodeBase32,
  generateTotp,
  hasTotpFields,
  normalizeAlgorithm,
  readTotpConfig,
} from '../lib/totp.js'

const SHA1_SECRET = '12345678901234567890'
const SHA256_SECRET = '12345678901234567890123456789012'
const SHA512_SECRET = '1234567890123456789012345678901234567890123456789012345678901234'

const RFC_VECTORS = [
  [59, '94287082', '46119246', '90693936'],
  [1111111109, '07081804', '68084774', '25091201'],
  [1111111111, '14050471', '67062674', '99943326'],
  [1234567890, '89005924', '91819424', '93441116'],
  [2000000000, '69279037', '90698825', '38618901'],
  [20000000000, '65353130', '77737706', '47863826'],
]

function base64Config(secret, algorithm) {
  return {
    secret: { kind: 'base64', value: Buffer.from(secret).toString('base64') },
    period: 30,
    digits: 8,
    algorithm,
    issuer: '',
    account: '',
    source: 'test',
  }
}

test('decodeBase32 accepts lowercase, spaces, dashes and padding', () => {
  const decoded = decodeBase32('gezd gnbv-gy3t qojq gezd gnbv gy3t qojq==')
  assert.equal(decoded.toString(), SHA1_SECRET)
})

test('TOTP matches RFC 6238 SHA1 vectors', () => {
  const config = base64Config(SHA1_SECRET, 'SHA1')
  for (const [time, sha1] of RFC_VECTORS) {
    assert.equal(generateTotp(config, time * 1000).code, sha1)
  }
})

test('TOTP matches RFC 6238 SHA256 and SHA512 vectors', () => {
  const sha256 = base64Config(SHA256_SECRET, 'SHA256')
  const sha512 = base64Config(SHA512_SECRET, 'SHA512')
  for (const [time, _sha1, expected256, expected512] of RFC_VECTORS) {
    assert.equal(generateTotp(sha256, time * 1000).code, expected256)
    assert.equal(generateTotp(sha512, time * 1000).code, expected512)
  }
})

test('TOTP reports remaining seconds and period metadata', () => {
  const result = generateTotp(base64Config(SHA1_SECRET, 'SHA1'), 59_000)
  assert.equal(result.remaining, 1)
  assert.equal(result.period, 30)
  assert.equal(result.digits, 8)
  assert.equal(result.nextChangeAt, 60_000)
})

test('readTotpConfig understands otpauth URIs', () => {
  const fields = new Map([
    ['otp', 'otpauth://totp/Example:alice?secret=GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ&issuer=Example&period=30&digits=8&algorithm=SHA1'],
  ])
  const config = readTotpConfig(fields)
  assert.equal(config.source, 'otpauth')
  assert.equal(config.issuer, 'Example')
  assert.equal(config.account, 'alice')
  assert.equal(config.digits, 8)
  assert.equal(generateTotp(config, 59_000).code, '94287082')
  assert.equal(hasTotpFields(fields), true)
})

test('readTotpConfig understands KeeOtp TOTP Seed/TOTP Settings fields', () => {
  const fields = new Map([
    ['TOTP Seed', { getText: () => 'GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ' }],
    ['TOTP Settings', '30;8'],
  ])
  const config = readTotpConfig(fields)
  assert.equal(config.source, 'fields')
  assert.equal(config.period, 30)
  assert.equal(config.digits, 8)
  assert.equal(generateTotp(config, 59_000).code, '94287082')
})

test('readTotpConfig understands native KeePass TimeOtp fields', () => {
  const fields = new Map([
    ['TimeOtp-Secret-Base32', 'GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ'],
    ['TimeOtp-Period', '30'],
    ['TimeOtp-Length', '8'],
    ['TimeOtp-Algorithm', 'HMAC-SHA-1'],
  ])
  const config = readTotpConfig(fields)
  assert.equal(config.algorithm, 'SHA1')
  assert.equal(config.digits, 8)
  assert.equal(generateTotp(config, 59_000).code, '94287082')
})

test('readTotpConfig supports hex and base64 secrets', () => {
  const hexFields = new Map([
    ['TimeOtp-Secret-Hex', Buffer.from(SHA1_SECRET).toString('hex')],
    ['TimeOtp-Length', '8'],
  ])
  assert.equal(generateTotp(readTotpConfig(hexFields), 59_000).code, '94287082')

  const base64Fields = new Map([
    ['TimeOtp-Secret-Base64', Buffer.from(SHA1_SECRET).toString('base64')],
    ['TimeOtp-Length', '8'],
  ])
  assert.equal(generateTotp(readTotpConfig(base64Fields), 59_000).code, '94287082')
})

test('readTotpConfig returns null when no TOTP field exists', () => {
  assert.equal(readTotpConfig(new Map([['Title', 'Nothing']])), null)
  assert.equal(hasTotpFields(new Map([['Title', 'Nothing']])), false)
  assert.throws(() => generateTotp(null), (error) => error.code === 'no-totp')
})

test('HOTP and malformed TOTP data are rejected', () => {
  const hotp = new Map([['otp', 'otpauth://hotp/Example:alice?secret=GEZDGNBVGY3TQOJQ&counter=1']])
  assert.throws(() => readTotpConfig(hotp), (error) => error.code === 'unsupported-totp')
  assert.throws(
    () => decodeBase32('not-base32-!'),
    (error) => error.code === 'invalid-totp',
  )
  assert.throws(
    () => readTotpConfig(new Map([['TOTP Seed', 'GEZDGNBVGY3TQOJQ!!!']])),
    (error) => error.code === 'invalid-totp',
  )
  assert.equal(normalizeAlgorithm('HMAC-SHA-512'), 'SHA512')
  assert.equal(normalizeAlgorithm('sha256'), 'SHA256')
  assert.equal(normalizeAlgorithm('unknown'), 'SHA1')
})
