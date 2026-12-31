import z from '@deepseek-ai/schemastery'
import { createApiHandler } from './api.js'
import { createKdbxTool, createVaultTool } from './tools.js'
import { VaultStore } from './vault-store.js'

export const name = 'dsh-kdbx'

export const Config = z.object({
  autoLockMinutes: z.number().default(15).description(
    'Lock idle vaults after this many minutes; 0 disables automatic locking. Dirty vaults are saved before locking when possible.',
  ),
  agentTools: z.boolean().default(true).description(
    'Register the kdbx and kdbx_vault tools for agents.',
  ),
  allowAgentReveal: z.boolean().default(true).description(
    'Allow agent tools to return protected values and attachment contents when reveal is requested.',
  ),
  allowAgentMutations: z.boolean().default(true).description(
    'Allow agent tools to create, edit and delete vault contents.',
  ),
  allowPasswordInTools: z.boolean().default(false).description(
    'Allow master passwords as direct tool arguments. Keeping this off avoids writing passwords into session logs.',
  ),
  allowedRoots: z.array(z.string()).default([]).description(
    'Optional allow-list of directories for KDBX and key files. Empty means any path the user chooses is allowed.',
  ),
  workspacesRoot: z.string().default('~/Workspaces').description(
    'Local directory scanned by the panel for KDBX files; local files are read in place. Uploaded files and new vaults are stored in the plugin vault directory.',
  ),
  maxAttachmentBytes: z.number().default(26214400).description(
    'Maximum attachment size in bytes accepted by this plugin (default 25 MiB).',
  ),
  maxFileBytes: z.number().default(268435456).description(
    'Maximum KDBX file size in bytes the plugin will read (default 256 MiB).',
  ),
  maxUploadBytes: z.number().default(67108864).description(
    'Maximum KDBX file size in bytes accepted when a browser uploads a local file (default 64 MiB). Browser uploads are base64-encoded in the request body.',
  ),
  maxOpenVaults: z.number().default(8).description(
    'Maximum number of vaults kept unlocked in Host memory at the same time.',
  ),
  maxKdfMemoryMiB: z.number().default(1024).description(
    'Maximum Argon2 memory cost accepted from KDBX files, in MiB. Raise this to open unusually memory-hard vaults.',
  ),
  maxKdfIterations: z.number().default(1000).description(
    'Maximum Argon2 pass count accepted from KDBX files (default 1000). Raise this for unusually strong vaults.',
  ),
  maxAesKdfRounds: z.number().default(100000000).description(
    'Maximum AES-KDF round count accepted from KDBX files (KDBX 3 or KDBX 4 with AES-KDF).',
  ),
})

export const inject = []

export function apply(ctx, config) {
  const store = new VaultStore({ ctx, config })

  ctx.effect(() => () => store.dispose(), 'dsh-kdbx: vault lifecycle')
  ctx.effect(
    () => () => {
      clearInterval(store.autoLockTimer)
    },
    'dsh-kdbx: auto-lock timer',
  )

  ctx.inject(['connection'], (scope) => {
    scope.effect(
      () => scope.connection.fetch.register({
        path: '/api/dsh.kdbx',
        methods: ['GET', 'POST'],
        requestBody: 'buffered',
        fetch: createApiHandler(store),
      }),
      'dsh-kdbx: api route',
    )
  })

  ctx.inject(['tools'], (scope) => {
    if (!store.config.agentTools) return
    scope.effect(
      () => scope.tools.register(createVaultTool(store)),
      'dsh-kdbx: kdbx_vault tool',
    )
    scope.effect(
      () => scope.tools.register(createKdbxTool(store)),
      'dsh-kdbx: kdbx tool',
    )
  })
}
