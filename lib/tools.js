import { VaultError, asVaultError } from './errors.js'

function toolError(error) {
  const safe = asVaultError(error)
  return new Error(`[${safe.code}] ${safe.message}`)
}

function envPassword(envName, label = 'passwordEnv') {
  const name = String(envName || '').trim()
  if (!name) throw new VaultError('invalid-argument', `${label} must be a non-empty environment variable name`)
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) {
    throw new VaultError('invalid-argument', `${label} must be a valid environment variable name`)
  }
  const value = process.env[name]
  if (value === undefined || value === '') {
    throw new VaultError('invalid-argument', `Environment variable ${name} is not set`)
  }
  return value
}

function resolvePassword(store, args, { passwordKey = 'password', envKey = 'passwordEnv' } = {}) {
  if (args[envKey] !== undefined && args[envKey] !== null && String(args[envKey]).trim() !== '') {
    return envPassword(args[envKey], envKey)
  }
  if (args[passwordKey] !== undefined && args[passwordKey] !== null) {
    if (!store.config.allowPasswordInTools) {
      throw new VaultError(
        'raw-password-disabled',
        'Passing a master password to a tool is disabled. Unlock the vault in the KDBX panel, set passwordEnv, or use a remembered credential.',
      )
    }
    return String(args[passwordKey])
  }
  return undefined
}

function ensureMutation(store) {
  if (!store.config.allowAgentMutations) {
    throw new VaultError('mutations-disabled', 'Agent mutations are disabled in the dsh-kdbx plugin configuration')
  }
}

function ensureReveal(store, reveal) {
  if (reveal && !store.config.allowAgentReveal) {
    throw new VaultError('reveal-disabled', 'Revealing protected values to agent tools is disabled in the dsh-kdbx plugin configuration')
  }
}

function jsonRender(_args, value) {
  return [{ type: 'text', text: JSON.stringify(value, null, 2) }]
}

function fieldsWithProtection(fields, protectedFields) {
  if (!fields || Array.isArray(fields) || typeof fields !== 'object') return fields
  if (!Array.isArray(protectedFields) || protectedFields.length === 0) return fields
  const protectedNames = new Set(protectedFields.map((name) => String(name)))
  return Object.entries(fields).map(([name, value]) => ({
    name,
    value,
    ...(protectedNames.has(name) ? { protected: true } : {}),
  }))
}

const VERSION_ACTION = 'status | unlock | create | lock | save | reload | info | change_credentials | set_version | set_kdf | cleanup | merge | generate_keyfile | forget_credential'

