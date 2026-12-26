import { writeFileSync } from 'node:fs'
import { build } from 'esbuild'

const result = await build({
  entryPoints: ['src/client.jsx'],
  bundle: true,
  format: 'cjs',
  platform: 'browser',
  target: ['es2022'],
  external: ['react'],
  write: false,
  minify: true,
  legalComments: 'none',
  jsxFactory: 'React.createElement',
  jsxFragment: 'React.Fragment',
})

const code = result.outputFiles[0].text
const wrapped = `window.__ModuleLoader__.load({
  id: 'dsh-kdbx',
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
${code}
    return module.exports;
  }
});
`

writeFileSync('lib/client.js', wrapped)
console.log(`built lib/client.js (${wrapped.length} bytes)`)
