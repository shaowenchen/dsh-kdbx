import * as React from 'react'
import {
  agentAccessSummary,
  STANDARD_FIELDS,
  copyText,
  describeError,
  downloadBase64,
  entryDisplayTitle,
  fileToBase64,
  formatBytes,
  formatDateTime,
  fromDateTimeLocal,
  kdfSummary,
  post,
  splitTags,
  stripOk,
  toDateTimeLocal,
} from './api.js'
import {
  canSaveWithHandle,
  pickLocalFile,
  pickLocalSave,
  readFileBase64,
  reloadVaultFromLocal,
  saveVault,
  syncVaultAfterHostSave,
  useLocalFile,
  writeHandle,
} from './browser-files.js'
import { saveAutoLockSetting, updateRecentHostKeyFile } from './recents.js'
import { EmptyState, Field, FileChoice, Icon, Modal, Spinner, Switch, useConfirm } from './ui.jsx'

const { useCallback, useEffect, useRef, useState } = React

const COLORS = /^#[0-9a-fA-F]{6}$/

function entryToDraft(entry) {
  const fields = Array.isArray(entry.fields) ? entry.fields : []
  const customFields = fields
    .filter((field) => !STANDARD_FIELDS.includes(field.name))
    .map((field, index) => ({
      key: `${field.name || 'field'}-${index}`,
      name: field.name,
      value: field.value ?? '',
      protected: Boolean(field.protected),
    }))
  return {
    title: entry.title ?? '',
    username: entry.username ?? '',
    password: entry.password ?? '',
    url: entry.url ?? '',
    notes: entry.notes ?? '',
    tags: (entry.tags || []).join(', '),
    customFields,
    groupId: entry.groupId || '',
    expires: Boolean(entry.expires),
    expiryTime: toDateTimeLocal(entry.expiryTime),
    overrideUrl: entry.overrideUrl ?? '',
    icon: entry.icon ?? 0,
    fgColor: entry.fgColor ?? '',
    bgColor: entry.bgColor ?? '',
  }
}

async function copyValue(value, tt, notify, fallbackError) {
  const copied = await copyText(value)
  if (copied) notify(tt('common.copied'))
  else fallbackError(tt('common.copyFailed'))
}

function TotpCard({ tt, vault, entryId, notify }) {
  const [totp, setTotp] = useState(null)
  const [deadline, setDeadline] = useState(0)
  const [now, setNow] = useState(Date.now())
  const [error, setError] = useState('')
  const loadingRef = useRef(false)

  const load = useCallback(async () => {
    if (loadingRef.current) return
    loadingRef.current = true
    try {
      const result = stripOk(await post('totp', { vault: vault.id, entryId }))
      setTotp(result)
      setDeadline(Date.now() + Math.max(0, Number(result.remaining) || 0) * 1000)
      setNow(Date.now())
      setError('')
    } catch (err) {
      setError(describeError(tt, err))
    } finally {
      loadingRef.current = false
    }
  }, [vault.id, entryId, tt])

  useEffect(() => {
    void load()
    const timer = setInterval(() => setNow(Date.now()), 500)
    return () => clearInterval(timer)
  }, [load])

  useEffect(() => {
    if (totp && now >= deadline) void load()
  }, [now, deadline, totp, load])

  if (error) {
    return (
      <section className="dsh-kdbx-totp dsh-kdbx-totp-error" aria-label={tt('totp.title')}>
        <div className="dsh-kdbx-section-title"><Icon name="clock" size={14} /> {tt('totp.title')}</div>
        <div className="dsh-kdbx-error-text">{tt('totp.error', { message: error })}</div>
      </section>
    )
  }
  if (!totp) {
    return (
      <section className="dsh-kdbx-totp" aria-label={tt('totp.title')}>
        <div className="dsh-kdbx-section-title"><Icon name="clock" size={14} /> {tt('totp.title')}</div>
        <Spinner label={tt('common.loading')} />
      </section>
    )
  }
  const remaining = Math.max(0, Math.ceil((deadline - now) / 1000))
  const percent = Math.max(0, Math.min(100, (remaining / Math.max(1, totp.period)) * 100))
  return (
    <section className="dsh-kdbx-totp" aria-label={tt('totp.title')}>
      <div className="dsh-kdbx-section-title">
        <Icon name="clock" size={14} />
        <span>{tt('totp.title')}</span>
        {totp.issuer ? <span className="dsh-kdbx-muted">· {totp.issuer}</span> : null}
      </div>
      <div className="dsh-kdbx-totp-row">
        <span className="dsh-kdbx-totp-code">{totp.code}</span>
        <button
          type="button"
          className="dsh-kdbx-icon-btn"
          title={tt('totp.copy')}
          aria-label={tt('totp.copy')}
          onClick={() => void copyValue(totp.code, tt, notify, notify)}
        >
          <Icon name="copy" size={15} />
        </button>
        <span className="dsh-kdbx-muted">{tt('totp.remaining', { seconds: remaining })}</span>
      </div>
      <div className="dsh-kdbx-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(percent)}>
        <span style={{ width: `${percent}%` }} />
      </div>
    </section>
  )
}