export function createVaultTool(store) {
  return {
    name: 'kdbx_vault',
    description:
      'Manage local KeePass KDBX databases for this user. The vaults stay unlocked in Host memory only; '
      + 'master passwords are never returned. Prefer asking the user to unlock a vault in the KDBX panel, or use '
      + 'passwordEnv naming an environment variable that holds the master password. A credential remembered from '
      + 'the KDBX panel is used automatically when no password is provided. Actions: '
      + `${VERSION_ACTION}. change_credentials, set_version, set_kdf, cleanup and merge write the file immediately.`,
    parameters: {
      type: 'object',
      properties: {
        action: {
          type: 'string',
          enum: [
            'status', 'unlock', 'create', 'lock', 'save', 'reload', 'info', 'change_credentials',
            'set_version', 'set_kdf', 'cleanup', 'merge', 'generate_keyfile', 'forget_credential',
          ],
          description: 'Operation to perform.',
        },
        vault: {
          type: 'string',
          description: 'Unlocked vault id or path. Optional when exactly one vault is open.',
        },
        path: {
          type: 'string',
          description: 'KDBX file path for unlock/create; key file path for generate_keyfile; other vault path for merge; path for forget_credential.',
        },
        name: { type: 'string', description: 'Database name for create.' },
        password: {
          type: 'string',
          description: 'Master password. Only accepted when allowPasswordInTools is enabled; prefer passwordEnv or the KDBX panel.',
        },
        passwordEnv: {
          type: 'string',
          description: 'Environment variable holding the master password; preferred over password.',
        },
        keyFile: {
          type: 'string',
          description: 'Key file path for unlock/create; for change_credentials this is the new key file (or merge key file).',
        },
        generateKeyFile: {
          type: 'boolean',
          description: 'For create/change_credentials: generate a random key file at keyFile.',
        },
        overwrite: { type: 'boolean', description: 'For create/generate_keyfile: replace an existing file.' },
        overwriteKeyFile: { type: 'boolean', description: 'Allow replacing an existing key file when generating one.' },
        remember: {
          type: 'boolean',
          description: 'For unlock/create: store the credentials in the DSH credential store for password-free later unlocks.',
        },
        newPassword: {
          type: 'string',
          description: 'New master password for change_credentials; requires allowPasswordInTools.',
        },
        newPasswordEnv: {
          type: 'string',
          description: 'Environment variable holding the new master password for change_credentials.',
        },
        removeKeyFile: { type: 'boolean', description: 'For change_credentials: stop using the key file.' },
        version: { type: 'number', enum: [3, 4], description: 'Target KDBX major version for set_version.' },
        kdf: {
          type: 'string',
          enum: ['argon2id', 'argon2d', 'aes'],
          description: 'Key derivation function for set_kdf (Argon2 requires KDBX 4).',
        },
        force: {
          type: 'boolean',
          description: 'For lock: discard unsaved changes instead of saving. For save/reload: overwrite or discard conflicting changes.',
        },
      },
      required: ['action'],
      additionalProperties: false,
    },
    output: { schema: {}, render: jsonRender },
    async execute(args = {}) {
      const action = String(args.action ?? '')
      try {
        if (action === 'status') return await store.status()
        if (action === 'unlock') {
          if (!args.path) throw new VaultError('invalid-argument', 'path is required to unlock a vault')
          const password = resolvePassword(store, args)
          const session = await store.unlock({
            path: args.path,
            password,
            keyFile: args.keyFile,
            remember: Boolean(args.remember),
          })
          return { unlocked: true, ...(await store.info({ vault: session.id })) }
        }
        if (action === 'create') {
          if (!args.path) throw new VaultError('invalid-argument', 'path is required to create a vault')
          const password = resolvePassword(store, args)
          if (!password && !args.keyFile && !args.generateKeyFile) {
            throw new VaultError('invalid-argument', 'Provide passwordEnv, a key file, or generateKeyFile with keyFile')
          }
          const session = await store.create({
            path: args.path,
            name: args.name,
            password,
            keyFile: args.keyFile,
            generateKeyFile: Boolean(args.generateKeyFile),
            overwrite: Boolean(args.overwrite),
            overwriteKeyFile: Boolean(args.overwriteKeyFile),
            remember: Boolean(args.remember),
          })
          return { created: true, ...(await store.info({ vault: session.id })) }
        }
        if (action === 'lock') return await store.lock({ vault: args.vault, force: Boolean(args.force) })
        if (action === 'save') return await store.save({ vault: args.vault, force: Boolean(args.force) })
        if (action === 'reload') {
          const session = await store.reload({ vault: args.vault, force: Boolean(args.force) })
          return await store.info({ vault: session.id })
        }
        if (action === 'info') return await store.info({ vault: args.vault })
        if (action === 'change_credentials') {
          const newPassword = resolvePassword(store, args, { passwordKey: 'newPassword', envKey: 'newPasswordEnv' })
          if (newPassword === undefined && !args.keyFile && !args.generateKeyFile && !args.removeKeyFile) {
            throw new VaultError('invalid-argument', 'Provide newPasswordEnv/newPassword, keyFile, generateKeyFile, or removeKeyFile')
          }
          return await store.changeCredentials({
            vault: args.vault,
            newPassword,
            keyFile: args.keyFile,
            generateKeyFile: Boolean(args.generateKeyFile),
            overwriteKeyFile: Boolean(args.overwriteKeyFile),
            removeKeyFile: Boolean(args.removeKeyFile),
          })
        }
        if (action === 'set_version') return await store.setVersion({ vault: args.vault, version: args.version })
        if (action === 'set_kdf') return await store.setKdf({ vault: args.vault, kdf: args.kdf })
        if (action === 'cleanup') {
          const result = await store.cleanup({ vault: args.vault })
          await store.save({ vault: args.vault })
          return { ...result, saved: true }
        }
        if (action === 'merge') {
          if (!args.path) throw new VaultError('invalid-argument', 'path is required for merge and names the other KDBX file')
          const password = resolvePassword(store, args)
          const result = await store.merge({ vault: args.vault, path: args.path, password, keyFile: args.keyFile })
          await store.save({ vault: args.vault })
          return { ...result, saved: true }
        }
        if (action === 'generate_keyfile') {
          if (!args.path) throw new VaultError('invalid-argument', 'path is required for generate_keyfile')
          return await store.generateKeyFile({ path: args.path, overwrite: Boolean(args.overwrite) })
        }
        if (action === 'forget_credential') {
          if (!args.path) throw new VaultError('invalid-argument', 'path is required for forget_credential')
          return await store.forgetCredential({ path: args.path })
        }
        throw new VaultError('invalid-argument', `Unknown action "${action}"`)
      } catch (error) {
        throw toolError(error)
      }
    },
  }
}

