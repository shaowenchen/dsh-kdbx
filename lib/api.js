import { VaultError, asVaultError } from './errors.js'
import { pickNativeFile } from './file-dialog.js'

function json(payload, status = 200) {
  return Response.json(payload, {
    status,
    headers: {
      'cache-control': 'no-store',
    },
  })
}

function statusFor(code) {
  switch (code) {
    case 'invalid-credentials':
      return 401
    case 'vault-locked':
      return 423
    case 'file-changed':
    case 'vault-dirty':
    case 'file-exists':
    case 'vault-open':
    case 'too-many-vaults':
    case 'attachment-exists':
      return 409
    case 'file-not-found':
    case 'entry-not-found':
    case 'group-not-found':
    case 'attachment-not-found':
    case 'custom-icon-not-found':
      return 404
    case 'not-kdbx':
    case 'unsupported-format':
    case 'unsupported-feature':
      return 415
    case 'too-large':
      return 413
    case 'invalid-keyfile':
      return 400
    default:
      return 400
  }
}

function ok(result) {
  if (result && typeof result === 'object' && !Array.isArray(result)) {
    return json({ ok: true, ...result })
  }
  return json({ ok: true, result })
}

function passwordOptions(body) {
  return {
    mode: body.mode,
    length: body.length,
    lowercase: body.lowercase,
    uppercase: body.uppercase,
    digits: body.digits,
    symbols: body.symbols,
    excludeAmbiguous: body.excludeAmbiguous,
    words: body.words,
    separator: body.separator,
    capitalize: body.capitalize,
    includeNumber: body.includeNumber,
  }
}

