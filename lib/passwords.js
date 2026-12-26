import { readFileSync } from 'node:fs'
import { randomInt } from 'node:crypto'
import { VaultError } from './errors.js'

const WORDLIST_URL = new URL('../assets/eff_large_wordlist.txt', import.meta.url)
let cachedWords

function words() {
  if (!cachedWords) {
    try {
      cachedWords = readFileSync(WORDLIST_URL, 'utf8')
        .split(/\r?\n/)
        .map((word) => word.trim())
        .filter(Boolean)
    } catch (error) {
      throw new VaultError('operation-failed', `The built-in passphrase word list is unavailable: ${error instanceof Error ? error.message : String(error)}`)
    }
  }
  return cachedWords
}

const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz'
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const DIGITS = '0123456789'
const SYMBOLS = '!@#$%^&*()-_=+[]{};:,.?/~'
const AMBIGUOUS = new Set('Il1O0o|`\'"')

function stripAmbiguous(chars) {
  return [...chars].filter((char) => !AMBIGUOUS.has(char)).join('')
}

function randomIndex(max) {
  return randomInt(max)
}

function shuffle(chars) {
  for (let i = chars.length - 1; i > 0; i -= 1) {
    const j = randomIndex(i + 1)
    ;[chars[i], chars[j]] = [chars[j], chars[i]]
  }
  return chars
}

function integerOption(value, fallback, min, max) {
  const number = Number(value)
  if (!Number.isFinite(number)) return fallback
  return Math.max(min, Math.min(max, Math.floor(number)))
}

export function generatePassword(options = {}) {
  const mode = options.mode === 'passphrase' ? 'passphrase' : 'password'
  if (mode === 'passphrase') {
    const wordCount = integerOption(options.words, 5, 2, 20)
    const separator = typeof options.separator === 'string' ? options.separator.slice(0, 8) : '-'
    const list = words()
    const picked = []
    for (let i = 0; i < wordCount; i += 1) {
      let word = list[randomIndex(list.length)]
      if (options.capitalize) word = word.charAt(0).toUpperCase() + word.slice(1)
      picked.push(word)
    }
    if (options.includeNumber) picked[randomIndex(picked.length)] += String(randomIndex(10))
    const value = picked.join(separator)
    const entropyBits = Math.round((wordCount * Math.log2(list.length) + (options.includeNumber ? Math.log2(10) : 0)) * 10) / 10
    return { mode, value, length: value.length, words: wordCount, entropyBits }
  }

  let lower = options.lowercase === false ? '' : LOWERCASE
  let upper = options.uppercase === false ? '' : UPPERCASE
  let digits = options.digits === false ? '' : DIGITS
  let symbols = options.symbols === false ? '' : SYMBOLS
  if (options.excludeAmbiguous) {
    lower = stripAmbiguous(lower)
    upper = stripAmbiguous(upper)
    digits = stripAmbiguous(digits)
    symbols = stripAmbiguous(symbols)
  }
  const classes = [lower, upper, digits, symbols].filter(Boolean)
  if (classes.length === 0) throw new VaultError('invalid-argument', 'Select at least one character class for the password')
  const alphabet = classes.join('')
  const length = Math.max(integerOption(options.length, 20, 4, 256), classes.length)
  const chars = classes.map((charset) => charset[randomIndex(charset.length)])
  while (chars.length < length) chars.push(alphabet[randomIndex(alphabet.length)])
  shuffle(chars)
  const value = chars.join('')
  const entropyBits = Math.round(length * Math.log2(alphabet.length) * 10) / 10
  return { mode, value, length, entropyBits }
}

export function wordlistSize() {
  return words().length
}