function fieldArguments() {
  return {
    fields: {
      type: 'object',
      additionalProperties: { type: 'string' },
      description: 'Fields to set, e.g. {"Title":"...","UserName":"...","Password":"...","URL":"...","Notes":"..."}. Password and existing protected fields stay protected; other new fields are plain unless named in protectedFields.',
    },
    protectedFields: {
      type: 'array',
      items: { type: 'string' },
      description: 'Names of fields to store as protected values (for example a custom secret field). Works with the fields object used by create_entry/update_entry.',
    },
    removeFields: {
      type: 'array',
      items: { type: 'string' },
      description: 'Field names to delete from the entry.',
    },
    tags: {
      type: 'array',
      items: { type: 'string' },
      description: 'Replacement tag list.',
    },
    icon: { type: 'number', description: 'KeePass standard icon number (0–68).' },
    customIconId: { type: 'string', description: 'Custom icon id, or empty string/null to clear it.' },
    expires: { type: 'boolean', description: 'Whether the entry/group expires.' },
    expiryTime: { type: 'string', description: 'Expiry date-time as ISO 8601 or a date string.' },
    overrideUrl: { type: 'string', description: 'Entry URL override.' },
    fgColor: { type: 'string', description: 'Foreground color in #RRGGBB format.' },
    bgColor: { type: 'string', description: 'Background color in #RRGGBB format.' },
    autoType: { type: 'object', description: 'Auto-Type configuration object with enabled, obfuscation, defaultSequence and items.' },
    qualityCheck: { type: 'boolean', description: 'KDBX 4.1 quality-check flag (enable with set_version? KDBX 4.0 supports saving with compatible writers).' },
    name: { type: 'string', description: 'Entry/group/attachment name where applicable.' },
  }
}

