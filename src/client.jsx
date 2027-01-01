import * as React from 'react'
import {
  agentAccessSummary,
  describeError,
  downloadBase64,
  entryDisplaySubtitle,
  entryDisplayTitle,
  findTreeNode,
  formatBytes,
  makeT,
  post,
  stripOk,
} from './api.js'
import {
  downloadVaultCopy,
  forgetLocalFile,
  getLocalFile,
  openStoredHandle,
  pickLocalFile,
  readFileBase64,
  registerLocalFile,
  reloadVaultFromLocal,
  saveToDevice,
  saveVault,
  updateLocalFile,
  useLocalFile,
} from './browser-files.js'
import {
  forgetRecentHandle,
  loadAutoLockSetting,
  loadHiddenFiles,
  loadRecents,
  recordRecent,
  saveHiddenFiles,
} from './recents.js'
import { EntryEditor, GeneratorDialog, GroupDetails, PluginSettingsDialog, VaultSettingsDialog } from './editors.jsx'
import { EN, ZH } from './i18n.js'
import { STYLES } from './styles.js'
import { EmptyState, Field, FileChoice, Icon, Modal, Spinner, Toast, useConfirm } from './ui.jsx'

const { useCallback, useEffect, useMemo, useRef, useState } = React

const NS = 'dshKdbx'

function stripActionFlags(res) {
  const { unlocked: _unlocked, created: _created, ...info } = stripOk(res)
  return info
}

function useNarrowLayout() {
  const [narrow, setNarrow] = useState(() => (
    typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia('(max-width: 1150px)').matches
  ))
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined
    const query = window.matchMedia('(max-width: 1150px)')
    const onChange = () => setNarrow(query.matches)
    query.addEventListener?.('change', onChange)
    return () => query.removeEventListener?.('change', onChange)
  }, [])
  return narrow
}

function formatCountdown(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000))
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const seconds = total % 60
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  }
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

function fileNameOf(path) {
  const value = String(path || '')
  const index = Math.max(value.lastIndexOf('/'), value.lastIndexOf('\\'))
  return index >= 0 ? value.slice(index + 1) : value
}

function TreeNode({ node, depth, selected, onSelect, collapsed, onToggle, tt }) {
  const children = node.groups || []
  const isCollapsed = collapsed.has(node.id)
  return (
    <>
      <div
        className="dsh-kdbx-tree-row"
        data-selected={selected === node.id ? 'true' : undefined}
        style={{ paddingLeft: 4 + depth * 14 }}
      >
        {children.length > 0 ? (
          <button
            type="button"
            className="dsh-kdbx-tree-caret"
            title={isCollapsed ? tt('tree.expand') : tt('tree.collapse')}
            aria-label={isCollapsed ? tt('tree.expand') : tt('tree.collapse')}
            aria-expanded={!isCollapsed}
            onClick={() => onToggle(node.id)}
          >
            <Icon name={isCollapsed ? 'chevronRight' : 'chevronDown'} size={13} />
          </button>
        ) : (
          <span className="dsh-kdbx-tree-caret-placeholder" />
        )}
        <button
          type="button"
          className="dsh-kdbx-tree-main"
          title={node.isRecycleBin ? tt('tree.recycle') : (node.name || tt('group.title'))}
          onClick={() => onSelect(node.id)}
        >
          <Icon name={node.isRecycleBin ? 'trash' : (isCollapsed ? 'folder' : 'folderOpen')} size={15} />
          <span>{node.isRecycleBin ? tt('tree.recycleShort') : (node.name || tt('group.title'))}</span>
        </button>
        <span className="dsh-kdbx-tree-count">{node.totalEntryCount ?? 0}</span>
      </div>
      {children.length > 0 && !isCollapsed ? (
        <div className="dsh-kdbx-tree-children">
          {children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              depth={depth + 1}
              selected={selected}
              onSelect={onSelect}
              collapsed={collapsed}
              onToggle={onToggle}
              tt={tt}
            />
          ))}
        </div>
      ) : null}
    </>
  )
}

function findOpenVaultForRecent(vaults, item) {
  if (!item || !Array.isArray(vaults)) return null
  return vaults.find((vault) => (
    vault
    && (item.hostPath
      ? vault.path === item.hostPath
      : (vault.fileName === item.fileName && (vault.name || '') === (item.name || '')))
  )) || null
}

async function resolveRecentFile(item, tt) {
  let picked = null
  let handleCleared = false
  if (item.handle) {
    const resolved = await openStoredHandle(item.handle)
    if (resolved) {
      picked = {
        fileName: resolved.file.name || item.fileName,
        file: resolved.file,
        handle: resolved.handle,
        recentId: item.id,
      }
    } else {
      handleCleared = true
      await forgetRecentHandle(item.id).catch(() => {})
    }
  }
  if (!picked) {
    const selected = await pickLocalFile({
      description: tt('local.kdbxDescription'),
      extensions: ['.kdbx'],
      writable: true,
    })
    if (!selected) return { picked: null, handleCleared }
    picked = selected.fileName === item.fileName
      ? { ...selected, recentId: item.id }
      : selected
  }
  return { picked, handleCleared }
}

