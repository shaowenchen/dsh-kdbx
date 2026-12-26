import { build } from 'esbuild'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const result = await build({
  entryPoints: ['node_modules/kdbxweb/lib/index.ts'],
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: ['node20'],
  write: false,
  minify: true,
  legalComments: 'none',
  plugins: [{
    name: 'force-patched-xmldom',
    setup(buildApi) {
      buildApi.onResolve({ filter: /^@xmldom\/xmldom$/ }, () => ({
        path: resolve('node_modules/@xmldom/xmldom/lib/index.js'),
      }))
      buildApi.onLoad({ filter: /utils[\\/]xml-utils\.ts$/ }, (args) => {
        let source = readFileSync(args.path, 'utf8')
        source = source.replace(
          /const parserArg = \{[\s\S]*?\n    \};/,
          `const parserArg = {\n        onError: (level: string, message: string) => {\n            if (level === 'warning' || level === 'error' || level === 'fatalError') {\n                throw new Error(message);\n            }\n        }\n    };`,
        )
        return { contents: source, loader: 'ts' }
      })
    },
  }],
  banner: {
    js: '/*! kdbxweb 2.1.1 (MIT) — https://github.com/keeweb/kdbxweb — bundled with @xmldom/xmldom 0.9.12 and fflate for dsh-kdbx. */',
  },
})
let code = result.outputFiles[0].text
// kdbxweb's bundled source may rely on `globalThis.crypto`, available in Node 20+.
writeFileSync('lib/vendor/kdbxweb.mjs', code)
console.log(`built lib/vendor/kdbxweb.mjs (${code.length} bytes)`)