export function createKdbxTool(store) {
  return {
    name: 'kdbx',
    description:
      'Read and modify entries, groups, attachments and TOTP codes in an unlocked KDBX vault. '
      + 'Protected fields (including passwords) and attachment contents are masked unless reveal=true, and agent reveal must be enabled. '
      + 'Mutating actions save the vault immediately unless they fail. Search never matches protected field values. '
      + 'Actions: list_groups, list_entries, search, get_entry, create_entry, update_entry, move_entry, delete_entry, '
      + 'restore_entry, history, restore_history, create_group, update_group, delete_group, restore_group, '
      + 'empty_recycle_bin, create_recycle_bin, list_attachments, get_attachment, add_attachment, delete_attachment, '
      + 'totp, generate_password, list_icons, add_icon.',
    parameters: {
      type: 'object',
      properties: {
        action: {
          type: 'string',
          enum: [
            'list_groups', 'list_entries', 'search', 'get_entry', 'create_entry', 'update_entry',
            'move_entry', 'delete_entry', 'restore_entry', 'history', 'restore_history', 'create_group',
            'update_group', 'delete_group', 'restore_group', 'empty_recycle_bin', 'create_recycle_bin',
            'list_attachments', 'get_attachment', 'add_attachment', 'delete_attachment', 'totp',
            'generate_password', 'list_icons', 'add_icon',
          ],
          description: 'Operation to perform.',
        },
        vault: { type: 'string', description: 'Unlocked vault id or path. Optional when exactly one vault is open.' },
        groupId: {
          type: 'string',
          description: 'Group id: filter parent for list_entries, target for create_entry/restore_entry, new parent for move_entry/update_entry, or selected group for create_group.',
        },
        parentId: { type: 'string', description: 'Parent group id for create_group/restore_group/update_group.' },
        entryId: { type: 'string', description: 'Entry id for entry, attachment, history and TOTP actions.' },
        query: {
          type: 'string',
          description: 'Case-insensitive search across unprotected fields, field names and tags. The scope is groupId and its subgroups, or all non-recycle entries when groupId is omitted.',
        },
        limit: { type: 'number', description: 'Maximum entries to return (default 200, max 1000).' },
        offset: { type: 'number', description: 'Number of entries to skip.' },
        recursive: { type: 'boolean', description: 'Include entries from nested groups when listing by groupId.' },
        reveal: {
          type: 'boolean',
          description: 'Return protected values in plaintext. Requires the plugin allowAgentReveal setting; values enter the tool result and session log.',
        },
        includeHistory: { type: 'boolean', description: 'For get_entry: include entry history snapshots.' },
        permanent: { type: 'boolean', description: 'For delete_entry/delete_group: skip the recycle bin and delete immediately.' },
        ...fieldArguments(),
        notes: { type: 'string', description: 'Group notes.' },
        expanded: { type: 'boolean', description: 'Group expanded state.' },
        enableAutoType: { type: 'boolean', description: 'Group Auto-Type enable flag.' },
        enableSearching: { type: 'boolean', description: 'Group search enable flag.' },
        index: { type: 'number', description: 'Zero-based history snapshot index for restore_history.' },
        dataBase64: { type: 'string', description: 'Base64 data for add_attachment or add_icon.' },
        protected: { type: 'boolean', description: 'For add_attachment: store the attachment as a protected binary.' },
        overwrite: { type: 'boolean', description: 'For add_attachment: replace an existing attachment with the same name.' },
        mode: { type: 'string', enum: ['password', 'passphrase'], description: 'Password generator mode.' },
        length: { type: 'number', description: 'Generated password length (4–256).' },
        lowercase: { type: 'boolean', description: 'Password generator: include lowercase letters.' },
        uppercase: { type: 'boolean', description: 'Password generator: include uppercase letters.' },
        digits: { type: 'boolean', description: 'Password generator: include digits.' },
        symbols: { type: 'boolean', description: 'Password generator: include symbols.' },
        excludeAmbiguous: { type: 'boolean', description: 'Password generator: omit ambiguous characters.' },
        words: { type: 'number', description: 'Passphrase generator: number of words.' },
        separator: { type: 'string', description: 'Passphrase generator: word separator.' },
        capitalize: { type: 'boolean', description: 'Passphrase generator: capitalize each word.' },
        includeNumber: { type: 'boolean', description: 'Passphrase generator or password generator: append a random digit to a word.' },
      },
      required: ['action'],
      additionalProperties: false,
    },
    output: { schema: {}, render: jsonRender },
    async execute(args = {}) {
      const action = String(args.action ?? '')
      const vault = args.vault
      const reveal = Boolean(args.reveal)
      const entryId = args.entryId ?? args.id
      const groupId = args.groupId ?? args.group
      async function save() {
        await store.save({ vault })
      }
      try {
        ensureReveal(store, reveal)
        if (action === 'list_groups') return await store.tree({ vault })
        if (action === 'list_entries') {
          return await store.list({
            vault,
            groupId: groupId ?? 'all',
            query: args.query,
            limit: args.limit,
            offset: args.offset,
            recursive: Boolean(args.recursive),
          })
        }
        if (action === 'search') {
          if (!args.query || !String(args.query).trim()) throw new VaultError('invalid-argument', 'query is required for search')
          return await store.list({
            vault,
            groupId: groupId ?? 'all',
            query: args.query,
            limit: args.limit,
            offset: args.offset,
          })
        }
        if (action === 'get_entry') {
          return await store.getEntry({
            vault,
            entryId,
            reveal,
            includeHistory: Boolean(args.includeHistory),
          })
        }
        if (action === 'create_entry') {
          ensureMutation(store)
          const entry = await store.createEntry({
            vault,
            groupId,
            fields: fieldsWithProtection(args.fields, args.protectedFields),
            tags: args.tags,
            icon: args.icon,
            customIconId: args.customIconId,
            expires: args.expires,
            expiryTime: args.expiryTime,
            overrideUrl: args.overrideUrl,
            fgColor: args.fgColor,
            bgColor: args.bgColor,
            reveal,
          })
          await save()
          return { entry, saved: true }
        }
        if (action === 'update_entry' || action === 'move_entry') {
          ensureMutation(store)
          if (action === 'move_entry' && !groupId) throw new VaultError('invalid-argument', 'groupId is required for move_entry')
          const patch = {}
          if (args.fields !== undefined) {
            patch.fields = fieldsWithProtection(args.fields, args.protectedFields)
          }
          for (const key of [
            'removeFields', 'tags', 'icon', 'customIconId', 'expires', 'expiryTime',
            'overrideUrl', 'fgColor', 'bgColor', 'autoType', 'qualityCheck',
          ]) {
            if (args[key] !== undefined) patch[key] = args[key]
          }
          if (groupId !== undefined) patch.groupId = groupId
          const entry = await store.updateEntry({ vault, entryId, patch, reveal })
          await save()
          return { entry, saved: true }
        }
        if (action === 'delete_entry') {
          ensureMutation(store)
          const result = await store.deleteEntry({ vault, entryId, permanent: Boolean(args.permanent) })
          await save()
          return { ...result, saved: true }
        }
        if (action === 'restore_entry') {
          ensureMutation(store)
          const entry = await store.restoreEntry({ vault, entryId, groupId })
          await save()
          return { entry, saved: true }
        }
        if (action === 'history') return await store.history({ vault, entryId, reveal })
        if (action === 'restore_history') {
          ensureMutation(store)
          if (args.index === undefined) throw new VaultError('invalid-argument', 'index is required for restore_history')
          const entry = await store.restoreHistory({ vault, entryId, index: args.index, reveal })
          await save()
          return { entry, saved: true }
        }
        if (action === 'create_group') {
          ensureMutation(store)
          const tree = await store.createGroup({
            vault,
            parentId: args.parentId ?? groupId,
            name: args.name,
            notes: args.notes,
            tags: args.tags,
            icon: args.icon,
            customIconId: args.customIconId,
            expanded: args.expanded,
            enableAutoType: args.enableAutoType,
            enableSearching: args.enableSearching,
          })
          await save()
          return { ...tree, saved: true }
        }
        if (action === 'update_group') {
          ensureMutation(store)
          const patch = {}
          for (const key of ['name', 'notes', 'tags', 'icon', 'customIconId', 'parentId', 'expanded', 'enableAutoType', 'enableSearching']) {
            if (args[key] !== undefined) patch[key] = args[key]
          }
          const tree = await store.updateGroup({ vault, groupId, patch })
          await save()
          return { ...tree, saved: true }
        }
        if (action === 'delete_group') {
          ensureMutation(store)
          const result = await store.deleteGroup({ vault, groupId, permanent: Boolean(args.permanent) })
          await save()
          return { ...result, saved: true }
        }
        if (action === 'restore_group') {
          ensureMutation(store)
          const tree = await store.restoreGroup({ vault, groupId, parentId: args.parentId })
          await save()
          return { ...tree, saved: true }
        }
        if (action === 'empty_recycle_bin') {
          ensureMutation(store)
          const result = await store.emptyRecycleBin({ vault })
          await save()
          return { ...result, saved: true }
        }
        if (action === 'create_recycle_bin') {
          ensureMutation(store)
          const tree = await store.createRecycleBin({ vault })
          await save()
          return { ...tree, saved: true }
        }
        if (action === 'list_attachments') return await store.listAttachments({ vault, entryId })
        if (action === 'get_attachment') {
          if (!store.config.allowAgentReveal) {
            throw new VaultError('reveal-disabled', 'Reading attachment contents for agents is disabled in the dsh-kdbx plugin configuration')
          }
          if (!reveal) {
            throw new VaultError('reveal-required', 'Set reveal true to read attachment contents.')
          }
          return await store.getAttachment({ vault, entryId, name: args.name })
        }
        if (action === 'add_attachment') {
          ensureMutation(store)
          if (!args.name) throw new VaultError('invalid-argument', 'name is required for add_attachment')
          if (!args.dataBase64) throw new VaultError('invalid-argument', 'dataBase64 is required for add_attachment')
          const result = await store.addAttachment({
            vault,
            entryId,
            name: args.name,
            dataBase64: args.dataBase64,
            protected: Boolean(args.protected),
            overwrite: Boolean(args.overwrite),
            reveal,
          })
          await save()
          return { ...result, saved: true }
        }
        if (action === 'delete_attachment') {
          ensureMutation(store)
          const result = await store.deleteAttachment({ vault, entryId, name: args.name, reveal })
          await save()
          return { ...result, saved: true }
        }
        if (action === 'totp') return await store.totp({ vault, entryId })
        if (action === 'generate_password') {
          return store.generatePassword({
            mode: args.mode,
            length: args.length,
            lowercase: args.lowercase,
            uppercase: args.uppercase,
            digits: args.digits,
            symbols: args.symbols,
            excludeAmbiguous: args.excludeAmbiguous,
            words: args.words,
            separator: args.separator,
            capitalize: args.capitalize,
            includeNumber: args.includeNumber,
          })
        }
        if (action === 'list_icons') return await store.listIcons({ vault })
        if (action === 'add_icon') {
          ensureMutation(store)
          if (!args.dataBase64) throw new VaultError('invalid-argument', 'dataBase64 is required for add_icon')
          const result = await store.addIcon({ vault, dataBase64: args.dataBase64, name: args.name })
          await save()
          return { ...result, saved: true }
        }
        throw new VaultError('invalid-argument', `Unknown action "${action}"`)
      } catch (error) {
        throw toolError(error)
      }
    },
  }
}
