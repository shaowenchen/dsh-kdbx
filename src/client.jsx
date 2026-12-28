import * as React from 'react'
import {
  agentAccessSummary,
  describeError,
  downloadBase64,
  entryDisplaySubtitle,
  entryDisplayTitle,
  findTreeNode,
  formatBytes,
  formatDateTime,
  makeT,
  post,
  stripOk,
} from './api.js'
import {
  canSaveWithHandle,
  downloadVaultCopy,
  forgetLocalFile,
  getLocalFile,
  openStoredHandle,
  pickLocalFile,
  pickLocalSave,
  readFileBase64,
  registerLocalFile,
  reloadVaultFromLocal,
  saveToDevice,
  saveVault,
  syncVaultAfterHostSave,
  updateLocalFile,
  useLocalFile,
  writeHandle,
} from './browser-files.js'
import { clearRecents, forgetRecentHandle, loadRecents, recordRecent, removeRecent } from './recents.js'
import { EntryEditor, GeneratorDialog, GroupDetails, VaultSettingsDialog } from './editors.jsx'
import { EN, ZH } from './i18n.js'
import { STYLES } from './styles.js'
import {
  EmptyState,
  Field,
  FileChoice,
  Icon,
  IconButton,
  IconToolButton,
  Modal,
  Spinner,
  Switch,
  Toast,
  useConfirm,
} from './ui.jsx'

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
    && window.matchMedia('(max-width: 900px)').matches
  ))
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined
    const query = window.matchMedia('(max-width: 900px)')
    const onChange = () => setNarrow(query.matches)
    query.addEventListener?.('change', onChange)
    return () => query.removeEventListener?.('change', onChange)
  }, [])
  return narrow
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
            title={isCollapsed ? 'Expand' : 'Collapse'}
            aria-label={isCollapsed ? 'Expand' : 'Collapse'}
            aria-expanded={!isCollapsed}
            onClick={() => onToggle(node.id)}
          >
            <Icon name={isCollapsed ? 'chevronRight' : 'chevronDown'} size={16} />
          </button>
        ) : (
          <span className="dsh-kdbx-tree-caret-placeholder" />
        )}
        <button
          type="button"
          className="dsh-kdbx-tree-main"
          title={node.name || tt('group.title')}
          onClick={() => onSelect(node.id)}
        >
          <Icon name={node.isRecycleBin ? 'trash' : (isCollapsed ? 'folder' : 'folderOpen')} size={15} />
          <span>{node.isRecycleBin ? tt('tree.recycle') : (node.name || tt('group.title'))}</span>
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
    && vault.fileName === item.fileName
    && (vault.name || '') === (item.name || '')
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

function RecentRow({ tt, item, openVault, disabled, onOpen, onRemove }) {
  return (
    <div className="dsh-kdbx-recent-row">
      <button
        type="button"
        className="dsh-kdbx-recent-main"
        title={item.fileName}
        disabled={disabled}
        onClick={onOpen}
      >
        <span className="dsh-kdbx-recent-icon" aria-hidden="true">
          <Icon name={item.handle || openVault ? 'file' : 'upload'} size={17} />
        </span>
        <span className="dsh-kdbx-recent-info">
          <strong>{item.fileName}</strong>
          {item.name && item.name !== item.fileName ? <span>{item.name}</span> : null}
          <span className="dsh-kdbx-recent-meta">
            <span>{tt('recent.lastOpened', { time: formatDateTime(item.lastOpenedAt) || '—' })}</span>
            {openVault ? (
              <span className="dsh-kdbx-badge dsh-kdbx-badge-accent">{tt('switcher.unlocked')}</span>
            ) : (!item.handle ? <span className="dsh-kdbx-badge">{tt('recent.pickAgain')}</span> : null)}
          </span>
        </span>
      </button>
      <IconButton
        icon="close"
        label={`Remove ${item.fileName} from recent list`}
        size={16}
        disabled={disabled}
        onClick={onRemove}
      />
    </div>
  )
}

