import test from 'node:test'
import assert from 'node:assert/strict'
import { generatePassword, wordlistSize } from '../lib/passwords.js'

test('built-in EFF word list has 7776 entries', () => {
  assert.equal(wordlistSize(), 7776)
})

test('random passwords honour length and character classes', () => {
  for (let run = 0; run < 25; run += 1) {
    const result = generatePassword({ length: 32 })
    assert.equal(result.mode, 'password')
    assert.equal(result.value.length, 32)
    assert.match(result.value, /[a-z]/)
    assert.match(result.value, /[A-Z]/)
    assert.match(result.value, /[0-9]/)
    assert.match(result.value, /[^A-Za-z0-9]/)
    assert.ok(result.entropyBits > 0)
  }
})

test('password character classes can be disabled and ambiguous characters excluded', () => {
  const result = generatePassword({
    length: 60,
    lowercase: true,
    uppercase: false,
    digits: false,
    symbols: false,
    excludeAmbiguous: true,
  })
  assert.match(result.value, /^[a-z]+$/)
  assert.doesNotMatch(result.value, /[Il1O0o]/)
  for (let run = 0; run < 20; run += 1) {
    const noAmbiguous = generatePassword({ length: 128, excludeAmbiguous: true }).value
    assert.doesNotMatch(noAmbiguous, /[Il1O0o|`'" ]/)
  }
})

test('password generation requires at least one character class', () => {
  assert.throws(
    () => generatePassword({ lowercase: false, uppercase: false, digits: false, symbols: false }),
    (error) => error.code === 'invalid-argument',
  )
})

test('password length is clamped and minimum covers all selected classes', () => {
  assert.equal(generatePassword({ length: 1 }).value.length, 4)
  assert.equal(generatePassword({ length: 1000 }).value.length, 256)
})

test('passphrases use the word list, separator, capitalization and numbers', () => {
  const result = generatePassword({
    mode: 'passphrase',
    words: 6,
    separator: '.',
    capitalize: true,
    includeNumber: true,
  })
  const parts = result.value.split('.')
  assert.equal(parts.length, 6)
  assert.ok(parts.every((word) => /^[A-Z][a-z-]+[0-9]?$/.test(word)))
  assert.ok(parts.filter((word) => /[0-9]$/.test(word)).length >= 1)
  assert.equal(result.words, 6)
  assert.ok(result.entropyBits > 60)
})