function UnlockView({
  tt,
  config,
  initialError,
  initialLocalFile,
  initialHostTarget,
  createMode = false,
  onOpened,
}) {
  const mode = createMode ? 'create' : 'unlock'
  const [localFile, setLocalFile] = useState(initialLocalFile || null)
  const [hostTarget, setHostTarget] = useState(initialHostTarget || null)
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [name, setName] = useState('')
  const [keyFile, setKeyFile] = useState(null)
  const [generateKeyFile, setGenerateKeyFile] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(initialError || '')
  const [picking, setPicking] = useState(false)
  const passwordRef = useRef(null)
  const vaultDir = (config && config.vaultDir) || '~/.dsh/kdbx-vaults'

  useEffect(() => {
    if (initialError) setError(initialError)
  }, [initialError])

  useEffect(() => {
    if (!initialLocalFile) return
    setLocalFile(initialLocalFile)
    setHostTarget(null)
    setKeyFile(null)
    setGenerateKeyFile(false)
    setPassword('')
    setConfirmPassword('')
  }, [initialLocalFile])

  useEffect(() => {
    if (!initialHostTarget) return
    setLocalFile(null)
    setHostTarget(initialHostTarget)
    setKeyFile(null)
    setGenerateKeyFile(false)
    setPassword('')
    setConfirmPassword('')
  }, [initialHostTarget])

  useEffect(() => {
    if ((localFile || hostTarget) && mode === 'unlock') passwordRef.current?.focus()
  }, [localFile, hostTarget, mode])

  function toggleGenerateKeyFile(checked) {
    setGenerateKeyFile(checked)
    if (checked) setKeyFile(null)
  }

  function suggestedVaultName() {
    const cleaned = name.trim().replace(/\.kdbx$/i, '').replace(/[\\/:*?"<>|\0]/g, '').trim()
    return `${cleaned || 'vault'}.kdbx`
  }

  function suggestedKeyName() {
    return `${suggestedVaultName().replace(/\.kdbx$/i, '') || 'vault'}.key`
  }

  async function chooseKeyFile() {
    if (picking) return
    setPicking(true)
    setError('')
    try {
      const selected = await pickLocalFile({
        description: tt('local.keyFileDescription'),
      })
      if (!selected) return
      if (selected.file.size > 1024 * 1024) {
        setError(tt('errors.keyfile'))
        return
      }
      setKeyFile(selected)
    } catch (err) {
      setError(describeError(tt, err))
    } finally {
      setPicking(false)
    }
  }

  async function submit(event) {
    event.preventDefault()
    setError('')
    if (mode === 'unlock') {
      if (!localFile && !hostTarget) {
        setError(tt('files.chooseHint'))
        return
      }
      if (!password && !keyFile && !(hostTarget && hostTarget.keyFile)) {
        setError(tt('errors.noCredentials'))
        return
      }
    } else {
      if (password !== confirmPassword) {
        setError(tt('panel.mismatch'))
        return
      }
      if (!password && !keyFile && !generateKeyFile) {
        setError(tt('panel.strongPassword'))
        return
      }
    }
    if (keyFile && keyFile.file.size > 1024 * 1024) {
      setError(tt('errors.keyfile'))
      return
    }
    setBusy(true)
    try {
      if (mode === 'unlock') {
        if (hostTarget) {
          const keyFileBase64 = keyFile ? await readFileBase64(keyFile.file) : undefined
          const response = await post('unlock', {
            path: hostTarget.path,
            password,
            keyFile: keyFile ? undefined : (hostTarget.keyFile || undefined),
            keyFileBase64,
          })
          const info = stripActionFlags(response)
          forgetLocalFile(info.id)
          await recordRecent({
            id: hostTarget.recentId,
            fileName: info.fileName || hostTarget.fileName,
            name: info.name || '',
            size: info.fileSize ?? null,
            handle: null,
            hostPath: info.path || hostTarget.path,
            hostKeyFile: info.keyFile?.path || (keyFile ? null : hostTarget.keyFile) || null,
          }).catch(() => {})
          setPassword('')
          setConfirmPassword('')
          onOpened(info)
          return
        }
        const dataBase64 = await readFileBase64(localFile.file)
        const keyFileBase64 = keyFile ? await readFileBase64(keyFile.file) : undefined
        const response = await post('openUploaded', {
          fileName: localFile.fileName,
          dataBase64,
          password,
          keyFileBase64,
        })
        const info = stripActionFlags(response)
        registerLocalFile(info.id, { fileName: localFile.fileName, handle: localFile.handle || null })
        updateLocalFile(info.id, { needsDownload: false, lastError: null })
        await recordRecent({
          id: localFile.recentId,
          fileName: localFile.fileName || localFile.file.name,
          name: info.name || '',
          size: localFile.file.size,
          handle: localFile.handle || null,
        }).catch(() => {})
        setPassword('')
        setConfirmPassword('')
        onOpened(info)
        return
      }
      const fileName = suggestedVaultName()
      const keyFileBase64 = !generateKeyFile && keyFile ? await readFileBase64(keyFile.file) : undefined
      const response = await post('createUploaded', {
        fileName,
        name: name.trim() || undefined,
        password,
        keyFileBase64,
        generateKeyFile,
      })
      const info = stripActionFlags(response)
      forgetLocalFile(info.id)
      await recordRecent({
        fileName: info.fileName || fileName,
        name: info.name || name.trim() || '',
        size: info.fileSize ?? null,
        handle: null,
        hostPath: info.path,
        hostKeyFile: info.keyFile?.path || null,
      }).catch(() => {})
      setPassword('')
      setConfirmPassword('')
      onOpened(info)
    } catch (err) {
      setError(describeError(tt, err))
    } finally {
      setBusy(false)
    }
  }

  const headTitle = mode === 'create'
    ? tt('panel.createTitle')
    : (hostTarget ? (hostTarget.fileName || fileNameOf(hostTarget.path)) : (localFile ? localFile.fileName : tt('panel.unlockTitle')))
  const headDetail = mode === 'create'
    ? tt('panel.saveFileHintHost', { dir: vaultDir })
    : (hostTarget ? hostTarget.path : (localFile ? tt('local.deviceFile') : tt('files.chooseHint')))

  return (
    <div className="dsh-kdbx-unlock">
      <div className="dsh-kdbx-unlock-inner">
        <div className="dsh-kdbx-unlock-head">
          <strong title={headTitle}>{headTitle}</strong>
          <span title={headDetail}>{headDetail}</span>
        </div>
        {error ? <div className="dsh-kdbx-inline-error" role="alert">{error}</div> : null}
        <form className="dsh-kdbx-unlock-form" onSubmit={(event) => void submit(event)}>
          {mode === 'create' ? (
            <>
              <Field label={tt('panel.createName')}>
                <input
                  className="dsh-kdbx-input"
                  value={name}
                  placeholder={tt('panel.createNamePlaceholder')}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="off"
                />
              </Field>
              <div className="dsh-kdbx-field">
                <span className="dsh-kdbx-field-label">{tt('panel.saveLocation')}</span>
                <div className="dsh-kdbx-file-card" data-prominent="true">
                  <span className="dsh-kdbx-file-icon"><Icon name="file" size={17} /></span>
                  <div className="dsh-kdbx-file-meta">
                    <strong>{suggestedVaultName()}</strong>
                    <span title={vaultDir}>{vaultDir}</span>
                  </div>
                </div>
                <span className="dsh-kdbx-field-hint">{tt('panel.saveFileHintHost', { dir: vaultDir })}</span>
              </div>
            </>
          ) : null}

          {mode === 'create' || localFile || hostTarget ? (
            <>
              <div className="dsh-kdbx-form-grid">
                <Field label={tt('common.password')}>
                  <input
                    className="dsh-kdbx-input"
                    type="password"
                    ref={passwordRef}
                    value={password}
                    placeholder={tt('panel.passwordPlaceholder')}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete={mode === 'create' ? 'new-password' : 'current-password'}
                  />
                </Field>
                {mode === 'create' ? (
                  <Field label={tt('panel.createConfirm')}>
                    <input
                      className="dsh-kdbx-input"
                      type="password"
                      value={confirmPassword}
                      onChange={(event) => setConfirmPassword(event.target.value)}
                      autoComplete="new-password"
                    />
                  </Field>
                ) : null}
              </div>

              {mode === 'create' ? (
                <div className="dsh-kdbx-check-grid">
                  <label className="dsh-kdbx-check" title={tt('panel.generateKeyFile')}>
                    <input
                      type="checkbox"
                      checked={generateKeyFile}
                      onChange={(event) => toggleGenerateKeyFile(event.target.checked)}
                    />
                    <span>{tt('common.generate')}</span>
                  </label>
                </div>
              ) : null}

              {mode === 'create' && generateKeyFile ? (
                <div className="dsh-kdbx-field">
                  <span className="dsh-kdbx-field-label">{tt('panel.keyFileTarget')}</span>
                  <div className="dsh-kdbx-file-card">
                    <span className="dsh-kdbx-file-icon"><Icon name="key" size={17} /></span>
                    <div className="dsh-kdbx-file-meta">
                      <strong>{suggestedKeyName()}</strong>
                      <span title={vaultDir}>{vaultDir}</span>
                    </div>
                  </div>
                  <span className="dsh-kdbx-field-hint">{tt('panel.keyFileSaveHintHost')}</span>
                </div>
              ) : (
                <FileChoice
                  tt={tt}
                  label={tt('panel.keyFileChoice')}
                  value={keyFile?.fileName || (hostTarget?.keyFile ? fileNameOf(hostTarget.keyFile) : '')}
                  detail={keyFile ? tt('local.deviceFile') : (hostTarget?.keyFile || '')}
                  onChoose={() => void chooseKeyFile()}
                  onClear={keyFile || hostTarget?.keyFile ? () => {
                    setKeyFile(null)
                    if (hostTarget?.keyFile) setHostTarget({ ...hostTarget, keyFile: null })
                  } : undefined}
                  chooseLabel={tt('common.choose')}
                  chooseTitle={tt('panel.chooseKeyFile')}
                  hint={tt(mode === 'create' ? 'panel.keyFileHintHost' : 'panel.keyFileHint')}
                  disabled={picking}
                />
              )}

              <div className="dsh-kdbx-field-hint">{agentAccessSummary(tt, config)}</div>
              <div className="dsh-kdbx-unlock-note">
                {tt(mode === 'create'
                  ? 'panel.securityNoteNew'
                  : (hostTarget ? 'panel.securityNoteHost' : 'panel.securityNoteDevice'))}
              </div>
              <button
                type="submit"
                className="dsh-kdbx-btn dsh-kdbx-btn-primary dsh-kdbx-unlock-submit"
                disabled={busy || picking}
                title={tt(mode === 'create' ? 'panel.create' : 'panel.unlock')}
                aria-label={tt(mode === 'create' ? 'panel.create' : 'panel.unlock')}
              >
                {busy
                  ? <Spinner label={tt(mode === 'create' ? 'panel.creating' : 'panel.unlocking')} />
                  : <><Icon name={mode === 'create' ? 'plus' : 'unlock'} size={16} /> {tt(mode === 'create' ? 'common.create' : 'panel.unlock')}</>}
              </button>
            </>
          ) : (
            <div className="dsh-kdbx-field-hint">{tt('files.chooseHint')}</div>
          )}
        </form>
      </div>
    </div>
  )
}

function AutoLockBar({
  tt,
  minutes,
  editorDirty,
  lastActivityRef,
  busy,
  onLockNow,
  onAutoLock,
}) {
  const [now, setNow] = useState(() => Date.now())
  const [locking, setLocking] = useState(false)
  const firedRef = useRef(false)
  const autoLockRef = useRef(onAutoLock)
  autoLockRef.current = onAutoLock
  const minutesValue = Number(minutes)
  const autoLockMs = Number.isFinite(minutesValue) && minutesValue > 0
    ? minutesValue * 60_000
    : 0

  useEffect(() => {
    if (!(autoLockMs > 0) || editorDirty) return undefined
    const tick = () => {
      const timestamp = Date.now()
      setNow(timestamp)
      if (lastActivityRef.current + autoLockMs - timestamp > 0) {
        firedRef.current = false
        return
      }
      if (firedRef.current) return
      firedRef.current = true
      setLocking(true)
      Promise.resolve(autoLockRef.current?.())
        .then((locked) => {
          if (locked) return
          firedRef.current = false
          setLocking(false)
        })
        .catch(() => {
          firedRef.current = false
          setLocking(false)
        })
    }
    tick()
    const timer = setInterval(tick, 1000)
    return () => clearInterval(timer)
  }, [autoLockMs, editorDirty, lastActivityRef])

  useEffect(() => {
    if (!(autoLockMs > 0) || editorDirty) {
      firedRef.current = false
      setLocking(false)
    }
  }, [autoLockMs, editorDirty])

  const state = autoLockMs <= 0 ? 'off' : (editorDirty ? 'paused' : (locking ? 'locking' : 'active'))
  const remaining = autoLockMs > 0 && state === 'active'
    ? Math.max(0, lastActivityRef.current + autoLockMs - now)
    : 0
  const ratio = autoLockMs > 0 && state === 'active'
    ? Math.min(1, Math.max(0, remaining / autoLockMs))
    : (state === 'paused' ? 1 : 0)
  const urgent = state === 'active' && remaining <= 60_000
  const percent = Math.round(ratio * 100)
  let label
  let time = ''
  if (state === 'off') label = tt('autolock.off')
  else if (state === 'paused') label = tt('autolock.paused')
  else if (state === 'locking') label = tt('autolock.locking')
  else {
    label = tt('autolock.label')
    time = formatCountdown(remaining)
  }

  return (
    <div className="dsh-kdbx-autolockbar" data-state={state} data-urgent={urgent ? 'true' : undefined}>
      <div className="dsh-kdbx-autolock-info">
        <Icon name="clock" size={13} />
        <span className="dsh-kdbx-autolock-label">{label}</span>
        {time ? <strong className="dsh-kdbx-autolock-time">{time}</strong> : null}
      </div>
      <div
        className="dsh-kdbx-autolock-track"
        role="progressbar"
        aria-label={tt('autolock.aria')}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <span
          className="dsh-kdbx-autolock-fill"
          style={{ width: `${state === 'paused' ? 100 : percent}%` }}
        />
      </div>
      <button
        type="button"
        className="dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-autolock-lock"
        disabled={busy}
        title={tt('autolock.lockNow')}
        aria-label={tt('autolock.lockNow')}
        onClick={onLockNow}
      >
        <Icon name="lock" size={12} /> {tt('common.lock')}
      </button>
    </div>
  )
}

function VaultWorkspace({
  tt,
  vault,
  config,
  onVaultChange,
  onLocked,
  onQueueDownload,
  notify,
  draftGuardRef,
  sidebarHeader,
}) {
  const vaultId = vault.id
  const [tree, setTree] = useState(null)
  const [groups, setGroups] = useState([])
  const [entries, setEntries] = useState([])
  const [total, setTotal] = useState(0)
  const [groupFilter, setGroupFilter] = useState('all')
  const [queryInput, setQueryInput] = useState('')
  const [query, setQuery] = useState('')
  const [entry, setEntry] = useState(null)
  const [entryLoading, setEntryLoading] = useState(false)
  const [listLoading, setListLoading] = useState(false)
  const [treeLoading, setTreeLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const [collapsed, setCollapsed] = useState(() => new Set())
  const [newGroupOpen, setNewGroupOpen] = useState(false)
  const [newGroupName, setNewGroupName] = useState('')
  const [newGroupError, setNewGroupError] = useState('')
  const [creatingGroup, setCreatingGroup] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [generator, setGenerator] = useState(null)
  const [editorDirty, setEditorDirty] = useState(false)
  const [groupDetailsOpen, setGroupDetailsOpen] = useState(false)
  const narrow = useNarrowLayout()
  const previousNarrow = useRef(narrow)
  const listRequest = useRef(0)
  const entrySaveRef = useRef(null)
  const entryDeleteRef = useRef(null)
  const groupSaveRef = useRef(null)
  const [askConfirm, confirmDialog] = useConfirm(tt)
  const lastTouch = useRef(Date.now())
  const lastActivityRef = useRef(null)
  if (lastActivityRef.current === null) {
    const parsed = Date.parse(vault.lastAccessAt || '')
    lastActivityRef.current = Number.isFinite(parsed) ? Math.min(parsed, Date.now()) : Date.now()
  }
  const editorDirtyRef = useRef(editorDirty)
  editorDirtyRef.current = editorDirty
  const previousDirtyRef = useRef(editorDirty)
  if (previousDirtyRef.current !== editorDirty) {
    if (!editorDirty) lastActivityRef.current = Date.now()
    previousDirtyRef.current = editorDirty
  }
  const localFile = useLocalFile(vaultId)

  const handleError = useCallback((err) => {
    const code = err && typeof err === 'object' ? err.code : undefined
    if (code === 'vault-locked') {
      forgetLocalFile(vaultId)
      onLocked(describeError(tt, err))
      return
    }
    if (code === 'group-not-found') {
      setGroupFilter('all')
      setQueryInput('')
      setQuery('')
      setGroupDetailsOpen(false)
      setEntry(null)
      setError(null)
      return
    }
    setError({ message: describeError(tt, err), code: code || '' })
    post('info', { vault: vaultId })
      .then((res) => onVaultChange(stripOk(res)))
      .catch(() => {})
  }, [tt, onLocked, onVaultChange, vaultId])

  const refreshTree = useCallback(async () => {
    try {
      const res = stripOk(await post('tree', { vault: vaultId }))
      setTree(res.tree)
      setGroups(res.groups || [])
      if (res.vault) onVaultChange(res.vault)
    } catch (err) {
      handleError(err)
    } finally {
      setTreeLoading(false)
    }
  }, [vaultId, onVaultChange, handleError])

  const fetchEntries = useCallback(async (group, search) => {
    const requestId = ++listRequest.current
    setListLoading(true)
    try {
      const res = stripOk(await post('list', {
        vault: vaultId,
        groupId: group,
        query: search,
        limit: 500,
      }))
      if (requestId !== listRequest.current) return
      setEntries(res.entries || [])
      setTotal(res.total || 0)
    } catch (err) {
      if (requestId === listRequest.current) handleError(err)
    } finally {
      if (requestId === listRequest.current) setListLoading(false)
    }
  }, [vaultId, handleError])

  useEffect(() => {
    void refreshTree()
  }, [refreshTree])

  useEffect(() => {
    if (!queryInput.trim()) {
      setQuery('')
      return undefined
    }
    const timer = setTimeout(() => setQuery(queryInput.trim()), 250)
    return () => clearTimeout(timer)
  }, [queryInput])

  useEffect(() => {
    void fetchEntries(groupFilter, query)
  }, [fetchEntries, groupFilter, query])

  useEffect(() => {
    const events = ['pointerdown', 'keydown', 'wheel', 'touchstart', 'input']
    const touch = () => {
      lastTouch.current = Date.now()
      post('touch', { vault: vaultId }).catch((err) => {
        if (err && err.code === 'vault-locked') handleError(err)
      })
    }
    const onActivity = () => {
      lastActivityRef.current = Date.now()
      if (Date.now() - lastTouch.current < 5_000) return
      touch()
    }
    for (const event of events) window.addEventListener(event, onActivity, { passive: true })
    if (editorDirty) touch()
    const keepDraft = editorDirty
      ? setInterval(() => {
          touch()
        }, 15_000)
      : null
    return () => {
      for (const event of events) window.removeEventListener(event, onActivity)
      if (keepDraft) clearInterval(keepDraft)
    }
  }, [vaultId, handleError, editorDirty])

  useEffect(() => {
    const parsed = Date.parse(vault.lastAccessAt || '')
    if (!Number.isFinite(parsed)) return
    if (parsed > lastActivityRef.current && parsed <= Date.now()) {
      lastActivityRef.current = parsed
    }
  }, [vault.lastAccessAt])

  useEffect(() => {
    if (!editorDirty) return undefined
    const beforeUnload = (event) => {
      event.preventDefault()
      event.returnValue = ''
    }
    window.addEventListener('beforeunload', beforeUnload)
    return () => window.removeEventListener('beforeunload', beforeUnload)
  }, [editorDirty])

  const selectedGroup = useMemo(
    () => (groupFilter === 'all' ? null : groups.find((group) => group.id === groupFilter) || null),
    [groups, groupFilter],
  )
  const rootId = useMemo(() => groups.find((group) => group.isRoot)?.id || '', [groups])
  const recycleId = useMemo(() => groups.find((group) => group.isRecycleBin)?.id || '', [groups])
  const selectedTreeNode = useMemo(
    () => (groupFilter === 'all' ? null : findTreeNode(tree, groupFilter)),
    [tree, groupFilter],
  )
  const isTrashFilter = Boolean(recycleId && groupFilter === recycleId)
  const recycleAvailable = Boolean(vault.recycleBinEnabled && recycleId)

  useEffect(() => {
    if (narrow && !previousNarrow.current && selectedTreeNode && !entry) {
      setGroupDetailsOpen(true)
    }
    previousNarrow.current = narrow
  }, [narrow, selectedTreeNode, entry])

  async function confirmDiscardDraft() {
    if (!editorDirty) return true
    return await askConfirm({
      title: tt('entry.unsavedSwitchTitle'),
      message: tt('entry.unsavedSwitch'),
      confirmLabel: tt('common.discard'),
      confirmTitle: tt('common.discardTitle'),
      danger: true,
    })
  }

  useEffect(() => {
    if (!draftGuardRef) return undefined
    draftGuardRef.current = { confirmDiscard: confirmDiscardDraft }
    return () => {
      if (draftGuardRef.current) draftGuardRef.current = null
    }
  })

  async function selectGroup(id) {
    if (id === groupFilter) return
    if (!(await confirmDiscardDraft())) return
    setGroupFilter(id)
    setGroupDetailsOpen(false)
    setEntry(null)
    setQueryInput('')
    setQuery('')
  }

  function toggleCollapsed(id) {
    setCollapsed((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  async function openEntry(id) {
    if (entry && entry.id === id) return
    if (!(await confirmDiscardDraft())) return
    setEditorDirty(false)
    setGroupDetailsOpen(false)
    setEntryLoading(true)
    setError(null)
    try {
      const res = stripOk(await post('get', { vault: vaultId, entryId: id }))
      setEntry(res)
    } catch (err) {
      handleError(err)
    } finally {
      setEntryLoading(false)
    }
  }

  function handleEntryChanged(updated, saveInfo) {
    setEditorDirty(false)
    setGroupDetailsOpen(false)
    setEntry(updated)
    setError(null)
    if (saveInfo) onVaultChange(saveInfo)
    void refreshTree()
    void fetchEntries(groupFilter, query)
  }

  function handleEntryDeleted(saveInfo) {
    setEditorDirty(false)
    setGroupDetailsOpen(false)
    setEntry(null)
    setError(null)
    if (saveInfo) onVaultChange(saveInfo)
    void refreshTree()
    void fetchEntries(groupFilter, query)
  }

  function handleGroupChanged(saveInfo) {
    setError(null)
    if (saveInfo) onVaultChange(saveInfo)
    void refreshTree()
    void fetchEntries(groupFilter, query)
  }

  function handleGroupDeleted(saveInfo, groupId) {
    setError(null)
    setGroupDetailsOpen(false)
    if (saveInfo) onVaultChange(saveInfo)
    if (groupId === groupFilter) {
      setGroupFilter('all')
      setQueryInput('')
      setQuery('')
      setEntry(null)
      void fetchEntries('all', '')
    } else {
      void fetchEntries(groupFilter, query)
    }
    void refreshTree()
  }

  function handleReloaded() {
    setEntry(null)
    setEditorDirty(false)
    setGroupDetailsOpen(false)
    setGroupFilter('all')
    setQueryInput('')
    setQuery('')
    setError(null)
    void fetchEntries('all', '')
  }

  async function saveNow(force = false) {
    setBusy(true)
    setError(null)
    try {
      const info = await saveVault(vaultId, { force })
      const after = getLocalFile(vaultId)
      onVaultChange(info)
      void refreshTree()
      void fetchEntries(groupFilter, query)
      notify(tt(after && after.needsDownload ? 'toolbar.savedHostOnlyToast' : 'toolbar.savedToast'))
    } catch (err) {
      handleError(err)
    } finally {
      setBusy(false)
    }
  }

  async function saveToDeviceNow() {
    if (busy) return
    setBusy(true)
    setError(null)
    try {
      if (!(await flushDraft())) return
      const result = await saveToDevice(vaultId)
      if (result && result.info) onVaultChange(result.info)
      void refreshTree()
      void fetchEntries(groupFilter, query)
      notify(tt('toolbar.deviceSavedToast'))
    } catch (err) {
      handleError(err)
    } finally {
      setBusy(false)
    }
  }

  async function downloadCopyNow() {
    if (busy) return
    setBusy(true)
    setError(null)
    try {
      if (!(await flushDraft())) return
      const result = await downloadVaultCopy(vaultId)
      if (result && result.info) onVaultChange(result.info)
      notify(tt('toolbar.downloadedToast', { name: result.fileName }))
    } catch (err) {
      handleError(err)
    } finally {
      setBusy(false)
    }
  }

  async function flushDraft() {
    if (entry && entrySaveRef.current) {
      return Boolean(await entrySaveRef.current())
    }
    if (!entry && selectedTreeNode && groupSaveRef.current && editorDirty) {
      return Boolean(await groupSaveRef.current())
    }
    return true
  }

  async function saveHeader() {
    if (busy) return
    if (entry && entrySaveRef.current) {
      await entrySaveRef.current()
      return
    }
    if (!entry && selectedTreeNode && groupSaveRef.current && editorDirty) {
      await groupSaveRef.current()
      return
    }
    await saveNow(false)
  }

  async function openSettings() {
    const wasDirty = editorDirty
    if (wasDirty && !(await confirmDiscardDraft())) return
    if (wasDirty) {
      setEntry(null)
      setEditorDirty(false)
      setGroupDetailsOpen(false)
      setGroupFilter('all')
      setQueryInput('')
      setQuery('')
    }
    setShowSettings(true)
  }

  async function leaveEntry() {
    if (!(await confirmDiscardDraft())) return
    setEntry(null)
    setGroupDetailsOpen(false)
  }

  async function leaveGroupDetails() {
    if (!(await confirmDiscardDraft())) return
    setGroupDetailsOpen(false)
  }

  async function lockNow() {
    if (!(await confirmDiscardDraft())) return
    const local = getLocalFile(vaultId)
    if (local && local.needsDownload) {
      const confirmed = await askConfirm({
        title: tt('toolbar.lock'),
        message: tt('toolbar.lockUnsavedToDeviceConfirm'),
        confirmLabel: tt('common.lock'),
        confirmTitle: tt('toolbar.lockUnsavedToDeviceLabel'),
        danger: true,
      })
      if (!confirmed) return
    }
    setBusy(true)
    try {
      await post('lock', { vault: vaultId })
      forgetLocalFile(vaultId)
      onLocked()
    } catch (err) {
      handleError(err)
      setBusy(false)
    }
  }

  const autoLockNow = useCallback(async () => {
    if (editorDirtyRef.current) return false
    try {
      await post('lock', { vault: vaultId })
      forgetLocalFile(vaultId)
      notify(tt('toolbar.lockedToast'))
      onLocked()
      return true
    } catch (err) {
      if (err && err.code === 'vault-locked') {
        forgetLocalFile(vaultId)
        onLocked()
        return true
      }
      lastActivityRef.current = Date.now()
      handleError(err)
      return false
    }
  }, [vaultId, notify, tt, onLocked, handleError])

  async function reloadFromDisk() {
    const confirmed = await askConfirm({
      title: tt('settings.reload'),
      message: tt('settings.confirmReload'),
      confirmLabel: tt('common.reload'),
      confirmTitle: tt('settings.reload'),
      danger: true,
    })
    if (!confirmed) return
    setBusy(true)
    setError(null)
    try {
      const info = (vault.temporary || getLocalFile(vaultId))
        ? await reloadVaultFromLocal(vaultId, { force: true })
        : stripOk(await post('reload', { vault: vaultId, force: true }))
      if (!info) return
      setEntry(null)
      onVaultChange(info)
      void refreshTree()
      void fetchEntries(groupFilter, query)
      notify(tt('settings.reloadSuccess'))
    } catch (err) {
      handleError(err)
    } finally {
      setBusy(false)
    }
  }

  async function createNewEntry() {
    if (!rootId || busy) return
    if (!(await confirmDiscardDraft())) return
    const targetGroup = selectedGroup && !selectedGroup.isRecycleBin ? selectedGroup.id : rootId
    setBusy(true)
    setError(null)
    try {
      const created = stripOk(await post('createEntry', {
        vault: vaultId,
        groupId: targetGroup,
        fields: { Title: tt('list.newTitle') },
      }))
      const saved = await saveVault(vaultId)
      setGroupDetailsOpen(false)
      setEntry(created)
      setQueryInput('')
      setQuery('')
      if (groupFilter !== targetGroup) setGroupFilter(targetGroup)
      onVaultChange(saved)
      void refreshTree()
      void fetchEntries(groupFilter === 'all' ? 'all' : targetGroup, '')
      notify(tt('entry.createSuccess'))
    } catch (err) {
      handleError(err)
    } finally {
      setBusy(false)
    }
  }

  async function createNewGroup() {
    if (!rootId || creatingGroup) return
    const name = newGroupName.trim()
    if (!name) {
      setNewGroupError(tt('group.nameRequired'))
      return
    }
    const parentId = selectedGroup && !selectedGroup.isRecycleBin ? selectedGroup.id : rootId
    setCreatingGroup(true)
    setNewGroupError('')
    try {
      const treeRes = stripOk(await post('createGroup', {
        vault: vaultId,
        parentId,
        name,
      }))
      const saved = await saveVault(vaultId)
      const previousIds = new Set(groups.map((group) => group.id))
      const created = (treeRes.groups || []).find((group) => !previousIds.has(group.id))
      setTree(treeRes.tree)
      setGroups(treeRes.groups || [])
      onVaultChange(saved)
      setNewGroupOpen(false)
      setNewGroupName('')
      setNewGroupError('')
      setGroupDetailsOpen(false)
      setEntry(null)
      setQueryInput('')
      setQuery('')
      if (created) {
        setGroupFilter(created.id)
        void fetchEntries(created.id, '')
      }
      void refreshTree()
      notify(tt('group.createSuccess', { name }))
    } catch (err) {
      if (err && err.code === 'vault-locked') handleError(err)
      else {
        setNewGroupError(describeError(tt, err))
        handleError(err)
      }
    } finally {
      setCreatingGroup(false)
    }
  }

  async function requestNewGroup() {
    if (!rootId || busy || isTrashFilter) return
    if (!(await confirmDiscardDraft())) return
    setNewGroupName('')
    setNewGroupError('')
    setNewGroupOpen(true)
  }

  const countLabel = total > entries.length
    ? tt('toolbar.filtered', { shown: entries.length, total })
    : tt('toolbar.entryCount', { count: total })
  const emptyTitle = query ? tt('list.emptySearch') : tt('list.empty')
  const emptyHint = query ? tt('toolbar.search') : tt('list.emptyHint')
  const searchPlaceholder = selectedGroup
    ? tt('toolbar.searchInGroup', {
        group: selectedGroup.isRecycleBin ? tt('tree.recycle') : (selectedGroup.name || tt('group.title')),
      })
    : tt('toolbar.search')

  const panelClass = `dsh-kdbx-app${entry
    ? ' dsh-kdbx-has-detail'
    : (groupDetailsOpen && selectedTreeNode ? ' dsh-kdbx-show-group-detail' : '')}`

  const vaultBanners = (
    <>
      {error ? (
        <div className="dsh-kdbx-banner dsh-kdbx-banner-error" role="alert">
          <Icon name="warning" size={15} />
          <span>{error.message}</span>
          {error.code === 'file-changed' ? (
            <>
              <button
                type="button"
                className="dsh-kdbx-btn dsh-kdbx-btn-small"
                disabled={busy}
                title={tt('toolbar.forceSave')}
                aria-label={tt('toolbar.forceSave')}
                onClick={() => void saveNow(true)}
              >
                {tt('common.overwrite')}
              </button>
              <button
                type="button"
                className="dsh-kdbx-btn dsh-kdbx-btn-small"
                disabled={busy}
                title={tt('toolbar.reload')}
                aria-label={tt('toolbar.reload')}
                onClick={() => void reloadFromDisk()}
              >
                {tt('common.reload')}
              </button>
            </>
          ) : null}
          <button
            type="button"
            className="dsh-kdbx-icon-btn"
            title={tt('common.dismiss')}
            aria-label={tt('common.dismiss')}
            onClick={() => setError(null)}
          >
            <Icon name="close" size={14} />
          </button>
        </div>
      ) : null}
      {localFile && localFile.lastError ? (
        <div className="dsh-kdbx-banner dsh-kdbx-banner-error" role="alert">
          <Icon name="warning" size={15} />
          <span>{describeError(tt, localFile.lastError)}</span>
          <button
            type="button"
            className="dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-btn-accent"
            disabled={busy}
            title={tt('toolbar.downloadCopy')}
            aria-label={tt('toolbar.downloadCopy')}
            onClick={() => void downloadCopyNow()}
          >
            {tt('common.download')}
          </button>
          <button
            type="button"
            className="dsh-kdbx-btn dsh-kdbx-btn-small"
            disabled={busy}
            title={tt('toolbar.saveToDevice')}
            aria-label={tt('toolbar.saveToDevice')}
            onClick={() => void saveToDeviceNow()}
          >
            {tt('common.export')}
          </button>
        </div>
      ) : localFile && localFile.needsDownload ? (
        <div className="dsh-kdbx-banner" role="status">
          <Icon name="info" size={15} />
          <span>{tt('toolbar.unsavedToDevice')}</span>
          <button
            type="button"
            className="dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-btn-accent"
            disabled={busy}
            title={tt('toolbar.saveToDevice')}
            aria-label={tt('toolbar.saveToDevice')}
            onClick={() => void saveToDeviceNow()}
          >
            {tt('common.export')}
          </button>
        </div>
      ) : null}
      {editorDirty ? (
        <div className="dsh-kdbx-banner" role="status">
          <Icon name="info" size={15} />
          <span>{tt('toolbar.unsavedBanner')}</span>
        </div>
      ) : null}
    </>
  )

  return (
    <>
      <AutoLockBar
        tt={tt}
        minutes={config?.autoLockMinutes}
        editorDirty={editorDirty}
        lastActivityRef={lastActivityRef}
        busy={busy}
        onLockNow={() => void lockNow()}
        onAutoLock={autoLockNow}
      />
      <div className={panelClass}>
        <aside className="dsh-kdbx-sidebar dsh-kdbx-filesidebar">
        {sidebarHeader}
      </aside>
      <aside className="dsh-kdbx-sidebar dsh-kdbx-entrysidebar">
        <div className="dsh-kdbx-mobile-banners">{vaultBanners}</div>
        <section className="dsh-kdbx-listpane" aria-label={tt('panel.title')}>
          <div className="dsh-kdbx-list-head">
            <select
              className="dsh-kdbx-input dsh-kdbx-mobile-groups"
              aria-label={tt('tree.selectGroup')}
              value={groupFilter}
              onChange={(event) => void selectGroup(event.target.value)}
            >
              <option value="all">{tt('tree.all')}</option>
              {groups.map((group) => (
                <option key={group.id} value={group.id}>
                  {`${'\u00A0'.repeat(Math.max(0, (group.depth || 0) * 2))}${group.isRecycleBin ? tt('tree.recycle') : (group.name || tt('group.title'))}`}
                </option>
              ))}
            </select>
            <div className="dsh-kdbx-search-wrap">
              <span className="dsh-kdbx-search-icon"><Icon name="search" size={15} /></span>
              <input
                className="dsh-kdbx-input dsh-kdbx-search"
                value={queryInput}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                onChange={(event) => setQueryInput(event.target.value)}
                spellCheck={false}
              />
            </div>
            <div className="dsh-kdbx-list-meta">
              <span className="dsh-kdbx-muted">{countLabel}</span>
              <div className="dsh-kdbx-list-actions">
                <button
                  type="button"
                  className="dsh-kdbx-btn dsh-kdbx-btn-small"
                  disabled={busy || !rootId || isTrashFilter}
                  title={tt('toolbar.newGroupHint')}
                  aria-label={tt('toolbar.newGroup')}
                  onClick={() => void requestNewGroup()}
                >
                  <Icon name="folder" size={13} /> {tt('common.new')}
                </button>
                {selectedGroup ? (
                  <button
                    type="button"
                    className="dsh-kdbx-btn dsh-kdbx-btn-small"
                    title={tt('group.edit')}
                    aria-label={tt('group.edit')}
                    onClick={() => setGroupDetailsOpen(true)}
                  >
                    <Icon name="settings" size={13} /> {tt('common.edit')}
                  </button>
                ) : null}
              </div>
            </div>
          </div>
          <div className="dsh-kdbx-list-scroll" aria-busy={listLoading}>
            {listLoading && entries.length === 0 ? (
              <Spinner label={tt('list.loading')} />
            ) : entries.length === 0 ? (
              <EmptyState icon={query ? 'search' : 'file'} title={emptyTitle} hint={emptyHint} />
            ) : entries.map((item) => {
              const title = entryDisplayTitle(tt, item)
              const subtitle = entryDisplaySubtitle(item, title)
              return (
                <button
                  type="button"
                  className="dsh-kdbx-entry-row"
                  key={item.id}
                  data-selected={entry && entry.id === item.id ? 'true' : undefined}
                  onClick={() => void openEntry(item.id)}
                >
                  <span className="dsh-kdbx-entry-avatar" aria-hidden="true">
                    {(title || '?').trim().charAt(0).toUpperCase() || '?'}
                  </span>
                  <span className="dsh-kdbx-entry-main">
                    <span className="dsh-kdbx-entry-title">{title}</span>
                    <span className="dsh-kdbx-entry-sub">{subtitle}</span>
                    {item.expired || item.hasTotp || item.attachmentCount > 0 ? (
                      <span className="dsh-kdbx-entry-badges">
                        {item.expired ? <span className="dsh-kdbx-badge dsh-kdbx-badge-warn">{tt('list.expired')}</span> : null}
                        {item.hasTotp ? <span className="dsh-kdbx-badge dsh-kdbx-badge-accent">{tt('list.totp')}</span> : null}
                        {item.attachmentCount > 0 ? (
                          <span className="dsh-kdbx-badge">
                            {tt('list.attachment', { count: item.attachmentCount })}
                          </span>
                        ) : null}
                      </span>
                    ) : null}
                  </span>
                </button>
              )
            })}
          </div>
        </section>
      </aside>

      <main className="dsh-kdbx-main">
        <div className="dsh-kdbx-mainbar">
          <div className="dsh-kdbx-mainbar-info">
            <div className="dsh-kdbx-mainbar-title" title={vault.name || vault.fileName}>
              <span>{vault.name || vault.fileName || tt('panel.title')}</span>
              {vault.dirty || editorDirty ? <span className="dsh-kdbx-status-dot">{tt('toolbar.unsaved')}</span> : null}
              {localFile && localFile.needsDownload ? <span className="dsh-kdbx-status-dot dsh-kdbx-status-dot-accent">{tt('local.pending')}</span> : null}
            </div>
            <div
              className="dsh-kdbx-mainbar-path"
              title={vault.temporary ? (localFile?.fileName || vault.fileName) : vault.path}
            >
              {vault.temporary
                ? `${localFile?.fileName || vault.fileName || ''} · ${localFile?.handle ? tt('local.deviceFile') : tt('toolbar.browserCopy')}`
                : vault.path}
            </div>
          </div>
          <div className="dsh-kdbx-mainbar-actions">
            <div className="dsh-kdbx-mainbar-tools">
              <button
                type="button"
                className="dsh-kdbx-btn dsh-kdbx-btn-primary"
                disabled={busy || (!vault.dirty && !editorDirty)}
                title={vault.temporary && localFile && !localFile.handle ? tt('toolbar.saveTempTitle') : tt('toolbar.save')}
                onClick={() => void saveHeader()}
              >
                {busy ? <Spinner label={tt('toolbar.saving')} /> : <><Icon name="save" size={14} /> {tt('toolbar.save')}</>}
              </button>
              {vault.temporary && localFile && !localFile.handle ? (
                <button
                  type="button"
                  className="dsh-kdbx-btn dsh-kdbx-btn-accent"
                  title={tt('toolbar.saveToDevice')}
                  aria-label={tt('toolbar.saveToDevice')}
                  disabled={busy}
                  onClick={() => void saveToDeviceNow()}
                >
                  <Icon name="download" size={14} /> {tt('common.export')}
                </button>
              ) : null}
              <button
                type="button"
                className="dsh-kdbx-btn"
                title={tt('toolbar.generator')}
                aria-label={tt('toolbar.generator')}
                onClick={() => setGenerator({ onUse: null })}
              >
                <Icon name="refresh" size={14} />
                <span className="dsh-kdbx-suppress-mobile">{tt('common.generate')}</span>
              </button>
              <button
                type="button"
                className="dsh-kdbx-btn"
                title={tt('toolbar.settings')}
                aria-label={tt('toolbar.settings')}
                onClick={() => void openSettings()}
              >
                <Icon name="settings" size={14} />
                <span className="dsh-kdbx-suppress-mobile">{tt('common.settings')}</span>
              </button>
            </div>
            <div className="dsh-kdbx-mainbar-entry-actions">
              <button
                type="button"
                className="dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-mainbar-add"
                disabled={busy || !rootId || isTrashFilter}
                title={tt('toolbar.newEntryHint')}
                onClick={() => void createNewEntry()}
              >
                <Icon name="plus" size={13} /> {tt('entry.addAction')}
              </button>
              <button
                type="button"
                className="dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-btn-danger"
                disabled={busy || !entry || entryLoading}
                title={tt('entry.delete')}
                onClick={() => void entryDeleteRef.current?.()}
              >
                <Icon name="trash" size={13} /> {tt('entry.removeAction')}
              </button>
            </div>
          </div>
        </div>

        {vaultBanners}

        <section className="dsh-kdbx-detail" aria-label={entry ? entryDisplayTitle(tt, entry) : tt('group.title')}>
          {entryLoading && !entry ? (
            <EmptyState icon="key" title={tt('common.loading')} />
          ) : entry ? (
            <EntryEditor
              key={entry.id}
              tt={tt}
              vault={vault}
              entry={entry}
              groups={groups}
              recycleId={recycleId}
              recycleAvailable={recycleAvailable}
              onChanged={handleEntryChanged}
              onDeleted={handleEntryDeleted}
              notify={notify}
              onOpenGenerator={(callback) => setGenerator({ onUse: callback })}
              onError={handleError}
              onBackToList={() => void leaveEntry()}
              onDirtyChange={setEditorDirty}
              saveRef={entrySaveRef}
              deleteRef={entryDeleteRef}
            />
          ) : selectedTreeNode && (!narrow || groupDetailsOpen) ? (
            <GroupDetails
              key={selectedTreeNode.id}
              tt={tt}
              vault={vault}
              group={selectedTreeNode}
              groups={groups}
              recycleId={recycleId}
              recycleAvailable={recycleAvailable}
              onChanged={handleGroupChanged}
              onDeleted={handleGroupDeleted}
              notify={notify}
              onError={handleError}
              onBackToList={() => void leaveGroupDetails()}
              onDirtyChange={setEditorDirty}
              saveRef={groupSaveRef}
            />
          ) : (
            <EmptyState
              icon="key"
              title={tt('list.noSelection')}
              hint={groupFilter === 'all' ? tt('list.noSelectionHint') : tt('list.groupHint')}
            />
          )}
        </section>
      </main>

      {newGroupOpen ? (
        <Modal
          title={tt('toolbar.newGroup')}
          onClose={() => setNewGroupOpen(false)}
          tt={tt}
          footer={(
            <>
              <button type="button" className="dsh-kdbx-btn" onClick={() => setNewGroupOpen(false)}>
                {tt('common.cancel')}
              </button>
              <button
                type="button"
                className="dsh-kdbx-btn dsh-kdbx-btn-primary"
                disabled={creatingGroup}
                onClick={() => void createNewGroup()}
              >
                {creatingGroup ? <Spinner label={tt('common.saving')} /> : tt('common.add')}
              </button>
            </>
          )}
        >
          {newGroupError ? <div className="dsh-kdbx-inline-error" role="alert">{newGroupError}</div> : null}
          <Field label={tt('common.name')}>
            <input
              className="dsh-kdbx-input"
              data-autofocus
              value={newGroupName}
              onChange={(event) => {
                setNewGroupName(event.target.value)
                if (newGroupError) setNewGroupError('')
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault()
                  void createNewGroup()
                }
              }}
              autoComplete="off"
            />
          </Field>
        </Modal>
      ) : null}

      {generator !== null ? (
        <GeneratorDialog
          tt={tt}
          notify={notify}
          onUse={generator.onUse || undefined}
          onClose={() => setGenerator(null)}
        />
      ) : null}

      {showSettings ? (
        <VaultSettingsDialog
          tt={tt}
          vault={vault}
          config={config}
          onQueueDownload={onQueueDownload}
          notify={notify}
          onError={handleError}
          onChanged={handleGroupChanged}
          onReloaded={handleReloaded}
          onClose={() => setShowSettings(false)}
        />
      ) : null}

        {confirmDialog}
      </div>
    </>
  )
}

function KdbxApp({ tt }) {
  const [booting, setBooting] = useState(true)
  const [bootError, setBootError] = useState('')
  const [config, setConfig] = useState({})
  const [openVaults, setOpenVaults] = useState([])
  const [vault, setVault] = useState(null)
  const [unlockError, setUnlockError] = useState('')
  const [toast, setToast] = useState('')
  const [downloadQueue, setDownloadQueue] = useState([])
  const [downloadError, setDownloadError] = useState('')
  const [downloadBusy, setDownloadBusy] = useState(false)
  const [pendingFile, setPendingFile] = useState(null)
  const [pendingHostTarget, setPendingHostTarget] = useState(null)
  const [recents, setRecents] = useState([])
  const [workspaceFiles, setWorkspaceFiles] = useState([])
  const [workspaceRoot, setWorkspaceRoot] = useState('')
  const [workspaceLoading, setWorkspaceLoading] = useState(false)
  const [workspaceError, setWorkspaceError] = useState('')
  const [hiddenPaths, setHiddenPaths] = useState(() => new Set(loadHiddenFiles()))
  const [uploading, setUploading] = useState(false)
  const [switching, setSwitching] = useState(false)
  const [showCreate, setShowCreate] = useState(false)
  const [showPluginSettings, setShowPluginSettings] = useState(false)
  const [fileMenu, setFileMenu] = useState(null)
  const [mobileFilesOpen, setMobileFilesOpen] = useState(false)
  const [askConfirm, confirmDialog] = useConfirm(tt)
  const toastTimer = useRef(null)
  const draftGuardRef = useRef(null)
  const vaultRef = useRef(null)
  const selectionTokenRef = useRef(0)
  vaultRef.current = vault

  const notify = useCallback((message) => {
    if (!message) return
    setToast(message)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2600)
  }, [])

  const queueDownload = useCallback((item) => {
    if (!item || typeof item.dataBase64 !== 'string') return
    setDownloadQueue((current) => [...current, item])
  }, [])

  const rememberTempVault = useCallback((info) => {
    if (!info || !info.temporary) return
    if (getLocalFile(info.id)) return
    registerLocalFile(info.id, { fileName: info.fileName, handle: null, needsDownload: Boolean(info.dirty) })
  }, [])

  useEffect(() => () => {
    if (toastTimer.current) clearTimeout(toastTimer.current)
  }, [])

  useEffect(() => {
    if (!mobileFilesOpen) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setMobileFilesOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileFilesOpen])

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined
    const query = window.matchMedia('(max-width: 1150px)')
    const onChange = () => {
      if (!query.matches) setMobileFilesOpen(false)
    }
    query.addEventListener?.('change', onChange)
    return () => query.removeEventListener?.('change', onChange)
  }, [])

  const loadStatus = useCallback(async () => {
    const res = stripOk(await post('status'))
    let currentConfig = res.config || {}
    const savedAutoLock = loadAutoLockSetting()
    if (savedAutoLock !== null && currentConfig.autoLockMinutes !== savedAutoLock) {
      try {
        const updated = stripOk(await post('updateSettings', { autoLockMinutes: savedAutoLock }))
        if (updated && updated.config) currentConfig = updated.config
      } catch {
        // Keep the Host configuration when the saved page preference cannot be applied.
      }
    }
    setConfig(currentConfig)
    setOpenVaults(res.vaults || [])
    if (currentConfig.workspacesRoot) setWorkspaceRoot(currentConfig.workspacesRoot)
    return { ...res, config: currentConfig }
  }, [])

  const loadWorkspaceFiles = useCallback(async () => {
    setWorkspaceLoading(true)
    try {
      const res = stripOk(await post('listWorkspaceVaults'))
      setWorkspaceFiles(res.files || [])
      if (res.root) setWorkspaceRoot(res.root)
      setWorkspaceError('')
      return res
    } catch (err) {
      setWorkspaceError(describeError(tt, err))
      return null
    } finally {
      setWorkspaceLoading(false)
    }
  }, [tt])

  const refreshRecents = useCallback(() => {
    loadRecents().then(setRecents).catch(() => {})
  }, [])

  useEffect(() => {
    const onFocus = () => { void loadWorkspaceFiles() }
    window.addEventListener('focus', onFocus)
    return () => window.removeEventListener('focus', onFocus)
  }, [loadWorkspaceFiles])

  useEffect(() => {
    if (!fileMenu) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setFileMenu(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [fileMenu])

  useEffect(() => {
    let alive = true
    ;(async () => {
      try {
        const [res, listed] = await Promise.all([loadStatus(), loadWorkspaceFiles()])
        if (!alive) return
        const vaults = res.vaults || []
        if (vaults.length > 0) {
          const first = vaults[vaults.length - 1]
          rememberTempVault(first)
          setVault(first)
        } else {
          const files = (listed && listed.files) || []
          const hidden = new Set(loadHiddenFiles())
          const firstFile = files.find((file) => !hidden.has(file.path) && file.source === 'workspaces')
            || files.find((file) => !hidden.has(file.path))
          if (firstFile) {
            setPendingHostTarget({ path: firstFile.path, fileName: firstFile.fileName, keyFile: null })
          }
        }
      } catch (err) {
        if (alive) setBootError(describeError(tt, err))
      } finally {
        if (alive) setBooting(false)
      }
    })()
    refreshRecents()
    return () => { alive = false }
  }, [loadStatus, loadWorkspaceFiles, refreshRecents, tt, rememberTempVault])

  const handleOpened = useCallback((info) => {
    rememberTempVault(info)
    setVault(info)
    setShowCreate(false)
    setUnlockError('')
    setPendingFile(null)
    setPendingHostTarget(null)
    setOpenVaults((current) => {
      const others = current.filter((item) => item.id !== info.id)
      return [...others, info]
    })
    refreshRecents()
    void loadWorkspaceFiles()
  }, [rememberTempVault, refreshRecents, loadWorkspaceFiles])

  const handleAdopt = useCallback((info) => {
    if (info && info.temporary) rememberTempVault(info)
    else if (info && info.id) forgetLocalFile(info.id)
    setVault(info)
    setShowCreate(false)
    setUnlockError('')
    setPendingFile(null)
    setPendingHostTarget(null)
  }, [rememberTempVault])

  const handleLocked = useCallback((message) => {
    const locked = vaultRef.current
    setVault(null)
    setShowCreate(false)
    setUnlockError(typeof message === 'string' ? message : '')
    if (locked && !locked.temporary && locked.path) {
      setPendingFile(null)
      setPendingHostTarget({
        path: locked.path,
        fileName: locked.fileName || fileNameOf(locked.path),
        keyFile: locked.keyFile?.path || null,
      })
    } else {
      setPendingHostTarget(null)
      setPendingFile(null)
    }
    void loadStatus().catch(() => {})
    void loadWorkspaceFiles()
  }, [loadStatus, loadWorkspaceFiles])

  const handleVaultChange = useCallback((info) => {
    setVault((current) => (current ? { ...current, ...info } : info))
  }, [])

  const confirmLeaveCurrent = useCallback(async () => {
    const guard = draftGuardRef.current
    if (guard && typeof guard.confirmDiscard === 'function') {
      return Boolean(await guard.confirmDiscard())
    }
    return true
  }, [])

  const allOpenVaults = useMemo(() => {
    const list = [...openVaults]
    if (vault && !list.some((item) => item.id === vault.id)) list.push(vault)
    return list
  }, [openVaults, vault])

  const visibleFiles = useMemo(
    () => workspaceFiles.filter((file) => !hiddenPaths.has(file.path)),
    [workspaceFiles, hiddenPaths],
  )

  async function activateOpenVault(match) {
    if (vault && match.id === vault.id) return
    if (!(await confirmLeaveCurrent())) return
    handleAdopt(match)
  }

  async function openHostTarget(target, recentId) {
    if (!(await confirmLeaveCurrent())) return false
    const token = ++selectionTokenRef.current
    setShowCreate(false)
    setUnlockError('')
    setPendingFile(null)
    setPendingHostTarget({
      path: target.path,
      fileName: target.fileName || fileNameOf(target.path),
      keyFile: target.keyFile || null,
      recentId,
    })
    setVault(null)
    void loadStatus().then((res) => {
      if (selectionTokenRef.current !== token || vaultRef.current) return
      const openMatch = (res.vaults || []).find((item) => item.path === target.path)
      if (!openMatch) return
      setPendingHostTarget(null)
      setPendingFile(null)
      setVault(openMatch)
      setUnlockError('')
    }).catch(() => {})
    return true
  }

  async function handleSelectValue(value) {
    if (!value || value === 'local') return
    setShowCreate(false)
    selectionTokenRef.current += 1
    if (value.startsWith('open:')) {
      const id = value.slice(5)
      const match = allOpenVaults.find((item) => item.id === id)
      if (match) await activateOpenVault(match)
      return
    }
    if (value.startsWith('host:')) {
      const path = value.slice(5)
      const openMatch = allOpenVaults.find((item) => item.path === path)
      if (openMatch) {
        await activateOpenVault(openMatch)
        return
      }
      const meta = workspaceFiles.find((file) => file.path === path)
        || (pendingHostTarget && pendingHostTarget.path === path ? pendingHostTarget : null)
      await openHostTarget({
        path,
        fileName: meta?.fileName || fileNameOf(path),
        keyFile: meta?.keyFile || null,
      })
      return
    }
    if (value.startsWith('recent:')) {
      const id = value.slice(7)
      const item = recents.find((entry) => entry.id === id)
      if (!item) return
      const openMatch = findOpenVaultForRecent(allOpenVaults, item)
      if (openMatch) {
        await activateOpenVault(openMatch)
        return
      }
      if (item.hostPath) {
        await openHostTarget({
          path: item.hostPath,
          fileName: item.fileName,
          keyFile: item.hostKeyFile || null,
        }, item.id)
        return
      }
      if (!(await confirmLeaveCurrent())) return
      setSwitching(true)
      setUnlockError('')
      try {
        const { picked, handleCleared } = await resolveRecentFile(item, tt)
        if (handleCleared) {
          setRecents((current) => current.map((entry) => (
            entry.id === item.id ? { ...entry, handle: null } : entry
          )))
        }
        if (!picked) return
        const limit = Number(config && config.maxUploadBytes) || 0
        if (limit && picked.file.size > limit) {
          setUnlockError(tt('errors.uploadTooLarge', { limit: formatBytes(limit) }))
          return
        }
        setPendingHostTarget(null)
        setPendingFile(picked)
        setVault(null)
      } catch (err) {
        setUnlockError(describeError(tt, err))
      } finally {
        setSwitching(false)
      }
    }
  }

  async function handleUpload() {
    if (uploading) return
    setUploading(true)
    try {
      const selected = await pickLocalFile({
        description: tt('local.kdbxDescription'),
        extensions: ['.kdbx'],
      })
      if (!selected) return
      const limit = Number(config && config.maxUploadBytes) || 0
      if (limit && selected.file.size > limit) {
        notify(tt('errors.uploadTooLarge', { limit: formatBytes(limit) }))
        return
      }
      const dataBase64 = await readFileBase64(selected.file)
      const res = stripOk(await post('uploadVault', {
        fileName: selected.fileName,
        dataBase64,
      }))
      const file = res.file
      if (!file || !file.path) throw new Error('Upload did not return a file path')
      setHiddenPaths((current) => {
        if (!current.has(file.path)) return current
        const next = new Set(current)
        next.delete(file.path)
        saveHiddenFiles([...next])
        return next
      })
      await loadWorkspaceFiles()
      notify(tt('files.uploaded', { name: file.fileName }))
      await openHostTarget({ path: file.path, fileName: file.fileName, keyFile: null })
    } catch (err) {
      notify(describeError(tt, err))
    } finally {
      setUploading(false)
    }
  }

  async function handleNewVault() {
    if (!(await confirmLeaveCurrent())) return
    selectionTokenRef.current += 1
    setShowCreate(true)
    setUnlockError('')
    setPendingFile(null)
    setPendingHostTarget(null)
    setVault(null)
    void loadStatus().catch(() => {})
  }

  function openFileMenuAt(event, file) {
    event.preventDefault()
    event.stopPropagation()
    const isContext = event.type === 'contextmenu'
    const menuWidth = 184
    const menuHeight = 92
    let x
    let y
    if (isContext) {
      x = event.clientX
      y = event.clientY
    } else {
      const rect = event.currentTarget.getBoundingClientRect()
      x = rect.right - menuWidth
      y = rect.bottom + 4
    }
    if (typeof window !== 'undefined') {
      x = Math.max(8, Math.min(x, window.innerWidth - menuWidth - 8))
      y = Math.max(8, Math.min(y, window.innerHeight - menuHeight - 8))
    }
    setFileMenu({ file, x, y })
  }

  async function removeVaultFile(file) {
    setFileMenu(null)
    const confirmed = await askConfirm({
      title: tt('files.deleteTitle'),
      message: tt('files.deleteConfirm', { name: file.fileName }),
      confirmLabel: tt('common.delete'),
      confirmTitle: tt('files.deleteFile'),
      danger: true,
    })
    if (!confirmed) return
    try {
      await post('deleteVaultFile', { path: file.path })
      if (vaultRef.current && vaultRef.current.path === file.path) {
        selectionTokenRef.current += 1
        setVault(null)
        setPendingHostTarget(null)
        setPendingFile(null)
        setUnlockError('')
        setShowCreate(false)
      }
      setOpenVaults((current) => current.filter((item) => item.path !== file.path))
      setHiddenPaths((current) => {
        if (!current.has(file.path)) return current
        const next = new Set(current)
        next.delete(file.path)
        saveHiddenFiles([...next])
        return next
      })
      await loadWorkspaceFiles()
      await loadStatus().catch(() => {})
      notify(tt('files.deleted', { name: file.fileName }))
    } catch (err) {
      notify(describeError(tt, err))
    }
  }

  function hideWorkspaceFile(path) {
    setHiddenPaths((current) => {
      if (current.has(path)) return current
      const next = new Set(current)
      next.add(path)
      saveHiddenFiles([...next])
      return next
    })
  }

  function restoreHiddenFiles() {
    setHiddenPaths(new Set(saveHiddenFiles([])))
  }

  const downloadPrompt = downloadQueue[0] || null

  async function confirmDownloadPrompt() {
    if (!downloadPrompt || downloadBusy) return
    setDownloadBusy(true)
    setDownloadError('')
    try {
      downloadBase64(downloadPrompt.fileName, downloadPrompt.dataBase64)
      if (downloadPrompt.vaultId) {
        updateLocalFile(downloadPrompt.vaultId, {
          fileName: downloadPrompt.fileName,
          needsDownload: false,
          lastError: null,
          lastSyncedAt: Date.now(),
        })
      }
      if (typeof downloadPrompt.onSaved === 'function') downloadPrompt.onSaved()
      notify(tt('download.savedToast', { name: downloadPrompt.fileName }))
      setDownloadQueue((current) => current.slice(1))
    } catch (err) {
      setDownloadError(describeError(tt, err))
    } finally {
      setDownloadBusy(false)
    }
  }

  function dismissDownloadPrompt() {
    if (downloadBusy) return
    setDownloadError('')
    setDownloadQueue((current) => current.slice(1))
  }

  if (booting) {
    return (
      <div className="dsh-kdbx-shell">
        <style>{STYLES}</style>
        <div className="dsh-kdbx-panel">
          <EmptyState icon="shield" title={tt('common.loading')} />
        </div>
      </div>
    )
  }

  if (bootError) {
    return (
      <div className="dsh-kdbx-shell">
        <style>{STYLES}</style>
        <div className="dsh-kdbx-panel">
          <EmptyState icon="warning" title={tt('common.error')} hint={bootError} />
          <div className="dsh-kdbx-detail-footer">
            <button
              type="button"
              className="dsh-kdbx-btn dsh-kdbx-btn-primary"
              onClick={() => {
                setBootError('')
                setBooting(true)
                Promise.all([loadStatus(), loadWorkspaceFiles()])
                  .catch((err) => setBootError(describeError(tt, err)))
                  .finally(() => setBooting(false))
              }}
            >
              {tt('common.retry')}
            </button>
          </div>
        </div>
      </div>
    )
  }

  const fileSidebar = (
    <>
      <div className="dsh-kdbx-sidebar-head">
        <span className="dsh-kdbx-sidebar-head-title">{tt('files.title')}</span>
        <span className="dsh-kdbx-sidebar-head-path" title={workspaceRoot}>{workspaceRoot}</span>
        {workspaceError ? <div className="dsh-kdbx-workspace-empty" role="alert">{workspaceError}</div> : null}
      </div>
      <div className="dsh-kdbx-filelist" aria-label={tt('files.title')}>
        {workspaceLoading && workspaceFiles.length === 0 ? (
          <div className="dsh-kdbx-workspace-empty">{tt('files.loading')}</div>
        ) : visibleFiles.length === 0 && workspaceFiles.length > 0 ? (
          <div className="dsh-kdbx-filelist-empty">
            <span>{tt('files.allHidden')}</span>
            <button
              type="button"
              className="dsh-kdbx-btn dsh-kdbx-btn-small"
              title={tt('files.restoreTitle', { count: hiddenPaths.size })}
              aria-label={tt('files.restoreTitle', { count: hiddenPaths.size })}
              onClick={restoreHiddenFiles}
            >
              {tt('files.restore')}
            </button>
          </div>
        ) : visibleFiles.length === 0 ? (
          <div className="dsh-kdbx-workspace-empty">{tt('files.empty')}</div>
        ) : visibleFiles.map((file) => {
          const open = allOpenVaults.find((item) => item.path === file.path)
          const current = Boolean(
            (vault && vault.path === file.path)
            || (pendingHostTarget && pendingHostTarget.path === file.path),
          )
          const label = file.source === 'plugin'
            ? `${file.fileName} · ${tt('files.plugin')}`
            : (file.relative || file.fileName)
          return (
            <div
              className="dsh-kdbx-file-rowwrap"
              data-current={current ? 'true' : undefined}
              key={file.path}
              onContextMenu={(event) => openFileMenuAt(event, file)}
            >
              <button
                type="button"
                className="dsh-kdbx-file-row"
                title={file.path}
                onClick={() => {
                  setMobileFilesOpen(false)
                  void handleSelectValue(open ? `open:${open.id}` : `host:${file.path}`)
                }}
              >
                <Icon name={open ? 'unlock' : 'file'} size={13} />
                <span className="dsh-kdbx-file-row-name">{label}</span>
              </button>
              <button
                type="button"
                className="dsh-kdbx-file-row-menu"
                title={tt('files.moreActions')}
                aria-label={`${tt('files.moreActions')} ${file.fileName}`}
                aria-haspopup="menu"
                aria-expanded={fileMenu && fileMenu.file.path === file.path ? 'true' : undefined}
                onClick={(event) => openFileMenuAt(event, file)}
              >
                <Icon name="more" size={14} />
              </button>
            </div>
          )
        })}
      </div>
    </>
  )

  return (
    <div className="dsh-kdbx-shell">
      <style>{STYLES}</style>
      <div className="dsh-kdbx-panel">
        <header className="dsh-kdbx-globalbar">
          <div className="dsh-kdbx-global-heading">
            <span className="dsh-kdbx-global-icon" aria-hidden="true"><Icon name="shield" size={18} /></span>
            <span className="dsh-kdbx-global-title">{tt('panel.title')}</span>
          </div>
          <div className="dsh-kdbx-global-actions">
            <button
              type="button"
              className="dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-mobile-only dsh-kdbx-mobile-files-toggle"
              title={tt('files.menuTitle')}
              aria-label={tt('files.menuTitle')}
              aria-expanded={mobileFilesOpen ? 'true' : 'false'}
              aria-controls="dsh-kdbx-mobile-files"
              onClick={() => setMobileFilesOpen((open) => !open)}
            >
              <Icon name="folder" size={12} /> {tt('files.menu')}
            </button>
            <button
              type="button"
              className="dsh-kdbx-btn dsh-kdbx-btn-small"
              title={tt('files.refreshTitle', { root: workspaceRoot })}
              disabled={workspaceLoading}
              onClick={() => void loadWorkspaceFiles()}
            >
              <Icon name="refresh" size={12} /> {tt('files.discover')}
            </button>
            <button
              type="button"
              className="dsh-kdbx-btn dsh-kdbx-btn-small"
              disabled={uploading}
              title={tt('files.uploadTitle')}
              aria-label={tt('files.uploadTitle')}
              onClick={() => void handleUpload()}
            >
              {uploading
                ? <Spinner label={tt('files.uploading')} />
                : <><Icon name="upload" size={12} /> {tt('files.upload')}</>}
            </button>
            {hiddenPaths.size > 0 ? (
              <button
                type="button"
                className="dsh-kdbx-btn dsh-kdbx-btn-small"
                title={tt('files.restoreTitle', { count: hiddenPaths.size })}
                aria-label={tt('files.restoreTitle', { count: hiddenPaths.size })}
                onClick={restoreHiddenFiles}
              >
                {tt('files.restore')}
              </button>
            ) : null}
            <button
              type="button"
              className="dsh-kdbx-btn dsh-kdbx-btn-small"
              title={tt('settings.pluginTitle')}
              aria-label={tt('settings.pluginTitle')}
              onClick={() => setShowPluginSettings(true)}
            >
              <Icon name="settings" size={12} /> {tt('common.settings')}
            </button>
            <button
              type="button"
              className="dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-global-newvault"
              title={tt('panel.newVaultAction')}
              aria-label={tt('panel.newVaultAction')}
              onClick={() => void handleNewVault()}
            >
              <Icon name="plus" size={12} /> {tt('common.new')}
            </button>
          </div>
        </header>
        {vault ? (
          <VaultWorkspace
            key={vault.id}
            tt={tt}
            vault={vault}
            config={config}
            onVaultChange={handleVaultChange}
            onLocked={handleLocked}
            onQueueDownload={queueDownload}
            notify={notify}
            draftGuardRef={draftGuardRef}
            sidebarHeader={fileSidebar}
          />
        ) : (
          <div className="dsh-kdbx-app dsh-kdbx-locked">
            <aside className="dsh-kdbx-sidebar dsh-kdbx-filesidebar">
              {fileSidebar}
            </aside>
            <aside className="dsh-kdbx-sidebar dsh-kdbx-entrysidebar">
              <EmptyState icon="key" title={tt('panel.unlockTitle')} hint={tt('files.chooseHint')} />
            </aside>
            <main className="dsh-kdbx-main">
              <UnlockView
                tt={tt}
                config={config}
                initialError={unlockError}
                initialLocalFile={pendingFile}
                initialHostTarget={pendingHostTarget}
                createMode={showCreate}
                onOpened={handleOpened}
              />
            </main>
          </div>
        )}
        {mobileFilesOpen ? (
          <div
            className="dsh-kdbx-mobile-drawer-layer"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setMobileFilesOpen(false)
            }}
          >
            <aside
              id="dsh-kdbx-mobile-files"
              className="dsh-kdbx-mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={tt('files.title')}
            >
              <div className="dsh-kdbx-mobile-drawer-head">
                <strong>{tt('files.menu')}</strong>
                <button
                  type="button"
                  className="dsh-kdbx-btn dsh-kdbx-btn-small"
                  title={tt('common.close')}
                  aria-label={tt('common.close')}
                  onClick={() => setMobileFilesOpen(false)}
                >
                  <Icon name="close" size={14} /> {tt('common.close')}
                </button>
              </div>
              <div className="dsh-kdbx-mobile-drawer-body">{fileSidebar}</div>
            </aside>
          </div>
        ) : null}
        {downloadPrompt ? (
          <Modal
            title={tt('download.title')}
            onClose={dismissDownloadPrompt}
            tt={tt}
            footer={(
              <>
                <button type="button" className="dsh-kdbx-btn" disabled={downloadBusy} onClick={dismissDownloadPrompt}>
                  {tt('download.close')}
                </button>
                <button
                  type="button"
                  className="dsh-kdbx-btn dsh-kdbx-btn-primary"
                  disabled={downloadBusy}
                  title={tt('download.save')}
                  aria-label={tt('download.save')}
                  onClick={() => void confirmDownloadPrompt()}
                >
                  {downloadBusy ? <Spinner label={tt('common.saving')} /> : tt('common.save')}
                </button>
              </>
            )}
          >
            {downloadError ? <div className="dsh-kdbx-inline-error" role="alert">{downloadError}</div> : null}
            <p className="dsh-kdbx-confirm-text">
              {downloadPrompt.message || tt('download.vaultHint', { name: downloadPrompt.fileName })}
            </p>
            <div className="dsh-kdbx-file-card">
              <span className="dsh-kdbx-file-icon"><Icon name="download" size={17} /></span>
              <div className="dsh-kdbx-file-meta">
                <strong>{downloadPrompt.fileName}</strong>
                <span>{tt('local.deviceFile')}</span>
              </div>
            </div>
          </Modal>
        ) : null}
        {showPluginSettings ? (
          <PluginSettingsDialog
            tt={tt}
            config={config}
            onConfigChange={setConfig}
            notify={notify}
            onClose={() => setShowPluginSettings(false)}
          />
        ) : null}
        {fileMenu ? (
          <div
            className="dsh-kdbx-menu-layer"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setFileMenu(null)
            }}
            onContextMenu={(event) => {
              event.preventDefault()
              setFileMenu(null)
            }}
          >
            <div className="dsh-kdbx-menu" role="menu" style={{ left: fileMenu.x, top: fileMenu.y }}>
              <button
                type="button"
                role="menuitem"
                className="dsh-kdbx-menu-item"
                title={tt('files.remove')}
                aria-label={tt('files.remove')}
                onClick={() => {
                  hideWorkspaceFile(fileMenu.file.path)
                  setFileMenu(null)
                }}
              >
                <Icon name="close" size={14} />
                <span>{tt('files.removeShort')}</span>
              </button>
              <button
                type="button"
                role="menuitem"
                className="dsh-kdbx-menu-item"
                data-danger="true"
                title={tt('files.deleteFile')}
                aria-label={tt('files.deleteFile')}
                onClick={() => void removeVaultFile(fileMenu.file)}
              >
                <Icon name="trash" size={14} />
                <span>{tt('common.delete')}</span>
              </button>
            </div>
          </div>
        ) : null}
        {confirmDialog}
        <Toast message={toast} />
      </div>
    </div>
  )
}

export const name = 'dsh-kdbx'
export const inject = ['slots', 'locale']

export function apply(ctx) {
  ctx.effect(() => ctx.locale.register(NS, { zh: ZH, en: EN }), 'dsh-kdbx: dictionaries')
  const bound = ctx.locale.bind(NS)
  const tt = makeT(bound)

  ctx.effect(
    () => ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
      name: 'sidebar.panellist',
      id: 'dsh-kdbx',
      order: 22,
      label: () => bound('panel.title'),
      locale: NS,
    }, ({ size }) => <Icon name="key" size={typeof size === 'number' ? size : 16} />)),
    'dsh-kdbx: sidebar entry',
  )

  ctx.effect(
    () => ctx.slots.inject('main', () => ctx.slots.register({
      name: 'main',
      key: 'dsh-kdbx',
      locale: NS,
    }, () => <KdbxApp tt={tt} />)),
    'dsh-kdbx: main panel',
  )
}