function UnlockView({
  tt,
  config,
  initialVaults,
  initialError,
  initialLocalFile,
  onInitialFileConsumed,
  onOpened,
  onAdopt,
  onRefreshStatus,
  onBack,
  onQueueDownload,
}) {
  const [mode, setMode] = useState('unlock')
  const [localFile, setLocalFile] = useState(initialLocalFile || null)
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [name, setName] = useState('')
  const [keyFile, setKeyFile] = useState(null)
  const [saveTarget, setSaveTarget] = useState(null)
  const [keyTarget, setKeyTarget] = useState(null)
  const [generateKeyFile, setGenerateKeyFile] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(initialError || '')
  const [picking, setPicking] = useState(false)
  const [recents, setRecents] = useState([])
  const passwordRef = useRef(null)
  const [askConfirm, confirmDialog] = useConfirm(tt)
  const canSaveHandle = canSaveWithHandle()
  const uploadLimit = Number(config && config.maxUploadBytes) || 0

  useEffect(() => {
    if (!initialError) return
    setError(initialError)
  }, [initialError])

  useEffect(() => {
    if (localFile && mode === 'unlock') passwordRef.current?.focus()
  }, [localFile, mode])

  useEffect(() => {
    if (!initialLocalFile) return
    setMode('unlock')
    setLocalFile(initialLocalFile)
    setKeyFile(null)
    setSaveTarget(null)
    setKeyTarget(null)
    setPassword('')
    setConfirmPassword('')
    onInitialFileConsumed?.()
  }, [initialLocalFile, onInitialFileConsumed])

  useEffect(() => {
    let alive = true
    loadRecents()
      .then((items) => {
        if (alive) setRecents(items)
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [])

  function swapMode(next) {
    setMode(next)
    setError('')
    setLocalFile(null)
    setKeyFile(null)
    setSaveTarget(null)
    setKeyTarget(null)
    setGenerateKeyFile(false)
    setPassword('')
    setConfirmPassword('')
  }

  function toggleGenerateKeyFile(checked) {
    setGenerateKeyFile(checked)
    if (checked) {
      setKeyFile(null)
    } else {
      setKeyTarget(null)
    }
  }

  function suggestedVaultName() {
    const cleaned = name.trim().replace(/\.kdbx$/i, '').replace(/[\\/:*?"<>|\0]/g, '').trim()
    return `${cleaned || 'vault'}.kdbx`
  }

  function applyPickedVaultFile(picked) {
    setMode('unlock')
    setLocalFile(picked)
    setKeyFile(null)
    setSaveTarget(null)
    setKeyTarget(null)
    setPassword('')
    setConfirmPassword('')
  }

  async function chooseLocalVault() {
    if (picking) return
    setPicking(true)
    setError('')
    try {
      const selected = await pickLocalFile({
        description: tt('local.kdbxDescription'),
        extensions: ['.kdbx'],
        writable: true,
      })
      if (!selected) return
      if (uploadLimit && selected.file.size > uploadLimit) {
        setError(tt('errors.uploadTooLarge', { limit: formatBytes(uploadLimit) }))
        return
      }
      applyPickedVaultFile(selected)
    } catch (err) {
      setError(describeError(tt, err))
    } finally {
      setPicking(false)
    }
  }

  async function openRecent(item) {
    if (picking) return
    const openMatch = findOpenVaultForRecent(initialVaults, item)
    if (openMatch) {
      onAdopt(openMatch)
      return
    }
    setPicking(true)
    setError('')
    try {
      const { picked, handleCleared } = await resolveRecentFile(item, tt)
      if (handleCleared) {
        setRecents((current) => current.map((entry) => (
          entry.id === item.id ? { ...entry, handle: null } : entry
        )))
      }
      if (!picked) return
      if (uploadLimit && picked.file.size > uploadLimit) {
        setError(tt('errors.uploadTooLarge', { limit: formatBytes(uploadLimit) }))
        return
      }
      applyPickedVaultFile(picked)
    } catch (err) {
      setError(describeError(tt, err))
    } finally {
      setPicking(false)
    }
  }

  async function removeRecentItem(id) {
    try {
      await removeRecent(id)
      setRecents((current) => current.filter((item) => item.id !== id))
    } catch {
      // Removing a recent item is optional bookkeeping.
    }
  }

  async function clearAllRecents() {
    const confirmed = await askConfirm({
      title: tt('recent.clear'),
      message: tt('recent.clearConfirm'),
      confirmLabel: tt('recent.clear'),
      danger: true,
    })
    if (!confirmed) return
    try {
      await clearRecents()
      setRecents([])
    } catch {
      // History clearing is best-effort.
    }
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

  async function chooseSaveTarget() {
    if (picking) return
    setPicking(true)
    setError('')
    try {
      const choice = await pickLocalSave({
        suggestedName: suggestedVaultName(),
        description: tt('local.kdbxDescription'),
        extensions: ['.kdbx'],
      })
      if (!choice) return
      setSaveTarget(choice)
      if (!name.trim()) {
        const base = choice.fileName.replace(/\.kdbx$/i, '')
        if (base) setName(base)
      }
    } catch (err) {
      setError(describeError(tt, err))
    } finally {
      setPicking(false)
    }
  }

  async function chooseKeyTarget() {
    if (picking) return
    setPicking(true)
    setError('')
    try {
      const base = (saveTarget?.fileName || suggestedVaultName()).replace(/\.kdbx$/i, '') || 'vault'
      const choice = await pickLocalSave({
        suggestedName: `${base}.key`,
        description: tt('local.keyFileDescription'),
      })
      if (choice) setKeyTarget(choice)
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
      if (!localFile) {
        setError(tt('panel.pathRequired'))
        return
      }
      if (!password && !keyFile) {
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
      const fileName = saveTarget?.fileName || suggestedVaultName()
      const keyFileBase64 = !generateKeyFile && keyFile ? await readFileBase64(keyFile.file) : undefined
      const response = await post('createUploaded', {
        fileName,
        name: name.trim() || undefined,
        password,
        keyFileBase64,
        generateKeyFile,
      })
      const { generatedKeyFile, ...rest } = response
      const info = stripActionFlags(rest)
      registerLocalFile(info.id, { fileName, handle: saveTarget?.handle || null })
      if (saveTarget?.handle) {
        await syncVaultAfterHostSave(info.id)
      } else {
        updateLocalFile(info.id, { needsDownload: true })
      }
      if (generatedKeyFile) {
        let keyFileSaved = false
        if (keyTarget?.handle) {
          try {
            await writeHandle(keyTarget.handle, generatedKeyFile.dataBase64)
            keyFileSaved = true
          } catch {
            keyFileSaved = false
          }
        }
        if (!keyFileSaved) {
          onQueueDownload?.({
            fileName: generatedKeyFile.fileName,
            dataBase64: generatedKeyFile.dataBase64,
            message: tt('download.keyFileHint', { name: generatedKeyFile.fileName }),
          })
        }
      }
      if (!saveTarget?.handle) {
        const exported = stripOk(await post('exportBytes', { vault: info.id }))
        onQueueDownload?.({
          fileName: exported.fileName || fileName,
          dataBase64: exported.dataBase64,
          vaultId: info.id,
          message: tt('download.vaultHint', { name: exported.fileName || fileName }),
        })
      }
      await recordRecent({
        fileName,
        name: info.name || name.trim() || '',
        size: info.fileSize ?? null,
        handle: saveTarget?.handle || null,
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

  return (
    <div className="dsh-kdbx-panel">
      <div className="dsh-kdbx-unlock">
        <div className="dsh-kdbx-unlock-layout">
          <form className="dsh-kdbx-unlock-card" onSubmit={(event) => void submit(event)}>
          <div className="dsh-kdbx-brand">
            {onBack ? (
              <IconButton icon="back" label="Back" size={18} onClick={onBack} />
            ) : null}
            <div className="dsh-kdbx-brand-icon"><Icon name="shield" size={23} /></div>
            <div style={{ minWidth: 0 }}>
              <div className="dsh-kdbx-brand-title">{tt('panel.unlockTitle')}</div>
              <div className="dsh-kdbx-brand-subtitle">{tt('panel.unlockSubtitle')}</div>
            </div>
          </div>

          {error ? <div className="dsh-kdbx-inline-error" role="alert">{error}</div> : null}

          {initialVaults && initialVaults.length > 0 ? (
            <div className="dsh-kdbx-open-vaults">
              <div className="dsh-kdbx-section-title">
                <span>{tt('panel.openVaults')}</span>
                <IconButton icon="refresh" label="Refresh" size={16} onClick={() => void onRefreshStatus()} />
              </div>
              {initialVaults.map((vault) => (
                <div className="dsh-kdbx-open-vault-row" key={vault.id}>
                  <div className="dsh-kdbx-open-vault-main">
                    <strong>{vault.name || vault.fileName || tt('panel.title')}</strong>
                    <span title={vault.temporary ? vault.fileName : vault.path}>
                      {vault.temporary ? `${vault.fileName || ''} · ${tt('panel.browserSession')}` : vault.path}
                    </span>
                  </div>
                  <IconToolButton
                    icon="arrowRight"
                    label="Switch vault"
                    small
                    size={16}
                    onClick={() => onAdopt(vault)}
                  />
                </div>
              ))}
            </div>
          ) : null}

          <div className="dsh-kdbx-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'unlock'}
              title="Unlock"
              aria-label="Unlock"
              className={`dsh-kdbx-tab${mode === 'unlock' ? ' dsh-kdbx-tab-active' : ''}`}
              onClick={() => swapMode('unlock')}
            >
              <Icon name="unlock" size={18} />
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'create'}
              title="New vault"
              aria-label="New vault"
              className={`dsh-kdbx-tab${mode === 'create' ? ' dsh-kdbx-tab-active' : ''}`}
              onClick={() => swapMode('create')}
            >
              <Icon name="plus" size={18} />
            </button>
          </div>

          <div className="dsh-kdbx-unlock-form">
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
                {canSaveHandle ? (
                  <FileChoice
                    tt={tt}
                    label={tt('panel.saveLocation')}
                    value={saveTarget?.fileName || ''}
                    detail={tt('local.deviceFile')}
                    onChoose={() => void chooseSaveTarget()}
                    onClear={saveTarget ? () => setSaveTarget(null) : undefined}
                    chooseLabel={tt('panel.chooseSaveLocation')}
                    chooseTip="Choose save location"
                    hint={saveTarget ? undefined : tt('panel.saveFileHintDevice')}
                    prominent
                    disabled={picking}
                  />
                ) : (
                  <div className="dsh-kdbx-field">
                    <span className="dsh-kdbx-field-label">{tt('panel.saveLocation')}</span>
                    <div className="dsh-kdbx-file-card" data-prominent="true">
                      <span className="dsh-kdbx-file-icon"><Icon name="file" size={17} /></span>
                      <div className="dsh-kdbx-file-meta">
                        <strong>{suggestedVaultName()}</strong>
                        <span>{tt('local.pending')}</span>
                      </div>
                    </div>
                    <span className="dsh-kdbx-field-hint">{tt('panel.saveFileHintDevice')}</span>
                  </div>
                )}
              </>
            ) : (
              <FileChoice
                tt={tt}
                label={tt('panel.kdbxFile')}
                value={localFile?.fileName || ''}
                detail={tt('local.deviceFile')}
                onChoose={() => void chooseLocalVault()}
                onClear={localFile ? () => {
                  setLocalFile(null)
                  setKeyFile(null)
                  setPassword('')
                  setConfirmPassword('')
                } : undefined}
                chooseLabel={tt('panel.openKdbxFile')}
                chooseTip="Open KDBX file"
                hint={localFile ? undefined : tt('panel.openFileHintDevice')}
                prominent
                disabled={picking}
              />
            )}

            {mode === 'create' || localFile ? (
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
                    <Switch
                      icon="key"
                      title="Generate a new key file"
                      label={tt('panel.generateKeyFile')}
                      checked={generateKeyFile}
                      onChange={toggleGenerateKeyFile}
                    />
                  </div>
                ) : null}

                {generateKeyFile && mode === 'create' ? (
                  canSaveHandle ? (
                    <FileChoice
                      tt={tt}
                      label={tt('panel.keyFileTarget')}
                      value={keyTarget?.fileName || ''}
                      detail={tt('local.deviceFile')}
                      onChoose={() => void chooseKeyTarget()}
                      onClear={keyTarget ? () => setKeyTarget(null) : undefined}
                      chooseLabel={tt('panel.chooseKeyFileTarget')}
                      chooseTip="Choose key file location"
                      hint={keyTarget ? undefined : tt('panel.keyFileSaveHint')}
                      disabled={picking}
                    />
                  ) : (
                    <div className="dsh-kdbx-field">
                      <span className="dsh-kdbx-field-label">{tt('panel.keyFileTarget')}</span>
                      <span className="dsh-kdbx-field-hint">{tt('panel.keyFileSaveHint')}</span>
                    </div>
                  )
                ) : (
                  <FileChoice
                    tt={tt}
                    label={tt('panel.keyFileChoice')}
                    value={keyFile?.fileName || ''}
                    detail={tt('local.deviceFile')}
                    onChoose={() => void chooseKeyFile()}
                    onClear={keyFile ? () => setKeyFile(null) : undefined}
                    chooseLabel={tt('panel.chooseKeyFile')}
                    chooseTip="Choose key file"
                    hint={tt('panel.keyFileHint')}
                    disabled={picking}
                  />
                )}

                <div className="dsh-kdbx-field-hint">{agentAccessSummary(tt, config)}</div>

                <div className="dsh-kdbx-unlock-note">{tt('panel.securityNoteDevice')}</div>
                <IconToolButton
                  type="submit"
                  variant="primary"
                  icon={mode === 'create' ? 'plus' : 'unlock'}
                  label={mode === 'create' ? 'Create vault' : 'Unlock'}
                  size={18}
                  busy={busy}
                  disabled={busy || picking}
                />
              </>
            ) : null}
          </div>

          </form>
          {recents.length > 0 ? (
            <aside className="dsh-kdbx-recent-panel" aria-label={tt('recent.title')}>
              <div className="dsh-kdbx-recent-head">
                <div className="dsh-kdbx-recent-title">
                  <Icon name="clock" size={15} />
                  <span>{tt('recent.title')}</span>
                </div>
                <IconButton icon="trash" label="Clear recent databases" size={16} onClick={() => void clearAllRecents()} />
              </div>
              <div className="dsh-kdbx-recent-list">
                {recents.map((item) => (
                  <RecentRow
                    key={item.id}
                    tt={tt}
                    item={item}
                    openVault={findOpenVaultForRecent(initialVaults, item)}
                    disabled={picking}
                    onOpen={() => void openRecent(item)}
                    onRemove={() => void removeRecentItem(item.id)}
                  />
                ))}
              </div>
              <div className="dsh-kdbx-recent-note">{tt('recent.hint')}</div>
            </aside>
          ) : null}
        </div>
      </div>
      {confirmDialog}
    </div>
  )
}

function VaultWorkspace({
  tt,
  vault,
  config,
  openVaults,
  onAdopt,
  onVaultChange,
  onLocked,
  onShowUnlock,
  onQueueDownload,
  onRefreshStatus,
  notify,
  onBack,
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
  const [switcherOpen, setSwitcherOpen] = useState(false)
  const [switcherRecents, setSwitcherRecents] = useState([])
  const [switcherLoading, setSwitcherLoading] = useState(false)
  const [switcherBusy, setSwitcherBusy] = useState(false)
  const [switcherError, setSwitcherError] = useState('')
  const narrow = useNarrowLayout()
  const previousNarrow = useRef(narrow)
  const listRequest = useRef(0)
  const entrySaveRef = useRef(null)
  const groupSaveRef = useRef(null)
  const [askConfirm, confirmDialog] = useConfirm(tt)
  const lastTouch = useRef(Date.now())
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
      if (Date.now() - lastTouch.current < 15_000) return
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
  const switcherVaults = useMemo(() => {
    const list = Array.isArray(openVaults) ? openVaults : []
    if (list.some((item) => item.id === vaultId)) return list
    return [vault, ...list]
  }, [openVaults, vault, vaultId])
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
      danger: true,
    })
  }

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

  async function openSwitcher() {
    setSwitcherOpen(true)
    setSwitcherError('')
    setSwitcherLoading(true)
    try {
      const [items] = await Promise.all([
        loadRecents().catch(() => []),
        typeof onRefreshStatus === 'function'
          ? Promise.resolve().then(() => onRefreshStatus()).catch(() => {})
          : Promise.resolve(),
      ])
      setSwitcherRecents(items)
    } catch {
      setSwitcherRecents([])
    } finally {
      setSwitcherLoading(false)
    }
  }

  async function switchToOpenVault(info) {
    if (switcherBusy) return
    if (info.id === vaultId) {
      setSwitcherOpen(false)
      return
    }
    if (!(await confirmDiscardDraft())) return
    setSwitcherOpen(false)
    onAdopt?.(info)
  }

  async function openRecentFromSwitcher(item) {
    if (switcherBusy) return
    const openMatch = findOpenVaultForRecent(openVaults, item)
    if (openMatch) {
      await switchToOpenVault(openMatch)
      return
    }
    if (!(await confirmDiscardDraft())) return
    setSwitcherBusy(true)
    setSwitcherError('')
    try {
      const { picked, handleCleared } = await resolveRecentFile(item, tt)
      if (handleCleared) {
        setSwitcherRecents((current) => current.map((entry) => (
          entry.id === item.id ? { ...entry, handle: null } : entry
        )))
      }
      if (!picked) return
      const limit = Number(config && config.maxUploadBytes) || 0
      if (limit && picked.file.size > limit) {
        setSwitcherError(tt('errors.uploadTooLarge', { limit: formatBytes(limit) }))
        return
      }
      setSwitcherOpen(false)
      onShowUnlock?.(picked)
    } catch (err) {
      setSwitcherError(describeError(tt, err))
    } finally {
      setSwitcherBusy(false)
    }
  }

  async function removeSwitcherRecent(id) {
    try {
      await removeRecent(id)
      setSwitcherRecents((current) => current.filter((item) => item.id !== id))
    } catch {
      // Removing a recent item is optional bookkeeping.
    }
  }

  async function openOtherFromSwitcher() {
    if (!(await confirmDiscardDraft())) return
    setSwitcherOpen(false)
    onShowUnlock?.()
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
        confirmLabel: tt('toolbar.lockUnsavedToDeviceLabel'),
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

  async function reloadFromDisk() {
    const confirmed = await askConfirm({
      title: tt('settings.reload'),
      message: tt('settings.confirmReload'),
      confirmLabel: tt('settings.reload'),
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

  async function goBack() {
    if (!onBack) return
    if (!(await confirmDiscardDraft())) return
    onBack()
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

  const panelClass = `dsh-kdbx-panel${entry
    ? ' dsh-kdbx-has-detail'
    : (groupDetailsOpen && selectedTreeNode ? ' dsh-kdbx-show-group-detail' : '')}`

  return (
    <div className={panelClass}>
      <header className="dsh-kdbx-header">
        <div className="dsh-kdbx-header-left">
          {onBack ? (
            <IconButton icon="back" label="Back" size={18} onClick={() => void goBack()} />
          ) : null}
          <div className="dsh-kdbx-header-icon"><Icon name="shield" size={18} /></div>
          <div className="dsh-kdbx-header-titlewrap">
            <div className="dsh-kdbx-header-title" title={vault.name || vault.fileName}>
              <span>{vault.name || vault.fileName || tt('panel.title')}</span>
              {vault.dirty || editorDirty ? <span className="dsh-kdbx-status-dot">{tt('toolbar.unsaved')}</span> : null}
              {localFile && localFile.needsDownload ? <span className="dsh-kdbx-status-dot dsh-kdbx-status-dot-accent">{tt('local.pending')}</span> : null}
            </div>
            <div
              className="dsh-kdbx-header-path"
              title={vault.temporary ? (localFile?.fileName || vault.fileName) : vault.path}
            >
              {vault.temporary
                ? `${localFile?.fileName || vault.fileName || ''} · ${localFile?.handle ? tt('local.deviceFile') : tt('toolbar.browserCopy')}`
                : vault.path}
            </div>
          </div>
        </div>
        <div className="dsh-kdbx-header-actions">
          <IconToolButton
            icon="save"
            label="Save"
            variant="primary"
            size={18}
            busy={busy}
            disabled={busy || (!vault.dirty && !editorDirty)}
            onClick={() => void saveHeader()}
          />
          {vault.temporary && localFile && !localFile.handle ? (
            <IconToolButton
              icon="download"
              label="Save to device"
              variant="accent"
              size={18}
              disabled={busy}
              onClick={() => void saveToDeviceNow()}
            />
          ) : null}
          <IconToolButton icon="key" label="Vaults & history" size={18} onClick={() => void openSwitcher()} />
          <IconToolButton icon="refresh" label="Password generator" size={18} onClick={() => setGenerator({ onUse: null })} />
          <IconToolButton icon="settings" label="Database settings" size={18} onClick={() => void openSettings()} />
          <IconToolButton icon="lock" label="Lock" size={18} disabled={busy} onClick={() => void lockNow()} />
        </div>
      </header>

      {error ? (
        <div className="dsh-kdbx-banner dsh-kdbx-banner-error" role="alert">
          <Icon name="warning" size={15} />
          <span>{error.message}</span>
          {error.code === 'file-changed' ? (
            <>
              <IconToolButton icon="save" label="Force save" small size={16} disabled={busy} onClick={() => void saveNow(true)} />
              <IconToolButton icon="refresh" label="Reload from file" small size={16} disabled={busy} onClick={() => void reloadFromDisk()} />
            </>
          ) : null}
          <IconButton icon="close" label="Dismiss" size={16} onClick={() => setError(null)} />
        </div>
      ) : null}
      {localFile && localFile.lastError ? (
        <div className="dsh-kdbx-banner dsh-kdbx-banner-error" role="alert">
          <Icon name="warning" size={15} />
          <span>{describeError(tt, localFile.lastError)}</span>
          <IconToolButton icon="download" label="Download copy" variant="accent" small size={16} disabled={busy} onClick={() => void downloadCopyNow()} />
          <IconToolButton icon="download" label="Save to device" small size={16} disabled={busy} onClick={() => void saveToDeviceNow()} />
        </div>
      ) : localFile && localFile.needsDownload ? (
        <div className="dsh-kdbx-banner" role="status">
          <Icon name="info" size={15} />
          <span>{tt('toolbar.unsavedToDevice')}</span>
          <IconToolButton icon="download" label="Save to device" variant="accent" small size={16} disabled={busy} onClick={() => void saveToDeviceNow()} />
        </div>
      ) : null}
      {editorDirty ? (
        <div className="dsh-kdbx-banner" role="status">
          <Icon name="info" size={15} />
          <span>{tt('toolbar.unsavedBanner')}</span>
        </div>
      ) : null}

      <div className="dsh-kdbx-body">
        <aside className="dsh-kdbx-tree" aria-label={tt('tree.groups')}>
          <div className="dsh-kdbx-tree-heading">
            <span>{tt('tree.groups')}</span>
            <IconButton
              icon="plus"
              label="New group"
              size={16}
              disabled={busy || !rootId || isTrashFilter}
              onClick={() => void requestNewGroup()}
            />
          </div>
          <div className="dsh-kdbx-tree-row" data-selected={groupFilter === 'all' ? 'true' : undefined}>
            <span className="dsh-kdbx-tree-caret-placeholder" />
            <button type="button" className="dsh-kdbx-tree-main" onClick={() => void selectGroup('all')}>
              <Icon name="key" size={15} />
              <span>{tt('tree.all')}</span>
            </button>
            <span className="dsh-kdbx-tree-count">{vault.entryCount ?? 0}</span>
          </div>
          {treeLoading && !tree ? (
            <div className="dsh-kdbx-tree-status">{tt('tree.loading')}</div>
          ) : tree ? (
            <TreeNode
              node={tree}
              depth={0}
              selected={groupFilter}
              onSelect={(id) => void selectGroup(id)}
              collapsed={collapsed}
              onToggle={toggleCollapsed}
              tt={tt}
            />
          ) : null}
        </aside>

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
                <IconToolButton
                  icon="plus"
                  label="New entry"
                  small
                  size={16}
                  disabled={busy || !rootId || isTrashFilter}
                  onClick={() => void createNewEntry()}
                />
                <IconToolButton
                  icon="folder"
                  label="New group"
                  small
                  size={16}
                  disabled={busy || !rootId || isTrashFilter}
                  onClick={() => void requestNewGroup()}
                />
                {selectedGroup ? (
                  <IconToolButton
                    icon="settings"
                    label="Edit group"
                    className="dsh-kdbx-mobile-only"
                    small
                    size={16}
                    onClick={() => setGroupDetailsOpen(true)}
                  />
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
      </div>

      {newGroupOpen ? (
        <Modal
          title={tt('toolbar.newGroup')}
          onClose={() => setNewGroupOpen(false)}
          tt={tt}
          footer={(
            <>
              <button type="button" className="dsh-kdbx-btn" title="Cancel" aria-label="Cancel" onClick={() => setNewGroupOpen(false)}>
                {tt('common.cancel')}
              </button>
              <button
                type="button"
                className="dsh-kdbx-btn dsh-kdbx-btn-primary"
                title="Add"
                aria-label="Add"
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

      {switcherOpen ? (
        <Modal
          title={tt('switcher.title')}
          onClose={() => {
            if (!switcherBusy) setSwitcherOpen(false)
          }}
          tt={tt}
          wide
          footer={(
            <>
              <button
                type="button"
                className="dsh-kdbx-btn"
                title="Close"
                aria-label="Close"
                disabled={switcherBusy}
                onClick={() => setSwitcherOpen(false)}
              >
                {tt('common.close')}
              </button>
              <button
                type="button"
                className="dsh-kdbx-btn dsh-kdbx-btn-primary"
                title="Open another file"
                aria-label="Open another file"
                disabled={switcherBusy}
                onClick={() => void openOtherFromSwitcher()}
              >
                {tt('switcher.openOther')}
              </button>
            </>
          )}
        >
          {switcherError ? <div className="dsh-kdbx-inline-error" role="alert">{switcherError}</div> : null}
          <section className="dsh-kdbx-switcher-section">
            <div className="dsh-kdbx-section-title"><span>{tt('panel.openVaults')}</span></div>
            {switcherVaults.length === 0 ? (
              <div className="dsh-kdbx-muted">{tt('panel.noVault')}</div>
            ) : (
              <div className="dsh-kdbx-switcher-list">
                {switcherVaults.map((item) => (
                  <div
                    className="dsh-kdbx-switcher-row"
                    key={item.id}
                    data-current={item.id === vaultId ? 'true' : undefined}
                  >
                    <div className="dsh-kdbx-switcher-main">
                      <span className="dsh-kdbx-recent-icon" aria-hidden="true">
                        <Icon name="shield" size={17} />
                      </span>
                      <div className="dsh-kdbx-switcher-info">
                        <strong>{item.name || item.fileName || tt('panel.title')}</strong>
                        <span title={item.temporary ? item.fileName : item.path}>
                          {item.temporary
                            ? `${item.fileName || ''} · ${tt('panel.browserSession')}`
                            : item.path}
                        </span>
                      </div>
                    </div>
                    {item.id === vaultId ? (
                      <span className="dsh-kdbx-badge dsh-kdbx-badge-accent">{tt('switcher.current')}</span>
                    ) : (
                      <IconToolButton
                        icon="arrowRight"
                        label="Switch vault"
                        small
                        size={16}
                        disabled={switcherBusy}
                        onClick={() => void switchToOpenVault(item)}
                      />
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
          <section className="dsh-kdbx-switcher-section">
            <div className="dsh-kdbx-section-title"><span>{tt('recent.title')}</span></div>
            {switcherLoading ? (
              <Spinner label={tt('switcher.loading')} />
            ) : switcherRecents.length === 0 ? (
              <div className="dsh-kdbx-muted">{tt('switcher.noRecent')}</div>
            ) : (
              <div className="dsh-kdbx-switcher-recents">
                {switcherRecents.map((item) => (
                  <RecentRow
                    key={item.id}
                    tt={tt}
                    item={item}
                    openVault={findOpenVaultForRecent(switcherVaults, item)}
                    disabled={switcherBusy}
                    onOpen={() => void openRecentFromSwitcher(item)}
                    onRemove={() => void removeSwitcherRecent(item.id)}
                  />
                ))}
              </div>
            )}
          </section>
        </Modal>
      ) : null}
      {confirmDialog}
    </div>
  )
}

function KdbxApp({ tt, onBack }) {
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
  const toastTimer = useRef(null)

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

  const loadStatus = useCallback(async () => {
    const res = stripOk(await post('status'))
    setConfig(res.config || {})
    setOpenVaults(res.vaults || [])
    return res
  }, [])

  useEffect(() => {
    let alive = true
    ;(async () => {
      try {
        const res = await loadStatus()
        if (!alive) return
        const vaults = res.vaults || []
        if (vaults.length > 0) {
          const first = vaults[vaults.length - 1]
          rememberTempVault(first)
          setVault(first)
        }
      } catch (err) {
        if (alive) setBootError(describeError(tt, err))
      } finally {
        if (alive) setBooting(false)
      }
    })()
    return () => { alive = false }
  }, [loadStatus, tt, rememberTempVault])

  const handleOpened = useCallback((info) => {
    rememberTempVault(info)
    setVault(info)
    setUnlockError('')
    setOpenVaults((current) => {
      const others = current.filter((item) => item.id !== info.id)
      return [...others, info]
    })
  }, [rememberTempVault])

  const handleAdopt = useCallback((info) => {
    if (info && info.temporary) rememberTempVault(info)
    else if (info && info.id) forgetLocalFile(info.id)
    setVault(info)
    setUnlockError('')
  }, [rememberTempVault])

  const handleLocked = useCallback((message) => {
    setVault(null)
    setUnlockError(typeof message === 'string' ? message : '')
    void loadStatus().catch(() => {})
  }, [loadStatus])

  const handleShowUnlock = useCallback((file) => {
    setPendingFile(file || null)
    setVault(null)
    setUnlockError('')
    void loadStatus().catch(() => {})
  }, [loadStatus])

  const handleInitialFileConsumed = useCallback(() => {
    setPendingFile(null)
  }, [])

  const handleVaultChange = useCallback((info) => {
    setVault((current) => (current ? { ...current, ...info } : info))
  }, [])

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
            <IconToolButton
              variant="primary"
              icon="refresh"
              label="Retry"
              size={18}
              onClick={() => {
                setBootError('')
                setBooting(true)
                loadStatus().then((res) => {
                  setConfig(res.config || {})
                  setOpenVaults(res.vaults || [])
                }).catch((err) => setBootError(describeError(tt, err))).finally(() => setBooting(false))
              }}
            />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="dsh-kdbx-shell">
      <style>{STYLES}</style>
      {vault ? (
        <VaultWorkspace
          key={vault.id}
          tt={tt}
          vault={vault}
          config={config}
          openVaults={openVaults}
          onAdopt={handleAdopt}
          onVaultChange={handleVaultChange}
          onLocked={handleLocked}
          onShowUnlock={handleShowUnlock}
          onQueueDownload={queueDownload}
          onRefreshStatus={() => loadStatus().catch(() => {})}
          notify={notify}
          onBack={onBack}
        />
      ) : (
        <UnlockView
          tt={tt}
          config={config}
          initialVaults={openVaults}
          initialError={unlockError}
          initialLocalFile={pendingFile}
          onInitialFileConsumed={handleInitialFileConsumed}
          onQueueDownload={queueDownload}
          onOpened={handleOpened}
          onAdopt={handleAdopt}
          onRefreshStatus={() => loadStatus().catch((err) => setUnlockError(describeError(tt, err)))}
          onBack={onBack}
        />
      )}
      {downloadPrompt ? (
        <Modal
          title={tt('download.title')}
          onClose={dismissDownloadPrompt}
          tt={tt}
          footer={(
            <>
              <button
                type="button"
                className="dsh-kdbx-btn"
                title="Later"
                aria-label="Later"
                disabled={downloadBusy}
                onClick={dismissDownloadPrompt}
              >
                {tt('download.close')}
              </button>
              <button
                type="button"
                className="dsh-kdbx-btn dsh-kdbx-btn-primary"
                title="Save to device"
                aria-label="Save to device"
                disabled={downloadBusy}
                onClick={() => void confirmDownloadPrompt()}
              >
                {downloadBusy ? <Spinner label={tt('common.saving')} /> : tt('download.save')}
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
      <Toast message={toast} />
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
      label: () => 'KDBX',
      locale: NS,
    }, ({ size }) => <Icon name="key" size={typeof size === 'number' ? size : 16} />)),
    'dsh-kdbx: sidebar entry',
  )

  let layout
  try {
    layout = typeof ctx.get === 'function' ? ctx.get('layout') : undefined
  } catch {
    layout = undefined
  }
  const canGoBack = Boolean(layout && typeof layout.selectPanel === 'function')
  const goBack = () => {
    if (!canGoBack) return
    try {
      layout.selectPanel(null)
    } catch {
      // Conversation is always registered.
    }
  }

  ctx.effect(
    () => ctx.slots.inject('main', () => ctx.slots.register({
      name: 'main',
      key: 'dsh-kdbx',
      locale: NS,
    }, () => <KdbxApp tt={tt} onBack={canGoBack ? goBack : undefined} />)),
    'dsh-kdbx: main panel',
  )
}
