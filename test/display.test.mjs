import test from 'node:test'
import assert from 'node:assert/strict'
import { entryDisplaySubtitle, entryDisplayTitle } from '../src/api.js'

const tt = (key) => (key === 'entry.untitled' ? 'Untitled' : key)

test('entry display titles fall back from title to username and URL only', () => {
  assert.equal(
    entryDisplayTitle(tt, { title: 'GitHub', username: 'alice', url: 'https://github.com' }),
    'GitHub',
  )
  assert.equal(
    entryDisplayTitle(tt, { title: '', username: 'alice@example.com', url: 'https://example.com' }),
    'alice@example.com',
  )
  assert.equal(
    entryDisplayTitle(tt, { title: '   ', username: null, url: 'https://only-url.example/' }),
    'https://only-url.example/',
  )
  assert.equal(
    entryDisplayTitle(tt, { title: '', username: null, url: null, password: 'secret' }),
    'Untitled',
  )
})

test('entry subtitles avoid repeating the fallback title and never use protected values', () => {
  assert.equal(
    entryDisplaySubtitle({ username: 'alice@example.com', url: 'https://example.com' }, 'alice@example.com'),
    'https://example.com',
  )
  assert.equal(
    entryDisplaySubtitle({ username: 'alice', url: 'https://example.com' }, 'GitHub'),
    'alice',
  )
  assert.equal(entryDisplaySubtitle({ username: null, url: null }, 'Untitled'), '—')
})