export function EntryEditor({
  tt,
  vault,
  entry,
  groups,
  recycleId,
  recycleAvailable = true,
  onChanged,
  onDeleted,
  notify,
  onOpenGenerator,
  onError,
  onBackToList,
  onDirtyChange,
  saveRef,
  deleteRef,
}) {
  const [draft, setDraft] = useState(() => entryToDraft(entry))
  const [showPassword, setShowPassword] = useState(false)
  const [saving, setSaving] = useState(false)
  const [localError, setLocalError] = useState('')
  const [historyOpen, setHistoryOpen] = useState(false)
  const [history, setHistory] = useState(null)
  const [historyLoading, setHistoryLoading] = useState(false)
  const [historyError, setHistoryError] = useState('')
  const [attachmentBusy, setAttachmentBusy] = useState(false)
  const fileInputRef = useRef(null)
  const fieldCounter = useRef(0)
  const [askConfirm, confirmDialog] = useConfirm(tt)
  const inTrash = Boolean(recycleId && entry.groupId === recycleId)
  const permanentDelete = inTrash || !recycleAvailable
  const draftDirty = JSON.stringify(draft) !== JSON.stringify(entryToDraft(entry))

  useEffect(() => {
    if (typeof onDirtyChange === 'function') onDirtyChange(draftDirty)
  }, [draftDirty, onDirtyChange])

  useEffect(() => () => {
    if (typeof onDirtyChange === 'function') onDirtyChange(false)
  }, [onDirtyChange])

  const patchDraft = (patch) => setDraft((current) => ({ ...current, ...patch }))

  const addCustomField = () => {
    fieldCounter.current += 1
    setDraft((current) => ({
      ...current,
      customFields: [
        ...current.customFields,
        { key: `new-field-${fieldCounter.current}`, name: '', value: '', protected: false },
      ],
    }))
  }

  const removeCustomField = (index) => {
    setDraft((current) => ({
      ...current,
      customFields: current.customFields.filter((_field, i) => i !== index),
    }))
  }

  const editCustomField = (index, patch) => {
    setDraft((current) => ({
      ...current,
      customFields: current.customFields.map((field, i) => (i === index ? { ...field, ...patch } : field)),
    }))
  }

  function compileDraft() {
    const custom = []
    const seen = new Set(STANDARD_FIELDS)
    for (const row of draft.customFields) {
      const name = row.name.trim()
      if (!name) {
        if (row.value !== '') return { error: tt('entry.fieldNameRequired') }
        continue
      }
      if (STANDARD_FIELDS.includes(name)) return { error: tt('entry.standardField', { name }) }
      if (seen.has(name)) return { error: tt('entry.duplicateField', { name }) }
      seen.add(name)
      custom.push({ name, value: row.value, protected: Boolean(row.protected) })
    }
    if (draft.expires && !draft.expiryTime) return { error: tt('entry.expiryRequired') }
    const icon = Number(draft.icon)
    if (!Number.isInteger(icon) || icon < 0 || icon > 68) return { error: tt('entry.iconInvalid') }
    for (const color of [draft.fgColor, draft.bgColor]) {
      const value = color.trim()
      if (value && !COLORS.test(value)) return { error: tt('settings.invalidColor') }
    }
    const customNames = new Set(custom.map((field) => field.name))
    const originalCustom = (entry.fields || [])
      .map((field) => field.name)
      .filter((name) => !STANDARD_FIELDS.includes(name))
    const removeFields = originalCustom.filter((name) => !customNames.has(name))
    const fields = [
      { name: 'Title', value: draft.title },
      { name: 'UserName', value: draft.username },
      { name: 'Password', value: draft.password },
      { name: 'URL', value: draft.url },
      { name: 'Notes', value: draft.notes },
      ...custom,
    ]
    const patch = {
      fields,
      removeFields,
      tags: splitTags(draft.tags),
      expires: Boolean(draft.expires),
      expiryTime: draft.expiryTime ? fromDateTimeLocal(draft.expiryTime) : null,
      overrideUrl: draft.overrideUrl.trim() || null,
      icon,
      fgColor: draft.fgColor.trim() || null,
      bgColor: draft.bgColor.trim() || null,
    }
    if (draft.groupId && draft.groupId !== entry.groupId) patch.groupId = draft.groupId
    return { patch }
  }

  async function save() {
    if (saving) return false
    setLocalError('')
    const compiled = compileDraft()
    if (compiled.error) {
      setLocalError(compiled.error)
      return false
    }
    setSaving(true)
    try {
      const updated = stripOk(await post('updateEntry', {
        vault: vault.id,
        entryId: entry.id,
        patch: compiled.patch,
      }))
      const saved = stripOk(await saveVault(vault.id))
      setDraft(entryToDraft(updated))
      setHistory(null)
      onChanged(updated, saved)
      notify(tt('entry.saveSuccess'))
      return true
    } catch (error) {
      setLocalError(describeError(tt, error))
      onError(error)
      return false
    } finally {
      setSaving(false)
    }
  }

  async function restoreEntry() {
    setLocalError('')
    setSaving(true)
    try {
      const restored = stripOk(await post('restoreEntry', {
        vault: vault.id,
        entryId: entry.id,
      }))
      const saved = stripOk(await saveVault(vault.id))
      setDraft(entryToDraft(restored))
      onChanged(restored, saved)
      notify(tt('entry.restoreSuccess'))
    } catch (error) {
      setLocalError(describeError(tt, error))
      onError(error)
    } finally {
      setSaving(false)
    }
  }

  async function deleteEntry() {
    const title = entryDisplayTitle(tt, entry)
    const confirmed = await askConfirm({
      title: tt('entry.delete'),
      message: inTrash
        ? tt('entry.deletePermanentConfirm', { title })
        : (!recycleAvailable
          ? tt('entry.deleteNoRecycleConfirm', { title })
          : tt('entry.deleteConfirm', { title })),
      confirmLabel: tt('common.delete'),
      confirmTitle: permanentDelete ? tt('entry.deletePermanently') : tt('entry.delete'),
      danger: true,
    })
    if (!confirmed) return
    setLocalError('')
    setSaving(true)
    try {
      await post('deleteEntry', { vault: vault.id, entryId: entry.id, permanent: permanentDelete })
      const saved = stripOk(await saveVault(vault.id))
      notify(tt('entry.deleteSuccess'))
      onDeleted(saved)
    } catch (error) {
      setLocalError(describeError(tt, error))
      onError(error)
    } finally {
      setSaving(false)
    }
  }

  async function loadHistory() {
    setHistoryLoading(true)
    setHistoryError('')
    try {
      const result = stripOk(await post('history', {
        vault: vault.id,
        entryId: entry.id,
        reveal: false,
      }))
      setHistory(result.history || [])
    } catch (error) {
      setHistoryError(tt('entry.historyLoadError', { message: describeError(tt, error) }))
    } finally {
      setHistoryLoading(false)
    }
  }

  function toggleHistory() {
    const next = !historyOpen
    setHistoryOpen(next)
    if (next && history === null) void loadHistory()
  }

  async function restoreHistory(snapshot) {
    const when = formatDateTime(snapshot.times?.lastModTime || snapshot.lastModTime) || '—'
    const confirmed = await askConfirm({
      title: tt('entry.history'),
      message: draftDirty
        ? tt('entry.restoreHistoryUnsavedConfirm', { time: when })
        : tt('entry.restoreHistoryConfirm', { time: when }),
      confirmLabel: tt('entry.restoreHistory'),
    })
    if (!confirmed) return
    setLocalError('')
    setSaving(true)
    try {
      const restored = stripOk(await post('restoreHistory', {
        vault: vault.id,
        entryId: entry.id,
        index: snapshot.index,
      }))
      const saved = stripOk(await saveVault(vault.id))
      setDraft(entryToDraft(restored))
      onChanged(restored, saved)
      notify(tt('entry.restoreHistorySuccess'))
      await loadHistory()
    } catch (error) {
      setLocalError(describeError(tt, error))
      onError(error)
    } finally {
      setSaving(false)
    }
  }

  async function handleUpload(event) {
    const file = event.target.files && event.target.files[0]
    event.target.value = ''
    if (!file) return
    const exists = (entry.attachments || []).some((attachment) => attachment.name === file.name)
    if (exists) {
      const confirmed = await askConfirm({
        title: tt('entry.replaceAttachmentTitle'),
        message: tt('entry.replaceAttachmentConfirm', { name: file.name }),
        confirmLabel: tt('common.replace'),
        danger: true,
      })
      if (!confirmed) return
    }
    setLocalError('')
    setAttachmentBusy(true)
    try {
      const dataBase64 = await fileToBase64(file)
      const result = stripOk(await post('addAttachment', {
        vault: vault.id,
        entryId: entry.id,
        name: file.name,
        dataBase64,
        overwrite: exists,
      }))
      const saved = stripOk(await saveVault(vault.id))
      onChanged(result.entry, saved)
      notify(tt('entry.attachmentAdded'))
    } catch (error) {
      setLocalError(describeError(tt, error))
      onError(error)
    } finally {
      setAttachmentBusy(false)
    }
  }

  async function downloadAttachment(name) {
    setLocalError('')
    try {
      const result = stripOk(await post('getAttachment', {
        vault: vault.id,
        entryId: entry.id,
        name,
      }))
      downloadBase64(name, result.dataBase64)
    } catch (error) {
      setLocalError(describeError(tt, error))
      onError(error)
    }
  }

  async function deleteAttachment(name) {
    const confirmed = await askConfirm({
      title: tt('entry.deleteAttachment'),
      message: tt('entry.deleteAttachmentConfirm', { name }),
      confirmLabel: tt('common.delete'),
      danger: true,
    })
    if (!confirmed) return
    setLocalError('')
    setAttachmentBusy(true)
    try {
      const result = stripOk(await post('deleteAttachment', {
        vault: vault.id,
        entryId: entry.id,
        name,
      }))
      const saved = stripOk(await saveVault(vault.id))
      onChanged(result.entry, saved)
      notify(tt('entry.attachmentRemoved'))
    } catch (error) {
      setLocalError(describeError(tt, error))
      onError(error)
    } finally {
      setAttachmentBusy(false)
    }
  }

  function generatePassword() {
    if (typeof onOpenGenerator === 'function') {
      onOpenGenerator((value) => {
        setDraft((current) => ({ ...current, password: value }))
        setShowPassword(true)
      })
      return
    }
    void post('generatePassword', { length: 20 }).then((result) => {
      setDraft((current) => ({ ...current, password: result.value }))
      setShowPassword(true)
    }).catch((error) => setLocalError(describeError(tt, error)))
  }

  const attachmentList = entry.attachments || []
  const openUrl = draft.overrideUrl.trim() || draft.url.trim()
  if (saveRef) saveRef.current = save
  if (deleteRef) deleteRef.current = deleteEntry

  return (
    <div className="dsh-kdbx-detail-body">
      <div className="dsh-kdbx-detail-top">
        {onBackToList ? (
          <button
            type="button"
            className="dsh-kdbx-btn dsh-kdbx-mobile-back"
            title={tt('entry.mobileBack')}
            aria-label={tt('entry.mobileBack')}
            onClick={onBackToList}
          >
            <Icon name="back" size={15} /> {tt('common.back')}
          </button>
        ) : null}
        <div className="dsh-kdbx-detail-heading">
          <div className="dsh-kdbx-detail-title">{entryDisplayTitle(tt, entry)}</div>
          <div className="dsh-kdbx-muted">
            {entry.times?.lastModTime ? tt('entry.modified', { time: formatDateTime(entry.times.lastModTime) }) : ''}
          </div>
        </div>
      </div>

      <div className="dsh-kdbx-detail-scroll">
        {localError ? <div className="dsh-kdbx-inline-error" role="alert">{localError}</div> : null}

        <Field label={tt('entry.title')}>
          <input
            className="dsh-kdbx-input"
            value={draft.title}
            onChange={(event) => patchDraft({ title: event.target.value })}
            autoComplete="off"
          />
        </Field>

        <Field label={tt('entry.username')}>
          <input
            className="dsh-kdbx-input"
            value={draft.username}
            onChange={(event) => patchDraft({ username: event.target.value })}
            autoComplete="off"
            spellCheck={false}
          />
        </Field>

        <div className="dsh-kdbx-field">
          <span className="dsh-kdbx-field-label">{tt('entry.password')}</span>
          <div className="dsh-kdbx-input-row">
            <div className="dsh-kdbx-input-with-actions">
              <input
                className="dsh-kdbx-input"
                type={showPassword ? 'text' : 'password'}
                aria-label={tt('entry.password')}
                value={draft.password}
                onChange={(event) => patchDraft({ password: event.target.value })}
                autoComplete="new-password"
                spellCheck={false}
              />
              <button
                type="button"
                className="dsh-kdbx-inline-icon"
                title={showPassword ? tt('entry.hidePassword') : tt('entry.showPassword')}
                aria-label={showPassword ? tt('entry.hidePassword') : tt('entry.showPassword')}
                onClick={() => setShowPassword((value) => !value)}
              >
                <Icon name={showPassword ? 'eyeOff' : 'eye'} size={15} />
              </button>
              <button
                type="button"
                className="dsh-kdbx-inline-icon"
                title={tt('entry.copyPassword')}
                aria-label={tt('entry.copyPassword')}
                onClick={() => void copyValue(draft.password, tt, notify, setLocalError)}
                disabled={!draft.password}
              >
                <Icon name="copy" size={15} />
              </button>
            </div>
            <button type="button" className="dsh-kdbx-btn" onClick={generatePassword}>
              <Icon name="refresh" size={14} /> {tt('entry.generate')}
            </button>
          </div>
          <span className="dsh-kdbx-field-hint">{tt('entry.markedProtected')}</span>
        </div>

        <Field label={tt('entry.url')}>
          <div className="dsh-kdbx-input-row">
            <input
              className="dsh-kdbx-input"
              value={draft.url}
              onChange={(event) => patchDraft({ url: event.target.value })}
              autoComplete="off"
              spellCheck={false}
            />
            {/^https?:\/\//i.test(openUrl) ? (
              <a
                className="dsh-kdbx-btn"
                href={openUrl}
                target="_blank"
                rel="noreferrer"
                title={tt('entry.openUrl')}
              >
                <Icon name="file" size={14} /> {tt('common.open')}
              </a>
            ) : null}
          </div>
        </Field>

        <Field label={tt('entry.notes')}>
          <textarea
            className="dsh-kdbx-input dsh-kdbx-textarea"
            rows={4}
            value={draft.notes}
            onChange={(event) => patchDraft({ notes: event.target.value })}
          />
        </Field>

        <div className="dsh-kdbx-section">
          <div className="dsh-kdbx-section-title">
            <span>{tt('entry.customFields')}</span>
            <button
              type="button"
              className="dsh-kdbx-btn dsh-kdbx-btn-small"
              title={tt('entry.addField')}
              aria-label={tt('entry.addField')}
              onClick={addCustomField}
            >
              <Icon name="plus" size={13} /> {tt('common.add')}
            </button>
          </div>
          {draft.customFields.length === 0 ? (
            <div className="dsh-kdbx-muted">{tt('entry.addField')}</div>
          ) : draft.customFields.map((field, index) => (
            <div className="dsh-kdbx-custom-field" key={field.key}>
              <input
                className="dsh-kdbx-input dsh-kdbx-custom-name"
                placeholder={tt('entry.fieldName')}
                aria-label={tt('entry.fieldName')}
                value={field.name}
                onChange={(event) => editCustomField(index, { name: event.target.value })}
                autoComplete="off"
                spellCheck={false}
              />
              <input
                className="dsh-kdbx-input"
                placeholder={tt('entry.fieldValue')}
                aria-label={tt('entry.fieldValue')}
                type={field.protected ? 'password' : 'text'}
                value={field.value}
                onChange={(event) => editCustomField(index, { value: event.target.value })}
                autoComplete="off"
                spellCheck={false}
              />
              <label className="dsh-kdbx-check dsh-kdbx-custom-protected">
                <input
                  type="checkbox"
                  checked={field.protected}
                  onChange={(event) => editCustomField(index, { protected: event.target.checked })}
                />
                <span>{tt('entry.fieldProtected')}</span>
              </label>
              <button
                type="button"
                className="dsh-kdbx-icon-btn"
                title={tt('common.remove')}
                aria-label={tt('common.remove')}
                onClick={() => removeCustomField(index)}
              >
                <Icon name="close" size={14} />
              </button>
            </div>
          ))}
        </div>

        <Field label={tt('entry.tags')} hint={tt('entry.tagsPlaceholder')}>
          <input
            className="dsh-kdbx-input"
            value={draft.tags}
            onChange={(event) => patchDraft({ tags: event.target.value })}
            autoComplete="off"
          />
        </Field>

        <Field label={tt('entry.group')}>
          <select
            className="dsh-kdbx-input"
            value={draft.groupId}
            onChange={(event) => patchDraft({ groupId: event.target.value })}
          >
            {(groups || []).map((group) => (
              <option
                key={group.id}
                value={group.id}
                disabled={group.isRecycleBin && group.id !== entry.groupId}
              >
                {`${'\u00A0'.repeat(Math.max(0, (group.depth || 0) * 2))}${group.name || '—'}${group.isRecycleBin ? ` (${tt('tree.recycle')})` : ''}`}
              </option>
            ))}
          </select>
        </Field>

        <div className="dsh-kdbx-expiry-row">
          <label className="dsh-kdbx-check">
            <input
              type="checkbox"
              checked={draft.expires}
              onChange={(event) => patchDraft({ expires: event.target.checked })}
            />
            <span>{tt('entry.expires')}</span>
          </label>
          <input
            className="dsh-kdbx-input"
            type="datetime-local"
            aria-label={tt('entry.expiryTime')}
            value={draft.expiryTime}
            disabled={!draft.expires}
            onChange={(event) => patchDraft({ expiryTime: event.target.value })}
          />
        </div>

        <details className="dsh-kdbx-advanced">
          <summary>{tt('entry.advanced')}</summary>
          <Field label={tt('entry.overrideUrl')}>
            <input
              className="dsh-kdbx-input"
              value={draft.overrideUrl}
              onChange={(event) => patchDraft({ overrideUrl: event.target.value })}
              autoComplete="off"
              spellCheck={false}
            />
          </Field>
          <div className="dsh-kdbx-form-grid">
            <Field label={tt('entry.icon')}>
              <input
                className="dsh-kdbx-input"
                type="number"
                min="0"
                max="68"
                value={draft.icon}
                onChange={(event) => patchDraft({ icon: event.target.value })}
              />
            </Field>
            <Field label={tt('entry.fgColor')}>
              <input
                className="dsh-kdbx-input"
                placeholder={tt('entry.colorPlaceholder')}
                value={draft.fgColor}
                onChange={(event) => patchDraft({ fgColor: event.target.value })}
                autoComplete="off"
                spellCheck={false}
              />
            </Field>
            <Field label={tt('entry.bgColor')}>
              <input
                className="dsh-kdbx-input"
                placeholder={tt('entry.colorPlaceholder')}
                value={draft.bgColor}
                onChange={(event) => patchDraft({ bgColor: event.target.value })}
                autoComplete="off"
                spellCheck={false}
              />
            </Field>
          </div>
        </details>

        {entry.hasTotp ? <TotpCard tt={tt} vault={vault} entryId={entry.id} notify={notify} /> : null}

        <section className="dsh-kdbx-section">
          <div className="dsh-kdbx-section-title">
            <span><Icon name="file" size={14} /> {tt('entry.attachments')}</span>
            <button
              type="button"
              className="dsh-kdbx-btn dsh-kdbx-btn-small"
              disabled={attachmentBusy}
              title={tt('entry.addAttachment')}
              aria-label={tt('entry.addAttachment')}
              onClick={() => fileInputRef.current?.click()}
            >
              {attachmentBusy ? <Spinner label={tt('entry.uploading')} /> : <><Icon name="upload" size={13} /> {tt('common.attach')}</>}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              className="dsh-kdbx-hidden-input"
              onChange={(event) => void handleUpload(event)}
            />
          </div>
          {attachmentList.length === 0 ? (
            <div className="dsh-kdbx-muted">{tt('entry.noAttachments')}</div>
          ) : (
            <div className="dsh-kdbx-attachment-list">
              {attachmentList.map((attachment) => (
                <div className="dsh-kdbx-attachment-row" key={attachment.name}>
                  <div className="dsh-kdbx-attachment-name">
                    <Icon name="file" size={14} />
                    <span title={attachment.name}>{attachment.name}</span>
                    <span className="dsh-kdbx-muted">{formatBytes(attachment.size)}</span>
                  </div>
                  <div className="dsh-kdbx-row-actions">
                    <button
                      type="button"
                      className="dsh-kdbx-icon-btn"
                      title={tt('entry.download')}
                      aria-label={`${tt('entry.download')} ${attachment.name}`}
                      onClick={() => void downloadAttachment(attachment.name)}
                    >
                      <Icon name="download" size={14} />
                    </button>
                    <button
                      type="button"
                      className="dsh-kdbx-icon-btn"
                      title={tt('entry.deleteAttachment')}
                      aria-label={`${tt('entry.deleteAttachment')} ${attachment.name}`}
                      disabled={attachmentBusy}
                      onClick={() => void deleteAttachment(attachment.name)}
                    >
                      <Icon name="trash" size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="dsh-kdbx-section">
          <div className="dsh-kdbx-section-title">
            <span><Icon name="clock" size={14} /> {tt('entry.history')}</span>
            <button
              type="button"
              className="dsh-kdbx-btn dsh-kdbx-btn-small"
              title={historyOpen ? tt('common.close') : tt('entry.historyLoad')}
              aria-label={historyOpen ? tt('common.close') : tt('entry.historyLoad')}
              onClick={toggleHistory}
            >
              {historyOpen ? tt('common.close') : tt('entry.history')}
            </button>
          </div>
          {historyOpen ? (
            historyLoading ? <Spinner label={tt('common.loading')} /> : historyError ? (
              <div className="dsh-kdbx-inline-error" role="alert">{historyError}</div>
            ) : !history || history.length === 0 ? (
              <div className="dsh-kdbx-muted">{tt('entry.historyEmpty')}</div>
            ) : (
              <div className="dsh-kdbx-history-list">
                {history.map((snapshot) => (
                  <div className="dsh-kdbx-history-row" key={snapshot.index}>
                    <div>
                      <div>{formatDateTime(snapshot.times?.lastModTime || snapshot.lastModTime) || `#${snapshot.index + 1}`}</div>
                      <div className="dsh-kdbx-muted">{entryDisplayTitle(tt, snapshot)}</div>
                    </div>
                    <button
                      type="button"
                      className="dsh-kdbx-btn dsh-kdbx-btn-small"
                      disabled={saving}
                      onClick={() => void restoreHistory(snapshot)}
                    >
                      {tt('entry.restoreHistory')}
                    </button>
                  </div>
                ))}
              </div>
            )
          ) : null}
        </section>
      </div>

      <div className="dsh-kdbx-detail-footer">
        <div className="dsh-kdbx-detail-footer-left">
          {inTrash ? (
            <button
              type="button"
              className="dsh-kdbx-btn"
              disabled={saving}
              title={tt('entry.restore')}
              aria-label={tt('entry.restore')}
              onClick={() => void restoreEntry()}
            >
              <Icon name="unlock" size={14} /> {tt('common.restore')}
            </button>
          ) : null}
        </div>
        <button
          type="button"
          className="dsh-kdbx-btn dsh-kdbx-btn-primary"
          disabled={saving}
          title={tt('entry.save')}
          aria-label={tt('entry.save')}
          onClick={() => void save()}
        >
          {saving ? <Spinner label={tt('entry.saving')} /> : <><Icon name="save" size={14} /> {tt('common.save')}</>}
        </button>
      </div>
      {confirmDialog}
    </div>
  )
}

function groupToDraft(group) {
  return {
    name: group.name || '',
    notes: group.notes || '',
    tags: (group.tags || []).join(', '),
    parentId: group.parentId || '',
  }
}

export function GroupDetails({
  tt,
  vault,
  group,
  groups,
  recycleId,
  recycleAvailable = true,
  onChanged,
  onDeleted,
  notify,
  onError,
  onBackToList,
  onDirtyChange,
  saveRef,
}) {
  const [draft, setDraft] = useState(() => groupToDraft(group))
  const [saving, setSaving] = useState(false)
  const [localError, setLocalError] = useState('')
  const [askConfirm, confirmDialog] = useConfirm(tt)
  const inTrash = Boolean(recycleId && group.parentId === recycleId)
  const permanentDelete = inTrash || !recycleAvailable
  const isRoot = Boolean(group.isRoot)
  const isRecycle = Boolean(group.isRecycleBin)
  const parentOptions = (groups || []).filter((candidate) => candidate.id !== group.id)
  const draftDirty = JSON.stringify(draft) !== JSON.stringify(groupToDraft(group))

  useEffect(() => {
    if (typeof onDirtyChange === 'function') onDirtyChange(draftDirty)
  }, [draftDirty, onDirtyChange])

  useEffect(() => () => {
    if (typeof onDirtyChange === 'function') onDirtyChange(false)
  }, [onDirtyChange])

  async function saveGroup() {
    if (saving) return false
    setLocalError('')
    if (!draft.name.trim()) {
      setLocalError(tt('group.nameRequired'))
      return false
    }
    setSaving(true)
    try {
      const patch = {
        name: draft.name.trim(),
        notes: draft.notes,
        tags: splitTags(draft.tags),
      }
      if (!isRoot && !isRecycle && draft.parentId && draft.parentId !== group.parentId) {
        patch.parentId = draft.parentId
      }
      await post('updateGroup', { vault: vault.id, groupId: group.id, patch })
      const saved = stripOk(await saveVault(vault.id))
      onChanged(saved)
      notify(tt('group.saveSuccess'))
      return true
    } catch (error) {
      setLocalError(describeError(tt, error))
      onError(error)
      return false
    } finally {
      setSaving(false)
    }
  }

  async function deleteGroup() {
    const name = group.name || tt('group.title')
    const confirmed = await askConfirm({
      title: tt('group.delete'),
      message: inTrash
        ? tt('group.deletePermanentConfirm', { name })
        : (!recycleAvailable
          ? tt('group.deleteNoRecycleConfirm', { name })
          : tt('group.deleteConfirm', { name })),
      confirmLabel: tt('common.delete'),
      confirmTitle: permanentDelete ? tt('group.deletePermanently') : tt('group.delete'),
      danger: true,
    })
    if (!confirmed) return
    setLocalError('')
    setSaving(true)
    try {
      await post('deleteGroup', { vault: vault.id, groupId: group.id, permanent: permanentDelete })
      const saved = stripOk(await saveVault(vault.id))
      notify(tt('group.deleteSuccess'))
      onDeleted(saved, group.id)
    } catch (error) {
      setLocalError(describeError(tt, error))
      onError(error)
    } finally {
      setSaving(false)
    }
  }

  async function restoreGroup() {
    setLocalError('')
    setSaving(true)
    try {
      await post('restoreGroup', { vault: vault.id, groupId: group.id })
      const saved = stripOk(await saveVault(vault.id))
      onChanged(saved)
      notify(tt('group.restoreSuccess'))
    } catch (error) {
      setLocalError(describeError(tt, error))
      onError(error)
    } finally {
      setSaving(false)
    }
  }

  async function emptyRecycleBin() {
    const confirmed = await askConfirm({
      title: tt('group.emptyRecycle'),
      message: tt('group.emptyRecycleConfirm'),
      confirmLabel: tt('common.empty'),
      confirmTitle: tt('group.emptyRecycle'),
      danger: true,
    })
    if (!confirmed) return
    setLocalError('')
    setSaving(true)
    try {
      const result = stripOk(await post('emptyRecycleBin', { vault: vault.id }))
      const saved = stripOk(await saveVault(vault.id))
      onChanged(saved)
      notify(tt('group.emptySuccess', { entries: result.removedEntries || 0, groups: result.removedGroups || 0 }))
    } catch (error) {
      setLocalError(describeError(tt, error))
      onError(error)
    } finally {
      setSaving(false)
    }
  }

  if (saveRef) saveRef.current = saveGroup

  return (
    <div className="dsh-kdbx-detail-body">
      <div className="dsh-kdbx-detail-top">
        {onBackToList ? (
          <button
            type="button"
            className="dsh-kdbx-btn dsh-kdbx-mobile-back"
            title={tt('entry.mobileBack')}
            aria-label={tt('entry.mobileBack')}
            onClick={onBackToList}
          >
            <Icon name="back" size={15} /> {tt('common.back')}
          </button>
        ) : null}
        <div className="dsh-kdbx-detail-heading">
          <div className="dsh-kdbx-detail-title">
            <Icon name={isRecycle ? 'trash' : 'folder'} size={18} />
            {isRecycle ? tt('group.recycle') : (group.name || tt('group.title'))}
          </div>
          <div className="dsh-kdbx-muted">
            {tt('group.directEntries', { count: group.directEntryCount ?? 0 })}
            {' · '}
            {tt('group.totalEntries', { count: group.totalEntryCount ?? 0 })}
          </div>
        </div>
      </div>
      <div className="dsh-kdbx-detail-scroll">
        {localError ? <div className="dsh-kdbx-inline-error" role="alert">{localError}</div> : null}
        <Field label={tt('group.title')}>
          <input
            className="dsh-kdbx-input"
            value={draft.name}
            onChange={(event) => setDraft((current) => ({ ...current, name: event.target.value }))}
            autoComplete="off"
          />
        </Field>
        <Field label={tt('group.notes')}>
          <textarea
            className="dsh-kdbx-input dsh-kdbx-textarea"
            rows={4}
            value={draft.notes}
            onChange={(event) => setDraft((current) => ({ ...current, notes: event.target.value }))}
          />
        </Field>
        <Field label={tt('group.tags')} hint={tt('entry.tagsPlaceholder')}>
          <input
            className="dsh-kdbx-input"
            value={draft.tags}
            onChange={(event) => setDraft((current) => ({ ...current, tags: event.target.value }))}
            autoComplete="off"
          />
        </Field>
        {!isRoot && !isRecycle ? (
          <Field label={tt('group.parent')}>
            <select
              className="dsh-kdbx-input"
              value={draft.parentId}
              onChange={(event) => setDraft((current) => ({ ...current, parentId: event.target.value }))}
            >
              {parentOptions.map((candidate) => (
                <option key={candidate.id} value={candidate.id} disabled={candidate.isRecycleBin}>
                  {`${'\u00A0'.repeat(Math.max(0, (candidate.depth || 0) * 2))}${candidate.name || '—'}`}
                </option>
              ))}
            </select>
          </Field>
        ) : null}
      </div>
      <div className="dsh-kdbx-detail-footer">
        <div className="dsh-kdbx-detail-footer-left">
          {inTrash ? (
            <button
              type="button"
              className="dsh-kdbx-btn"
              disabled={saving}
              title={tt('group.restore')}
              aria-label={tt('group.restore')}
              onClick={() => void restoreGroup()}
            >
              <Icon name="unlock" size={14} /> {tt('common.restore')}
            </button>
          ) : null}
          {isRecycle ? (
            <button
              type="button"
              className="dsh-kdbx-btn dsh-kdbx-btn-danger"
              disabled={saving}
              title={tt('group.emptyRecycle')}
              aria-label={tt('group.emptyRecycle')}
              onClick={() => void emptyRecycleBin()}
            >
              <Icon name="trash" size={14} /> {tt('common.empty')}
            </button>
          ) : null}
          {!isRoot && !isRecycle ? (
            <button
              type="button"
              className="dsh-kdbx-btn dsh-kdbx-btn-danger"
              disabled={saving}
              title={permanentDelete ? tt('group.deletePermanently') : tt('group.delete')}
              aria-label={permanentDelete ? tt('group.deletePermanently') : tt('group.delete')}
              onClick={() => void deleteGroup()}
            >
              <Icon name="trash" size={14} /> {tt('common.delete')}
            </button>
          ) : null}
        </div>
        <button
          type="button"
          className="dsh-kdbx-btn dsh-kdbx-btn-primary"
          disabled={saving}
          title={tt('group.save')}
          aria-label={tt('group.save')}
          onClick={() => void saveGroup()}
        >
          {saving ? <Spinner label={tt('common.saving')} /> : <><Icon name="save" size={14} /> {tt('common.save')}</>}
        </button>
      </div>
      {confirmDialog}
    </div>
  )
}

const DEFAULT_GENERATOR = {
  mode: 'password',
  length: 20,
  lowercase: true,
  uppercase: true,
  digits: true,
  symbols: true,
  excludeAmbiguous: false,
  words: 5,
  separator: '-',
  capitalize: false,
  includeNumber: false,
}

function generatorStrength(bits) {
  const value = Math.max(0, Number(bits) || 0)
  const percent = Math.min(100, Math.max(6, Math.round((value / 128) * 100)))
  if (value < 45) return { key: 'gen.strengthWeak', level: 'weak', percent }
  if (value < 70) return { key: 'gen.strengthFair', level: 'fair', percent }
  if (value < 100) return { key: 'gen.strengthStrong', level: 'strong', percent }
  return { key: 'gen.strengthVeryStrong', level: 'very', percent }
}

function GeneratorRangeField({ label, value, min, max, onChange }) {
  const numeric = Number(value)
  const clamped = Number.isFinite(numeric)
    ? Math.max(min, Math.min(max, Math.round(numeric)))
    : min
  return (
    <label className="dsh-kdbx-generator-slider">
      <span className="dsh-kdbx-generator-slider-head">
        <span className="dsh-kdbx-field-label">{label}</span>
        <span className="dsh-kdbx-generator-slider-value">{clamped}</span>
      </span>
      <input
        className="dsh-kdbx-range"
        type="range"
        min={min}
        max={max}
        step={1}
        value={clamped}
        aria-label={label}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  )
}

export function GeneratorDialog({ tt, onClose, onUse, notify }) {
  const [options, setOptions] = useState(DEFAULT_GENERATOR)
  const optionsRef = useRef(DEFAULT_GENERATOR)
  optionsRef.current = options
  const [result, setResult] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const requestRef = useRef(0)
  const debounceRef = useRef(null)

  async function generate(opts) {
    if (
      opts.mode !== 'passphrase'
      && !opts.lowercase && !opts.uppercase && !opts.digits && !opts.symbols
    ) {
      requestRef.current += 1
      setBusy(false)
      setResult(null)
      setError(tt('gen.needClass'))
      return
    }
    const requestId = ++requestRef.current
    setBusy(true)
    setError('')
    try {
      const payload = stripOk(await post('generatePassword', {
        mode: opts.mode,
        length: opts.length,
        lowercase: opts.lowercase,
        uppercase: opts.uppercase,
        digits: opts.digits,
        symbols: opts.symbols,
        excludeAmbiguous: opts.excludeAmbiguous,
        words: opts.words,
        separator: opts.separator,
        capitalize: opts.capitalize,
        includeNumber: opts.includeNumber,
      }))
      if (requestId !== requestRef.current) return
      setResult(payload)
    } catch (err) {
      if (requestId !== requestRef.current) return
      setResult(null)
      setError(tt('gen.error', { message: describeError(tt, err) }))
    } finally {
      if (requestId === requestRef.current) setBusy(false)
    }
  }

  useEffect(() => {
    void generate(DEFAULT_GENERATOR)
    return () => {
      requestRef.current += 1
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [])

  function scheduleGenerate(next) {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      debounceRef.current = null
      void generate(next)
    }, 150)
  }

  function setOption(key, value) {
    const next = { ...optionsRef.current, [key]: value }
    optionsRef.current = next
    setOptions(next)
    requestRef.current += 1
    setBusy(true)
    setError('')
    scheduleGenerate(next)
  }

  function regenerate() {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
      debounceRef.current = null
    }
    void generate(optionsRef.current)
  }

  async function useResult() {
    if (!result || !result.value) return
    if (typeof onUse === 'function') onUse(result.value)
    onClose()
  }

  const strength = result ? generatorStrength(result.entropyBits) : null
  const resultReady = Boolean(result && result.value) && !busy

  return (
    <Modal
      title={tt('gen.title')}
      onClose={onClose}
      tt={tt}
      footer={(
        <>
          <button type="button" className="dsh-kdbx-btn" onClick={onClose}>{tt('common.close')}</button>
          <button
            type="button"
            className={`dsh-kdbx-btn${typeof onUse === 'function' ? '' : ' dsh-kdbx-btn-primary'}`}
            disabled={!resultReady}
            onClick={() => void copyText(result.value).then((copied) => notify(tt(copied ? 'gen.copied' : 'common.copyFailed')))}
          >
            <Icon name="copy" size={14} /> {tt('common.copy')}
          </button>
          {typeof onUse === 'function' ? (
            <button
              type="button"
              className="dsh-kdbx-btn dsh-kdbx-btn-primary"
              disabled={!resultReady}
              title={tt('gen.use')}
              aria-label={tt('gen.use')}
              onClick={() => void useResult()}
            >
              {tt('common.use')}
            </button>
          ) : null}
        </>
      )}
    >
      <div className="dsh-kdbx-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={options.mode === 'password'}
          title={tt('gen.modePassword')}
          aria-label={tt('gen.modePassword')}
          className={`dsh-kdbx-tab${options.mode === 'password' ? ' dsh-kdbx-tab-active' : ''}`}
          onClick={() => setOption('mode', 'password')}
        >
          {tt('gen.modePasswordShort')}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={options.mode === 'passphrase'}
          title={tt('gen.modePassphrase')}
          aria-label={tt('gen.modePassphrase')}
          className={`dsh-kdbx-tab${options.mode === 'passphrase' ? ' dsh-kdbx-tab-active' : ''}`}
          onClick={() => setOption('mode', 'passphrase')}
        >
          {tt('gen.modePassphrase')}
        </button>
      </div>
      {error ? <div className="dsh-kdbx-inline-error" role="alert">{error}</div> : null}
      <div className="dsh-kdbx-generator-result" aria-live="polite" aria-busy={busy ? 'true' : undefined}>
        <div className="dsh-kdbx-generator-result-head">
          <span className="dsh-kdbx-field-label">{tt('gen.result')}</span>
          <div className="dsh-kdbx-generator-result-actions">
            {busy ? <Spinner label={tt('gen.generating')} /> : null}
            <button
              type="button"
              className="dsh-kdbx-btn dsh-kdbx-btn-small dsh-kdbx-generator-again"
              disabled={busy}
              title={tt('gen.anotherTitle')}
              aria-label={tt('gen.anotherTitle')}
              onClick={regenerate}
            >
              <Icon name="refresh" size={12} /> {tt('gen.another')}
            </button>
          </div>
        </div>
        <div className={`dsh-kdbx-generator-value${busy ? ' dsh-kdbx-generator-value-busy' : ''}`}>
          {result?.value || '—'}
        </div>
        {result ? (
          <div className="dsh-kdbx-generator-meta">
            <span>{tt('gen.entropy', { bits: result.entropyBits })}</span>
            <span>{tt('gen.lengthInfo', { length: result.length })}</span>
            {strength ? (
              <span className="dsh-kdbx-generator-strength" data-level={strength.level}>
                {tt(strength.key)}
              </span>
            ) : null}
          </div>
        ) : null}
        {strength ? (
          <div className="dsh-kdbx-generator-meter" aria-hidden="true">
            <span data-level={strength.level} style={{ width: `${strength.percent}%` }} />
          </div>
        ) : null}
      </div>
      {options.mode === 'password' ? (
        <>
          <GeneratorRangeField
            label={tt('gen.length')}
            value={options.length}
            min={4}
            max={256}
            onChange={(value) => setOption('length', value)}
          />
          <div className="dsh-kdbx-check-grid">
            <Switch label={tt('gen.lowercaseShort')} title={tt('gen.lowercase')} checked={options.lowercase} onChange={(value) => setOption('lowercase', value)} />
            <Switch label={tt('gen.uppercaseShort')} title={tt('gen.uppercase')} checked={options.uppercase} onChange={(value) => setOption('uppercase', value)} />
            <Switch label={tt('gen.digits')} title={tt('gen.digits')} checked={options.digits} onChange={(value) => setOption('digits', value)} />
            <Switch label={tt('gen.symbols')} title={tt('gen.symbols')} checked={options.symbols} onChange={(value) => setOption('symbols', value)} />
            <Switch label={tt('gen.excludeAmbiguousShort')} title={tt('gen.excludeAmbiguous')} checked={options.excludeAmbiguous} onChange={(value) => setOption('excludeAmbiguous', value)} />
          </div>
        </>
      ) : (
        <>
          <div className="dsh-kdbx-form-grid">
            <GeneratorRangeField
              label={tt('gen.words')}
              value={options.words}
              min={2}
              max={20}
              onChange={(value) => setOption('words', value)}
            />
            <Field label={tt('gen.separator')}>
              <input
                className="dsh-kdbx-input"
                maxLength={8}
                value={options.separator}
                onChange={(event) => setOption('separator', event.target.value)}
              />
            </Field>
          </div>
          <div className="dsh-kdbx-check-grid">
            <Switch label={tt('gen.capitalizeShort')} title={tt('gen.capitalize')} checked={options.capitalize} onChange={(value) => setOption('capitalize', value)} />
            <Switch label={tt('gen.includeNumberShort')} title={tt('gen.includeNumber')} checked={options.includeNumber} onChange={(value) => setOption('includeNumber', value)} />
          </div>
        </>
      )}
    </Modal>
  )
}

function kdfSelection(algorithm) {
  const value = String(algorithm || '').toLowerCase()
  if (value.includes('argon2id')) return 'argon2id'
  if (value.includes('argon2d')) return 'argon2d'
  return 'aes'
}

const HOST_AUTO_SAVE_OPS = new Set(['cleanup', 'setVersion', 'setKdf', 'merge', 'mergeUploaded'])

export function PluginSettingsDialog({
  tt,
  config,
  onConfigChange,
  notify,
  onClose,
}) {
  const [minutes, setMinutes] = useState(String(config?.autoLockMinutes ?? 15))
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    setMinutes(String(config?.autoLockMinutes ?? 15))
  }, [config?.autoLockMinutes])

  async function saveSettings() {
    const value = Number(minutes)
    if (!Number.isInteger(value) || value < 0 || value > 1440) {
      setError(tt('settings.autoLockInvalid'))
      return
    }
    setBusy(true)
    setError('')
    try {
      const result = stripOk(await post('updateSettings', { autoLockMinutes: value }))
      if (result && result.config) onConfigChange?.(result.config)
      saveAutoLockSetting(value)
      notify?.(tt('settings.autoLockSaved'))
      onClose?.()
    } catch (err) {
      setError(describeError(tt, err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal
      title={tt('settings.pluginTitle')}
      onClose={onClose}
      tt={tt}
      footer={(
        <>
          <button type="button" className="dsh-kdbx-btn" disabled={busy} onClick={onClose}>
            {tt('common.close')}
          </button>
          <button type="button" className="dsh-kdbx-btn dsh-kdbx-btn-primary" disabled={busy} onClick={() => void saveSettings()}>
            {busy ? <Spinner label={tt('common.saving')} /> : tt('common.save')}
          </button>
        </>
      )}
    >
      {error ? <div className="dsh-kdbx-inline-error" role="alert">{error}</div> : null}
      <section className="dsh-kdbx-settings-section">
        <h3 className="dsh-kdbx-settings-heading">{tt('settings.general')}</h3>
        <Field label={tt('settings.autoLock')}>
          <input
            className="dsh-kdbx-input"
            type="number"
            min="0"
            max="1440"
            step="1"
            value={minutes}
            onChange={(event) => {
              setMinutes(event.target.value)
              if (error) setError('')
            }}
            style={{ maxWidth: 160 }}
          />
        </Field>
        <div className="dsh-kdbx-field-hint">{tt('settings.autoLockHint')}</div>
      </section>
    </Modal>
  )
}

export function VaultSettingsDialog({
  tt,
  vault,
  config,
  onQueueDownload,
  onClose,
  onChanged,
  onReloaded,
  notify,
  onError,
}) {
  const [info, setInfo] = useState(vault)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [pending, setPending] = useState(null)
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [newKeyFile, setNewKeyFile] = useState(null)
  const [keyTarget, setKeyTarget] = useState(null)
  const [generateKeyFile, setGenerateKeyFile] = useState(false)
  const [removeKeyFile, setRemoveKeyFile] = useState(false)
  const [removePassword, setRemovePassword] = useState(false)
  const [version, setVersion] = useState(info.version?.major || 4)
  const [kdf, setKdf] = useState(kdfSelection(info.kdf?.algorithm))
  const [mergeFile, setMergeFile] = useState(null)
  const [mergePassword, setMergePassword] = useState('')
  const [mergeKeyFile, setMergeKeyFile] = useState(null)
  const pendingRef = useRef(null)
  const pendingCancelRef = useRef(null)
  const localFile = useLocalFile(vault.id)
  const canSaveHandle = canSaveWithHandle()
  const managedHostVault = Boolean(info.managed)

  useEffect(() => {
    setVersion(info.version?.major || 4)
    setKdf(kdfSelection(info.kdf?.algorithm))
  }, [info.version?.major, info.kdf?.algorithm])

  useEffect(() => {
    if (!pending) return
    pendingRef.current?.scrollIntoView?.({ block: 'nearest' })
    pendingCancelRef.current?.focus?.()
  }, [pending])

  async function chooseNewKeyFile() {
    try {
      if (generateKeyFile) {
        if (managedHostVault) return
        const base = String(localFile?.fileName || info.fileName || 'vault.kdbx').replace(/\.kdbx$/i, '') || 'vault'
        const choice = await pickLocalSave({
          suggestedName: `${base}.key`,
          description: tt('local.keyFileDescription'),
        })
        if (choice) setKeyTarget(choice)
      } else {
        const selected = await pickLocalFile({
          description: tt('local.keyFileDescription'),
        })
        if (!selected) return
        if (selected.file.size > 1024 * 1024) {
          setError(tt('errors.keyfile'))
          return
        }
        setNewKeyFile(selected)
      }
    } catch (err) {
      setError(describeError(tt, err))
    }
  }

  async function chooseMergeFile() {
    try {
      const selected = await pickLocalFile({
        description: tt('local.mergeDescription'),
        extensions: ['.kdbx'],
      })
      if (selected) setMergeFile(selected)
    } catch (err) {
      setError(describeError(tt, err))
    }
  }

  async function chooseMergeKeyFile() {
    try {
      const selected = await pickLocalFile({
        description: tt('local.keyFileDescription'),
      })
      if (!selected) return
      if (selected.file.size > 1024 * 1024) {
        setError(tt('errors.keyfile'))
        return
      }
      setMergeKeyFile(selected)
    } catch (err) {
      setError(describeError(tt, err))
    }
  }

  function toggleGenerateKeyFile(checked) {
    setGenerateKeyFile(checked)
    setNewKeyFile(null)
    if (!checked) setKeyTarget(null)
  }

  async function refreshInfo() {
    const next = stripOk(await post('info', { vault: vault.id }))
    setInfo(next)
    onChanged(next)
    return next
  }

  async function run(op, payload, { save = false, successKey, messageParams = {}, refresh = true, reloadView = false } = {}) {
    setBusy(true)
    setError('')
    setPending(null)
    try {
      await post(op, { vault: vault.id, ...payload })
      if (save) await saveVault(vault.id)
      else if (HOST_AUTO_SAVE_OPS.has(op)) await syncVaultAfterHostSave(vault.id)
      if (refresh) await refreshInfo()
      notify(tt(successKey, messageParams))
      if (reloadView) onReloaded?.()
      return true
    } catch (err) {
      setError(describeError(tt, err))
      onError(err)
      return false
    } finally {
      setBusy(false)
    }
  }

  async function applyCredentials() {
    if (removePassword && newPassword) {
      setError(tt('settings.passwordConflict'))
      return
    }
    if (newPassword !== confirmPassword) {
      setError(tt('settings.passwordMismatch'))
      return
    }
    if (!newPassword && !removePassword && !newKeyFile && !removeKeyFile && !generateKeyFile) {
      setError(tt('settings.needChange'))
      return
    }
    setBusy(true)
    setError('')
    try {
      const keyFileBase64 = !generateKeyFile && newKeyFile ? await readFileBase64(newKeyFile.file) : undefined
      const response = await post('changeCredentials', {
        vault: vault.id,
        newPassword: removePassword ? '' : (newPassword || undefined),
        keyFileBase64,
        generateKeyFile,
        removeKeyFile,
      })
      const result = stripOk(response)
      await syncVaultAfterHostSave(vault.id)
      if (managedHostVault) {
        updateRecentHostKeyFile(result.path || vault.path, result.keyFile?.path || null)
      } else if (result.generatedKeyFile) {
        let keyFileSaved = false
        if (keyTarget?.handle) {
          try {
            await writeHandle(keyTarget.handle, result.generatedKeyFile.dataBase64)
            keyFileSaved = true
          } catch {
            keyFileSaved = false
          }
        }
        if (!keyFileSaved) {
          onQueueDownload?.({
            fileName: result.generatedKeyFile.fileName,
            dataBase64: result.generatedKeyFile.dataBase64,
            message: tt('download.keyFileHint', { name: result.generatedKeyFile.fileName }),
          })
        }
      }
      await refreshInfo()
      setNewPassword('')
      setConfirmPassword('')
      setNewKeyFile(null)
      setKeyTarget(null)
      setGenerateKeyFile(false)
      setRemoveKeyFile(false)
      setRemovePassword(false)
      notify(tt('settings.credentialsSuccess'))
    } catch (err) {
      setError(describeError(tt, err))
      onError(err)
    } finally {
      setBusy(false)
    }
  }

  async function forgetCredential() {
    setBusy(true)
    setError('')
    setPending(null)
    try {
      await post('forgetCredential', { vault: vault.id })
      await refreshInfo()
      notify(tt('settings.forgetSuccess'))
    } catch (err) {
      setError(describeError(tt, err))
      onError(err)
    } finally {
      setBusy(false)
    }
  }

  async function reloadFromDisk() {
    setBusy(true)
    setError('')
    setPending(null)
    try {
      const reloaded = (info.temporary || localFile)
        ? await reloadVaultFromLocal(vault.id, { force: true })
        : stripOk(await post('reload', { vault: vault.id, force: true }))
      if (!reloaded) return
      await refreshInfo()
      onReloaded?.()
      notify(tt('settings.reloadSuccess'))
    } catch (err) {
      setError(describeError(tt, err))
      onError(err)
    } finally {
      setBusy(false)
    }
  }

  async function merge() {
    if (!mergeFile) {
      setError(tt('settings.mergePathRequired'))
      return
    }
    const limit = Number(config && config.maxUploadBytes) || 0
    if (limit && mergeFile.file.size > limit) {
      setError(tt('errors.uploadTooLarge', { limit: formatBytes(limit) }))
      return
    }
    setBusy(true)
    setError('')
    setPending(null)
    try {
      const dataBase64 = await readFileBase64(mergeFile.file)
      const keyFileBase64 = mergeKeyFile ? await readFileBase64(mergeKeyFile.file) : undefined
      await post('mergeUploaded', {
        vault: vault.id,
        fileName: mergeFile.fileName,
        dataBase64,
        password: mergePassword || undefined,
        keyFileBase64,
      })
      await syncVaultAfterHostSave(vault.id)
      await refreshInfo()
      notify(tt('settings.mergeSuccess'))
      setMergePassword('')
      setMergeKeyFile(null)
      setMergeFile(null)
      onReloaded?.()
    } catch (err) {
      setError(describeError(tt, err))
      onError(err)
    } finally {
      setBusy(false)
    }
  }

  const kdfText = kdfSummary(tt, info.kdf)
  const kdbx3 = info.version?.major === 3
  const isRecycle = Boolean(info.recycleBinEnabled && info.recycleBinId)

  return (
    <Modal
      title={tt('settings.title')}
      onClose={onClose}
      tt={tt}
      wide
      footer={<button type="button" className="dsh-kdbx-btn" onClick={onClose}>{tt('settings.close')}</button>}
    >
      {error ? <div className="dsh-kdbx-inline-error" role="alert">{error}</div> : null}
      {pending ? (
        <div ref={pendingRef} className="dsh-kdbx-warning-block" role="alertdialog" aria-label={tt('common.confirmTitle')}>
          <div><Icon name="warning" size={16} /> {pending.message}</div>
          <div className="dsh-kdbx-warning-actions">
            <button ref={pendingCancelRef} type="button" className="dsh-kdbx-btn" disabled={busy} onClick={() => setPending(null)}>
              {tt('common.cancel')}
            </button>
            <button
              type="button"
              className="dsh-kdbx-btn dsh-kdbx-btn-danger"
              disabled={busy}
              title={pending.confirmTitle || pending.confirmLabel}
              aria-label={pending.confirmTitle || pending.confirmLabel}
              onClick={() => void pending.run()}
            >
              {pending.confirmLabel}
            </button>
          </div>
        </div>
      ) : null}

      <section className="dsh-kdbx-settings-section">
        <h3 className="dsh-kdbx-settings-heading">{tt('settings.overview')}</h3>
        <div className="dsh-kdbx-kv">
          <div><span>{tt('settings.name')}</span><strong>{info.name || tt('entry.untitled')}</strong></div>
          <div>
            <span>{tt('settings.path')}</span>
            <code title={info.temporary ? info.fileName : info.path}>
              {info.temporary ? tt('settings.temporaryCopy') : info.path}
            </code>
          </div>
          {info.keyFile ? (
            <div>
              <span>{tt('settings.keyFile')}</span>
              <code title={info.keyFile.path}>{info.keyFile.path}</code>
            </div>
          ) : null}
          {localFile ? (
            <div>
              <span>{tt('settings.localFile')}</span>
              <strong>
                {`${localFile.fileName} · ${localFile.handle ? tt('settings.localFileHandle') : tt('settings.localFilePending')}`}
              </strong>
            </div>
          ) : null}
          <div><span>{tt('settings.format')}</span><strong>{info.format}</strong></div>
          <div><span>{tt('settings.kdf')}</span><strong>{kdfText}</strong></div>
          <div><span>{tt('settings.cipher')}</span><strong>{info.cipher}</strong></div>
          <div><span>{tt('settings.entries')}</span><strong>{info.entryCount}</strong></div>
          <div><span>{tt('settings.groups')}</span><strong>{info.groupCount}</strong></div>
          <div>
            <span>{tt('settings.savedCredential')}</span>
            <strong>{info.savedCredential ? tt('settings.savedYes') : tt('settings.savedNo')}</strong>
          </div>
        </div>
        <div className="dsh-kdbx-field-hint">{agentAccessSummary(tt, config)}</div>
      </section>

      <section className="dsh-kdbx-settings-section">
        <h3 className="dsh-kdbx-settings-heading">{tt('settings.credentials')}</h3>
        <div className="dsh-kdbx-form-grid">
          <Field label={tt('settings.newPassword')}>
            <input className="dsh-kdbx-input" type="password" value={newPassword} autoComplete="new-password" onChange={(event) => setNewPassword(event.target.value)} />
          </Field>
          <Field label={tt('settings.confirmPassword')}>
            <input className="dsh-kdbx-input" type="password" value={confirmPassword} autoComplete="new-password" onChange={(event) => setConfirmPassword(event.target.value)} />
          </Field>
        </div>
        <div className="dsh-kdbx-check-grid">
          <label className="dsh-kdbx-check" title={tt('settings.removePassword')}>
            <input type="checkbox" checked={removePassword} onChange={(event) => setRemovePassword(event.target.checked)} />
            <span>{tt('settings.removePasswordShort')}</span>
          </label>
          <label className="dsh-kdbx-check" title={tt('settings.removeKeyFile')}>
            <input type="checkbox" checked={removeKeyFile} onChange={(event) => setRemoveKeyFile(event.target.checked)} />
            <span>{tt('settings.removeKeyFileShort')}</span>
          </label>
        </div>
        {generateKeyFile ? (
          managedHostVault ? (
            <div className="dsh-kdbx-field">
              <span className="dsh-kdbx-field-label">{tt('panel.keyFileTarget')}</span>
              <span className="dsh-kdbx-field-hint">{tt('panel.keyFileSaveHintHost')}</span>
            </div>
          ) : !canSaveHandle ? (
            <div className="dsh-kdbx-field">
              <span className="dsh-kdbx-field-label">{tt('panel.keyFileTarget')}</span>
              <span className="dsh-kdbx-field-hint">{tt('panel.keyFileSaveHint')}</span>
            </div>
          ) : (
            <FileChoice
              tt={tt}
              label={tt('panel.keyFileTarget')}
              value={keyTarget?.fileName || ''}
              detail={tt('local.deviceFile')}
              onChoose={() => void chooseNewKeyFile()}
              onClear={keyTarget ? () => setKeyTarget(null) : undefined}
              chooseLabel={tt('common.choose')}
              chooseTitle={tt('panel.chooseKeyFileTarget')}
              hint={keyTarget ? undefined : tt('panel.keyFileSaveHint')}
              disabled={busy}
            />
          )
        ) : (
          <FileChoice
            tt={tt}
            label={tt('settings.newKeyFile')}
            value={newKeyFile?.fileName || ''}
            detail={tt('local.deviceFile')}
            onChoose={() => void chooseNewKeyFile()}
            onClear={newKeyFile ? () => setNewKeyFile(null) : undefined}
            chooseLabel={tt('common.choose')}
            chooseTitle={tt('panel.chooseKeyFile')}
            disabled={busy}
          />
        )}
        <div className="dsh-kdbx-check-grid">
          <label className="dsh-kdbx-check" title={tt('settings.generateKeyFile')}>
            <input type="checkbox" checked={generateKeyFile} onChange={(event) => toggleGenerateKeyFile(event.target.checked)} />
            <span>{tt('common.generate')}</span>
          </label>
        </div>
        <div className="dsh-kdbx-field-hint">{tt('settings.credentialsHint')}</div>
        <button
          type="button"
          className="dsh-kdbx-btn dsh-kdbx-btn-primary"
          disabled={busy}
          title={tt('settings.applyCredentials')}
          aria-label={tt('settings.applyCredentials')}
          onClick={() => void applyCredentials()}
        >
          {busy ? <Spinner label={tt('common.saving')} /> : tt('common.update')}
        </button>
      </section>

      <section className="dsh-kdbx-settings-section">
        <h3 className="dsh-kdbx-settings-heading">{tt('settings.formatKdf')}</h3>
        <div className="dsh-kdbx-form-grid">
          <Field label={tt('settings.version')}>
            <select className="dsh-kdbx-input" value={version} onChange={(event) => setVersion(Number(event.target.value))}>
              <option value={4}>KDBX 4</option>
              <option value={3}>KDBX 3</option>
            </select>
          </Field>
          <Field label={tt('settings.kdfSelect')} hint={kdbx3 ? tt('settings.kdfUnavailable3') : undefined}>
            <select
              className="dsh-kdbx-input"
              value={kdbx3 ? 'aes' : kdf}
              disabled={kdbx3}
              onChange={(event) => setKdf(event.target.value)}
            >
              <option value="argon2id">Argon2id</option>
              <option value="argon2d">Argon2d</option>
              <option value="aes">AES-KDF</option>
            </select>
          </Field>
        </div>
        <div className="dsh-kdbx-field-hint">{tt('settings.formatHint')}</div>
        <div className="dsh-kdbx-button-row">
          <button
            type="button"
            className="dsh-kdbx-btn"
            disabled={busy || version === (info.version?.major || 4)}
            title={tt('settings.applyVersion')}
            aria-label={tt('settings.applyVersion')}
            onClick={() => void run('setVersion', { version }, { successKey: 'settings.versionSuccess' })}
          >
            {tt('common.apply')}
          </button>
          <button
            type="button"
            className="dsh-kdbx-btn"
            disabled={busy || kdbx3 || kdf === kdfSelection(info.kdf?.algorithm)}
            title={tt('settings.applyKdf')}
            aria-label={tt('settings.applyKdf')}
            onClick={() => void run('setKdf', { kdf }, { successKey: 'settings.kdfSuccess' })}
          >
            {tt('common.apply')}
          </button>
        </div>
      </section>

      <section className="dsh-kdbx-settings-section">
        <h3 className="dsh-kdbx-settings-heading">{tt('settings.maintenance')}</h3>
        <div className="dsh-kdbx-muted">{tt('settings.cleanupHint')}</div>
        <div className="dsh-kdbx-button-row">
          <button
            type="button"
            className="dsh-kdbx-btn"
            disabled={busy}
            title={tt('settings.cleanup')}
            aria-label={tt('settings.cleanup')}
            onClick={() => setPending({
              message: tt('settings.confirmCleanup'),
              confirmLabel: tt('settings.confirm'),
              run: () => run('cleanup', {}, { successKey: 'settings.cleanupSuccess' }),
            })}
          >
            {tt('common.cleanup')}
          </button>
          {isRecycle ? (
            <button
              type="button"
              className="dsh-kdbx-btn dsh-kdbx-btn-danger"
              disabled={busy}
              title={tt('settings.emptyRecycle')}
              aria-label={tt('settings.emptyRecycle')}
              onClick={() => setPending({
                message: tt('settings.confirmEmpty'),
                confirmLabel: tt('settings.confirm'),
                run: () => run('emptyRecycleBin', {}, { save: true, successKey: 'settings.emptySuccess', reloadView: true }),
              })}
            >
              {tt('common.empty')}
            </button>
          ) : (
            <button
              type="button"
              className="dsh-kdbx-btn"
              disabled={busy}
              title={tt('settings.createRecycle')}
              aria-label={tt('settings.createRecycle')}
              onClick={() => void run('createRecycleBin', {}, { save: true, successKey: 'settings.createRecycleSuccess' })}
            >
              {tt('common.create')}
            </button>
          )}
        </div>
        <div className="dsh-kdbx-muted">{tt('settings.reloadHint')}</div>
        <div className="dsh-kdbx-button-row">
          <button
            type="button"
            className="dsh-kdbx-btn"
            disabled={busy}
            title={tt('settings.reload')}
            aria-label={tt('settings.reload')}
            onClick={() => setPending({
              message: tt('settings.confirmReload'),
              confirmLabel: tt('settings.confirm'),
              run: () => reloadFromDisk(),
            })}
          >
            <Icon name="refresh" size={14} /> {tt('common.reload')}
          </button>
        </div>
        <div className="dsh-kdbx-muted">{tt('settings.forgetCredentialHint')}</div>
        <div className="dsh-kdbx-button-row">
          <button
            type="button"
            className="dsh-kdbx-btn"
            disabled={busy || !info.savedCredential}
            title={tt('settings.forgetCredential')}
            aria-label={tt('settings.forgetCredential')}
            onClick={() => setPending({
              message: tt('settings.confirmForget'),
              confirmLabel: tt('settings.confirm'),
              run: () => forgetCredential(),
            })}
          >
            {tt('common.remove')}
          </button>
        </div>
      </section>

      <section className="dsh-kdbx-settings-section">
        <h3 className="dsh-kdbx-settings-heading">{tt('settings.merge')}</h3>
        <div className="dsh-kdbx-muted">{tt('settings.mergeHint')}</div>
        <FileChoice
          tt={tt}
          label={tt('settings.mergePath')}
          value={mergeFile?.fileName || ''}
          detail={tt('local.deviceFile')}
          onChoose={() => void chooseMergeFile()}
          onClear={mergeFile ? () => setMergeFile(null) : undefined}
          chooseLabel={tt('common.choose')}
          chooseTitle={tt('settings.mergePath')}
          disabled={busy}
        />
        <div className="dsh-kdbx-form-grid">
          <Field label={tt('settings.mergePassword')}>
            <input className="dsh-kdbx-input" type="password" value={mergePassword} onChange={(event) => setMergePassword(event.target.value)} autoComplete="off" />
          </Field>
          <FileChoice
            tt={tt}
            label={tt('settings.mergeKeyFile')}
            value={mergeKeyFile?.fileName || ''}
            detail={tt('local.deviceFile')}
            onChoose={() => void chooseMergeKeyFile()}
            onClear={mergeKeyFile ? () => setMergeKeyFile(null) : undefined}
            chooseLabel={tt('common.choose')}
            chooseTitle={tt('panel.chooseKeyFile')}
            disabled={busy}
          />
        </div>
        <button
          type="button"
          className="dsh-kdbx-btn dsh-kdbx-btn-primary"
          disabled={busy}
          title={tt('settings.mergeButton')}
          aria-label={tt('settings.mergeButton')}
          onClick={() => void merge()}
        >
          {tt('common.merge')}
        </button>
      </section>
    </Modal>
  )
}