async function dispatch(store, body) {
  const op = String(body.op ?? '')
  const vault = body.vault
  switch (op) {
    case 'status':
      return await store.status()
    case 'updateSettings':
      return { config: await store.updateSettings({ autoLockMinutes: body.autoLockMinutes }) }
    case 'unlock': {
      const session = await store.unlock({
        path: body.path,
        password: body.password,
        keyFile: body.keyFile,
        keyFileBase64: body.keyFileBase64,
        remember: Boolean(body.remember),
      })
      return { unlocked: true, ...(await store.info({ vault: session.id })) }
    }
    case 'listWorkspaceVaults':
      return await store.listWorkspaceVaults()
    case 'uploadVault':
      return await store.uploadVault({
        fileName: body.fileName,
        dataBase64: body.dataBase64,
      })
    case 'deleteVaultFile':
      return await store.deleteVaultFile({ path: body.path })
    case 'create': {
      const session = await store.create({
        path: body.path,
        name: body.name,
        password: body.password,
        keyFile: body.keyFile,
        generateKeyFile: Boolean(body.generateKeyFile),
        overwrite: Boolean(body.overwrite),
        overwriteKeyFile: Boolean(body.overwriteKeyFile),
        remember: Boolean(body.remember),
      })
      return { created: true, ...(await store.info({ vault: session.id })) }
    }
    case 'openUploaded': {
      const session = await store.openUploaded({
        fileName: body.fileName,
        dataBase64: body.dataBase64,
        password: body.password,
        keyFileBase64: body.keyFileBase64,
      })
      return { unlocked: true, ...(await store.info({ vault: session.id })) }
    }
    case 'createUploaded': {
      const result = await store.createUploaded({
        fileName: body.fileName,
        name: body.name,
        password: body.password,
        keyFileBase64: body.keyFileBase64,
        generateKeyFile: Boolean(body.generateKeyFile),
      })
      const info = await store.info({ vault: result.session.id })
      return { created: true, ...info }
    }
    case 'exportBytes':
      return await store.exportBytes({ vault, force: Boolean(body.force) })
    case 'mergeUploaded': {
      const result = await store.mergeUploaded({
        vault,
        fileName: body.fileName,
        dataBase64: body.dataBase64,
        password: body.password,
        keyFileBase64: body.keyFileBase64,
      })
      const saved = await store.save({ vault })
      return { ...result, ...saved, saved: true }
    }
    case 'reloadUploaded': {
      const session = await store.reloadUploaded({
        vault,
        dataBase64: body.dataBase64,
        force: Boolean(body.force),
      })
      return await store.info({ vault: session.id })
    }
    case 'lock':
      return await store.lock({ vault, force: Boolean(body.force) })
    case 'save': {
      const info = await store.save({ vault, force: Boolean(body.force) })
      if (!body.includeData) return info
      const exported = await store.exportBytes({ vault })
      return { ...info, exported }
    }
    case 'reload': {
      const session = await store.reload({ vault, force: Boolean(body.force) })
      return await store.info({ vault: session.id })
    }
    case 'info':
      return await store.info({ vault })
    case 'pickFile':
      return await pickNativeFile({
        mode: body.mode,
        filter: body.filter,
        title: body.title,
        initialPath: body.initialPath,
        defaultName: body.defaultName,
      })
    case 'browse':
      return await store.browse({ path: body.path, filter: body.filter })
    case 'resolvePath':
      return await store.resolvePath({ directory: body.directory, name: body.name })
    case 'touch':
      return await store.touch({ vault })
    case 'tree':
      return await store.tree({ vault })
    case 'list':
      return await store.list({
        vault,
        groupId: body.groupId,
        query: body.query,
        limit: body.limit,
        offset: body.offset,
        recursive: Boolean(body.recursive),
      })
    case 'get':
      return await store.getEntry({
        vault,
        entryId: body.entryId,
        reveal: body.reveal !== false,
        includeHistory: Boolean(body.includeHistory),
      })
    case 'createEntry':
      return await store.createEntry({
        vault,
        groupId: body.groupId,
        fields: body.fields,
        tags: body.tags,
        icon: body.icon,
        customIconId: body.customIconId,
        expires: body.expires,
        expiryTime: body.expiryTime,
        overrideUrl: body.overrideUrl,
        fgColor: body.fgColor,
        bgColor: body.bgColor,
        customData: body.customData,
        reveal: true,
      })
    case 'updateEntry':
      return await store.updateEntry({
        vault,
        entryId: body.entryId,
        patch: body.patch,
        reveal: true,
      })
    case 'deleteEntry':
      return await store.deleteEntry({ vault, entryId: body.entryId, permanent: Boolean(body.permanent) })
    case 'restoreEntry':
      return await store.restoreEntry({ vault, entryId: body.entryId, groupId: body.groupId })
    case 'createGroup':
      return await store.createGroup({
        vault,
        parentId: body.parentId,
        name: body.name,
        notes: body.notes,
        tags: body.tags,
        icon: body.icon,
        customIconId: body.customIconId,
        expanded: body.expanded,
        enableAutoType: body.enableAutoType,
        enableSearching: body.enableSearching,
      })
    case 'updateGroup':
      return await store.updateGroup({ vault, groupId: body.groupId, patch: body.patch })
    case 'deleteGroup':
      return await store.deleteGroup({ vault, groupId: body.groupId, permanent: Boolean(body.permanent) })
    case 'restoreGroup':
      return await store.restoreGroup({ vault, groupId: body.groupId, parentId: body.parentId })
    case 'emptyRecycleBin':
      return await store.emptyRecycleBin({ vault })
    case 'createRecycleBin':
      return await store.createRecycleBin({ vault })
    case 'history':
      return await store.history({ vault, entryId: body.entryId, reveal: Boolean(body.reveal) })
    case 'restoreHistory':
      return await store.restoreHistory({
        vault,
        entryId: body.entryId,
        index: body.index,
        reveal: true,
      })
    case 'listAttachments':
      return await store.listAttachments({ vault, entryId: body.entryId })
    case 'getAttachment':
      return await store.getAttachment({ vault, entryId: body.entryId, name: body.name })
    case 'addAttachment':
      return await store.addAttachment({
        vault,
        entryId: body.entryId,
        name: body.name,
        dataBase64: body.dataBase64,
        protected: Boolean(body.protected),
        overwrite: Boolean(body.overwrite),
        reveal: true,
      })
    case 'deleteAttachment':
      return await store.deleteAttachment({
        vault,
        entryId: body.entryId,
        name: body.name,
        reveal: true,
      })
    case 'totp':
      return await store.totp({ vault, entryId: body.entryId })
    case 'generatePassword':
      return store.generatePassword(passwordOptions(body))
    case 'cleanup': {
      const result = await store.cleanup({ vault })
      await store.save({ vault })
      return { ...result, saved: true }
    }
    case 'changeCredentials':
      return await store.changeCredentials({
        vault,
        newPassword: body.newPassword,
        keyFile: body.keyFile,
        keyFileBase64: body.keyFileBase64,
        generateKeyFile: Boolean(body.generateKeyFile),
        overwriteKeyFile: Boolean(body.overwriteKeyFile),
        removeKeyFile: Boolean(body.removeKeyFile),
      })
    case 'setVersion':
      return await store.setVersion({ vault, version: body.version })
    case 'setKdf':
      return await store.setKdf({ vault, kdf: body.kdf })
    case 'merge': {
      const result = await store.merge({
        vault,
        path: body.path,
        password: body.password,
        keyFile: body.keyFile,
      })
      await store.save({ vault })
      return { ...result, saved: true }
    }
    case 'generateKeyFile':
      return await store.generateKeyFile({ path: body.path, overwrite: Boolean(body.overwrite) })
    case 'forgetCredential': {
      const info = await store.info({ vault })
      return await store.forgetCredential({ path: info.path })
    }
    case 'listIcons':
      return await store.listIcons({ vault })
    case 'addIcon':
      return await store.addIcon({ vault, dataBase64: body.dataBase64, name: body.name })
    default:
      throw new VaultError('invalid-argument', `Unknown op "${op}"`)
  }
}

export function createApiHandler(store) {
  return async function handle(request) {
    try {
      if (request.method === 'GET') {
        return ok(await store.status())
      }
      if (request.method !== 'POST') {
        return json({ ok: false, error: 'Method not allowed', code: 'method-not-allowed' }, 405)
      }
      const declaredLength = Number(request.headers.get('content-length'))
      const maxBodyBytes = Math.ceil(store.config.maxUploadBytes * 1.5) + 2 * 1024 * 1024
      if (Number.isFinite(declaredLength) && declaredLength > maxBodyBytes) {
        return json(
          {
            ok: false,
            error: `Request body exceeds the ${store.config.maxUploadBytes} byte upload limit`,
            code: 'too-large',
          },
          413,
        )
      }
      let body
      try {
        const text = await request.text()
        body = text ? JSON.parse(text) : {}
      } catch {
        return json({ ok: false, error: 'Request body must be valid JSON', code: 'invalid-argument' }, 400)
      }
      if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return json({ ok: false, error: 'Request body must be a JSON object', code: 'invalid-argument' }, 400)
      }
      return ok(await dispatch(store, body))
    } catch (error) {
      const safe = asVaultError(error)
      return json(
        { ok: false, error: safe.message, code: safe.code, details: safe.details },
        statusFor(safe.code),
      )
    }
  }
}
