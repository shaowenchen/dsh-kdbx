import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { ZH, EN } from '../src/i18n.js'

const pkg = JSON.parse(readFileSync('package.json', 'utf8'))

test('package manifest declares a DSH bundle, client half and display resources', () => {
  assert.equal(pkg.name, 'dsh-kdbx')
  assert.equal(pkg.type, 'module')
  assert.equal(pkg.main, './lib/index.js')
  assert.equal(pkg.exports['.'], './lib/index.js')
  assert.equal(pkg.exports['./client'], './lib/client.js')
  assert.equal(pkg.exports['./icon'], './icon.svg')
  assert.equal(pkg.engines.dsh, '>=0.3.0-rc.1 <0.5.0')
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
  assert.equal(pkg.dsh.client.platform, 'web')
  assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-renderer'))
  assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-locale'))
  assert.ok(pkg.files.includes('lib/'))
  assert.ok(pkg.files.includes('locale/'))
  assert.ok(pkg.files.includes('assets/eff_large_wordlist.txt'))
  assert.equal(pkg.dependencies, undefined)
})

test('bundle files exist and the client bundle contains no Harness primitive import', () => {
  for (const file of ['lib/index.js', 'lib/client.js', 'lib/vendor/kdbxweb.mjs', 'cordis.patch.yml', 'icon.svg']) {
    assert.equal(existsSync(file), true, `${file} should exist`)
  }
  const client = readFileSync('lib/client.js', 'utf8')
  assert.match(client, /id: 'dsh-kdbx'/)
  assert.doesNotMatch(client, /dsh-client-ui-primitives/)
  assert.match(client, /showOpenFilePicker/)
  assert.match(client, /createWritable/)
  assert.ok(client.length > 20_000)
  assert.ok(statSync('icon.svg').size < 256 * 1024)
})

test('locale resources provide meta title and description in both languages', () => {
  for (const file of ['locale/en.json', 'locale/zh.json']) {
    const locale = JSON.parse(readFileSync(file, 'utf8'))
    assert.ok(locale.meta.title.length > 0)
    assert.ok(locale.meta.description.length > 40)
    assert.equal(locale.meta.detail, undefined)
  }
  assert.equal(Object.keys(ZH).length, Object.keys(EN).length)
  assert.equal(EN['panel.title'], 'KDBX')
  assert.equal(JSON.parse(readFileSync('locale/en.json', 'utf8')).meta.title, 'KDBX')
})

test('UI translation keys are complete and match across languages', () => {
  const files = ['src/client.jsx', 'src/editors.jsx', 'src/api.js', 'src/ui.jsx']
  const used = new Set()
  for (const file of files) {
    const text = readFileSync(file, 'utf8')
    for (const match of text.matchAll(/\b(?:tt|bound|t)\(\s*['"]([^'"]+)['"]/g)) used.add(match[1])
  }
  for (const key of used) {
    assert.ok(key in ZH, `missing zh key ${key}`)
    assert.ok(key in EN, `missing en key ${key}`)
  }
  for (const key of Object.keys(ZH)) assert.ok(key in EN, `missing en key ${key}`)
})

test('word list and vendor notice are packaged', () => {
  const words = readFileSync('assets/eff_large_wordlist.txt', 'utf8').trim().split(/\r?\n/)
  assert.equal(words.length, 7776)
  assert.equal(new Set(words).size, 7776)
  const notices = readFileSync('THIRD-PARTY-NOTICES.md', 'utf8')
  assert.match(notices, /kdbxweb/)
  assert.match(notices, /xmldom/)
  assert.match(notices, /Creative Commons Attribution 3\.0/)
})

test('plugin Config exposes documented defaults', async () => {
  const { Config } = await import('../lib/index.js')
  const defaults = Config({})
  assert.equal(defaults.autoLockMinutes, 15)
  assert.equal(defaults.agentTools, true)
  assert.equal(defaults.allowAgentReveal, true)
  assert.equal(defaults.allowAgentMutations, true)
  assert.equal(defaults.allowPasswordInTools, false)
  assert.deepEqual(defaults.allowedRoots, [])
  assert.equal(defaults.workspacesRoot, '~/Workspaces')
  assert.equal(defaults.maxAttachmentBytes, 26214400)
  assert.equal(defaults.maxFileBytes, 268435456)
  assert.equal(defaults.maxUploadBytes, 67108864)
  assert.equal(defaults.maxOpenVaults, 8)
  assert.equal(defaults.maxKdfMemoryMiB, 1024)
  assert.equal(defaults.maxKdfIterations, 1000)
  assert.equal(defaults.maxAesKdfRounds, 100000000)
})
