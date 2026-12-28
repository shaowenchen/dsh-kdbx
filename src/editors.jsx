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
import { updateRecentHostKeyFile } from './recents.js'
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
  useConfirm,
} from './ui.jsx'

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
        <IconButton icon="copy" label="Copy TOTP code" size={16} onClick={() => void copyValue(totp.code, tt, notify, notify)} />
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
      confirmLabel: permanentDelete ? tt('entry.deletePermanently') : tt('common.delete'),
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

  return (
    <div className="dsh-kdbx-detail-body">
      <div className="dsh-kdbx-detail-top">
        {onBackToList ? (
          <IconButton
            icon="back"
            label="Back to list"
            size={16}
            className="dsh-kdbx-mobile-back"
            onClick={onBackToList}
          />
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
                title={showPassword ? 'Hide password' : 'Show password'}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((value) => !value)}
              >
                <Icon name={showPassword ? 'eyeOff' : 'eye'} size={16} />
              </button>
              <button
                type="button"
                className="dsh-kdbx-inline-icon"
                title="Copy password"
                aria-label="Copy password"
                onClick={() => void copyValue(draft.password, tt, notify, setLocalError)}
                disabled={!draft.password}
              >
                <Icon name="copy" size={16} />
              </button>
            </div>
            <IconToolButton icon="refresh" label="Generate password" size={16} onClick={generatePassword} />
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
                className="dsh-kdbx-btn dsh-kdbx-btn-icon"
                href={openUrl}
                target="_blank"
                rel="noreferrer"
                title="Open URL"
                aria-label="Open URL"
              >
                <Icon name="external" size={16} />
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
            <IconToolButton icon="plus" label="Add field" small size={16} onClick={addCustomField} />
          </div>
          {draft.customFields.length === 0 ? (
            <div className="dsh-kdbx-muted">{tt('entry.noCustomFields')}</div>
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
              <Switch
                icon="lock"
                title="Protected field"
                label={tt('entry.fieldProtected')}
                className="dsh-kdbx-custom-protected"
                checked={field.protected}
                onChange={(value) => editCustomField(index, { protected: value })}
              />
              <IconButton icon="close" label="Remove field" size={16} onClick={() => removeCustomField(index)} />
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
          <Switch
            icon="clock"
            title="Expires"
            label={tt('entry.expires')}
            checked={draft.expires}
            onChange={(value) => patchDraft({ expires: value })}
          />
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
            <IconToolButton
              icon="upload"
              label="Add attachment"
              small
              size={16}
              busy={attachmentBusy}
              onClick={() => fileInputRef.current?.click()}
            />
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
                    <IconButton
                      icon="download"
                      label={`Download ${attachment.name}`}
                      size={16}
                      onClick={() => void downloadAttachment(attachment.name)}
                    />
                    <IconButton
                      icon="trash"
                      label={`Delete ${attachment.name}`}
                      size={16}
                      disabled={attachmentBusy}
                      onClick={() => void deleteAttachment(attachment.name)}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="dsh-kdbx-section">
          <div className="dsh-kdbx-section-title">
            <span><Icon name="clock" size={14} /> {tt('entry.history')}</span>
            <IconToolButton
              icon={historyOpen ? 'chevronUp' : 'chevronDown'}
              label={historyOpen ? 'Hide history' : 'Show history'}
              small
              size={16}
              onClick={toggleHistory}
            />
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
                    <IconToolButton
                      icon="refresh"
                      label="Restore history"
                      small
                      size={16}
                      disabled={saving}
                      onClick={() => void restoreHistory(snapshot)}
                    />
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
            <IconToolButton icon="unlock" label="Restore entry" size={18} disabled={saving} onClick={() => void restoreEntry()} />
          ) : null}
          <IconToolButton
            icon="trash"
            label={permanentDelete ? 'Delete permanently' : 'Delete entry'}
            variant="danger"
            size={18}
            disabled={saving}
            onClick={() => void deleteEntry()}
          />
        </div>
        <IconToolButton
          icon="save"
          label="Save entry"
          variant="primary"
          size={18}
          busy={saving}
          disabled={saving}
          onClick={() => void save()}
        />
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
      confirmLabel: permanentDelete ? tt('group.deletePermanently') : tt('common.delete'),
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
      confirmLabel: tt('group.emptyRecycle'),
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
          <IconButton
            icon="back"
            label="Back to list"
            size={16}
            className="dsh-kdbx-mobile-back"
            onClick={onBackToList}
          />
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
            <IconToolButton icon="unlock" label="Restore group" size={18} disabled={saving} onClick={() => void restoreGroup()} />
          ) : null}
          {isRecycle ? (
            <IconToolButton
              icon="trash"
              label="Empty recycle bin"
              variant="danger"
              size={18}
              disabled={saving}
              onClick={() => void emptyRecycleBin()}
            />
          ) : null}
          {!isRoot && !isRecycle ? (
            <IconToolButton
              icon="trash"
              label={permanentDelete ? 'Delete permanently' : 'Delete group'}
              variant="danger"
              size={18}
              disabled={saving}
              onClick={() => void deleteGroup()}
            />
          ) : null}
        </div>
        <IconToolButton
          icon="save"
          label="Save group"
          variant="primary"
          size={18}
          busy={saving}
          disabled={saving}
          onClick={() => void saveGroup()}
        />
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

export function GeneratorDialog({ tt, onClose, onUse, notify }) {
  const [options, setOptions] = useState(DEFAULT_GENERATOR)
  const [result, setResult] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function generate(opts) {
    if (
      opts.mode !== 'passphrase'
      && !opts.lowercase && !opts.uppercase && !opts.digits && !opts.symbols
    ) {
      setError(tt('gen.needClass'))
      return
    }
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
      setResult(payload)
    } catch (err) {
      setError(tt('gen.error', { message: describeError(tt, err) }))
    } finally {
      setBusy(false)
    }
  }

  useEffect(() => {
    void generate(DEFAULT_GENERATOR)
  }, [])

  function setOption(key, value) {
    setOptions((current) => ({ ...current, [key]: value }))
    setResult(null)
    setError('')
  }

  async function useResult() {
    if (!result || !result.value) return
    if (typeof onUse === 'function') onUse(result.value)
    onClose()
  }

  return (
    <Modal
      title={tt('gen.title')}
      onClose={onClose}
      tt={tt}
      footer={(
        <>
          <button type="button" className="dsh-kdbx-btn" title="Close" aria-label="Close" onClick={onClose}>{tt('common.close')}</button>
          <IconToolButton
            icon="copy"
            label="Copy"
            size={18}
            disabled={!result || !result.value}
            onClick={() => void copyText(result.value).then((copied) => notify(tt(copied ? 'gen.copied' : 'common.copyFailed')))}
          />
          {typeof onUse === 'function' ? (
            <IconToolButton
              icon="check"
              label="Use in entry"
              size={18}
              disabled={!result || !result.value}
              onClick={() => void useResult()}
            />
          ) : null}
          <IconToolButton
            icon="refresh"
            label="Regenerate"
            variant="primary"
            size={18}
            busy={busy}
            disabled={busy}
            onClick={() => void generate(options)}
          />
        </>
      )}
    >
      <div className="dsh-kdbx-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={options.mode === 'password'}
          title="Password mode"
          aria-label="Password mode"
          className={`dsh-kdbx-tab${options.mode === 'password' ? ' dsh-kdbx-tab-active' : ''}`}
          onClick={() => setOption('mode', 'password')}
        >
          <Icon name="key" size={18} />
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={options.mode === 'passphrase'}
          title="Passphrase mode"
          aria-label="Passphrase mode"
          className={`dsh-kdbx-tab${options.mode === 'passphrase' ? ' dsh-kdbx-tab-active' : ''}`}
          onClick={() => setOption('mode', 'passphrase')}
        >
          <Icon name="lines" size={18} />
        </button>
      </div>
      {error ? <div className="dsh-kdbx-inline-error" role="alert">{error}</div> : null}
      <div className="dsh-kdbx-generator-result" aria-live="polite">
        <div className="dsh-kdbx-field-label">{tt('gen.result')}</div>
        <div className="dsh-kdbx-generator-value">
          {busy ? <Spinner label={tt('common.loading')} /> : (result?.value || '—')}
        </div>
        {result?.entropyBits ? (
          <div className="dsh-kdbx-muted">{tt('gen.entropy', { bits: result.entropyBits })}</div>
        ) : null}
      </div>
      {options.mode === 'password' ? (
        <>
          <Field label={tt('gen.length')}>
            <input
              className="dsh-kdbx-input"
              type="number"
              min="4"
              max="256"
              value={options.length}
              onChange={(event) => setOption('length', Number(event.target.value))}
            />
          </Field>
          <div className="dsh-kdbx-check-grid">
            <Switch icon="lowercase" title="Lowercase letters" label={tt('gen.lowercase')} checked={options.lowercase} onChange={(value) => setOption('lowercase', value)} />
            <Switch icon="uppercase" title="Uppercase letters" label={tt('gen.uppercase')} checked={options.uppercase} onChange={(value) => setOption('uppercase', value)} />
            <Switch icon="digits" title="Digits" label={tt('gen.digits')} checked={options.digits} onChange={(value) => setOption('digits', value)} />
            <Switch icon="symbols" title="Symbols" label={tt('gen.symbols')} checked={options.symbols} onChange={(value) => setOption('symbols', value)} />
            <Switch icon="ambiguous" title="Exclude ambiguous characters" label={tt('gen.excludeAmbiguous')} checked={options.excludeAmbiguous} onChange={(value) => setOption('excludeAmbiguous', value)} />
          </div>
          <IconToolButton icon="refresh" label="Generate" size={18} onClick={() => void generate(options)} />
        </>
      ) : (
        <>
          <div className="dsh-kdbx-form-grid">
            <Field label={tt('gen.words')}>
              <input
                className="dsh-kdbx-input"
                type="number"
                min="2"
                max="20"
                value={options.words}
                onChange={(event) => setOption('words', Number(event.target.value))}
              />
            </Field>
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
            <Switch icon="capitalize" title="Capitalize words" label={tt('gen.capitalize')} checked={options.capitalize} onChange={(value) => setOption('capitalize', value)} />
            <Switch icon="hash" title="Include a random number" label={tt('gen.includeNumber')} checked={options.includeNumber} onChange={(value) => setOption('includeNumber', value)} />
          </div>
          <IconToolButton icon="refresh" label="Generate" size={18} onClick={() => void generate(options)} />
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
      footer={(
        <button type="button" className="dsh-kdbx-btn" title="Close" aria-label="Close" onClick={onClose}>
          {tt('settings.close')}
        </button>
      )}
    >
      {error ? <div className="dsh-kdbx-inline-error" role="alert">{error}</div> : null}
      {pending ? (
        <div ref={pendingRef} className="dsh-kdbx-warning-block" role="alertdialog" aria-label={tt('common.confirmTitle')}>
          <div><Icon name="warning" size={16} /> {pending.message}</div>
          <div className="dsh-kdbx-warning-actions">
            <button
              ref={pendingCancelRef}
              type="button"
              className="dsh-kdbx-btn"
              title="Cancel"
              aria-label="Cancel"
              disabled={busy}
              onClick={() => setPending(null)}
            >
              {tt('common.cancel')}
            </button>
            <button
              type="button"
              className="dsh-kdbx-btn dsh-kdbx-btn-danger"
              title="Confirm"
              aria-label="Confirm"
              disabled={busy}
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
          <Switch
            icon="lock"
            title="Remove master password"
            label={tt('settings.removePassword')}
            checked={removePassword}
            onChange={setRemovePassword}
          />
          <Switch
            icon="key"
            title="Remove key file"
            label={tt('settings.removeKeyFile')}
            checked={removeKeyFile}
            onChange={setRemoveKeyFile}
          />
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
              chooseLabel={tt('panel.chooseKeyFileTarget')}
              chooseTip="Choose key file location"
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
            chooseLabel={tt('panel.chooseKeyFile')}
            chooseTip="Choose key file"
            disabled={busy}
          />
        )}
        <div className="dsh-kdbx-check-grid">
          <Switch
            icon="key"
            title="Generate a new key file"
            label={tt('settings.generateKeyFile')}
            checked={generateKeyFile}
            onChange={toggleGenerateKeyFile}
          />
        </div>
        <div className="dsh-kdbx-field-hint">{tt('settings.credentialsHint')}</div>
        <button
          type="button"
          className="dsh-kdbx-btn dsh-kdbx-btn-primary"
          title="Update and save"
          aria-label="Update and save"
          disabled={busy}
          onClick={() => void applyCredentials()}
        >
          {busy ? <Spinner label={tt('common.saving')} /> : tt('settings.applyCredentials')}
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
          <IconToolButton
            icon="file"
            label="Set version"
            size={18}
            disabled={busy || version === (info.version?.major || 4)}
            onClick={() => void run('setVersion', { version }, { successKey: 'settings.versionSuccess' })}
          />
          <IconToolButton
            icon="key"
            label="Set KDF"
            size={18}
            disabled={busy || kdbx3 || kdf === kdfSelection(info.kdf?.algorithm)}
            onClick={() => void run('setKdf', { kdf }, { successKey: 'settings.kdfSuccess' })}
          />
        </div>
      </section>

      <section className="dsh-kdbx-settings-section">
        <h3 className="dsh-kdbx-settings-heading">{tt('settings.maintenance')}</h3>
        <div className="dsh-kdbx-muted">{tt('settings.cleanupHint')}</div>
        <div className="dsh-kdbx-button-row">
          <IconToolButton
            icon="sparkles"
            label="Clean unused data"
            size={18}
            disabled={busy}
            onClick={() => setPending({
              message: tt('settings.confirmCleanup'),
              confirmLabel: tt('settings.confirm'),
              run: () => run('cleanup', {}, { successKey: 'settings.cleanupSuccess' }),
            })}
          />
          {isRecycle ? (
            <IconToolButton
              icon="trash"
              label="Empty recycle bin"
              variant="danger"
              size={18}
              disabled={busy}
              onClick={() => setPending({
                message: tt('settings.confirmEmpty'),
                confirmLabel: tt('settings.confirm'),
                run: () => run('emptyRecycleBin', {}, { save: true, successKey: 'settings.emptySuccess', reloadView: true }),
              })}
            />
          ) : (
            <IconToolButton
              icon="trash"
              label="Create recycle bin"
              size={18}
              disabled={busy}
              onClick={() => void run('createRecycleBin', {}, { save: true, successKey: 'settings.createRecycleSuccess' })}
            />
          )}
        </div>
        <div className="dsh-kdbx-muted">{tt('settings.reloadHint')}</div>
        <div className="dsh-kdbx-button-row">
          <IconToolButton
            icon="refresh"
            label="Reload from device file"
            size={18}
            disabled={busy}
            onClick={() => setPending({
              message: tt('settings.confirmReload'),
              confirmLabel: tt('settings.confirm'),
              run: () => reloadFromDisk(),
            })}
          />
        </div>
        <div className="dsh-kdbx-muted">{tt('settings.forgetCredentialHint')}</div>
        <div className="dsh-kdbx-button-row">
          <IconToolButton
            icon="trash"
            label="Forget saved agent credential"
            size={18}
            disabled={busy || !info.savedCredential}
            onClick={() => setPending({
              message: tt('settings.confirmForget'),
              confirmLabel: tt('settings.confirm'),
              run: () => forgetCredential(),
            })}
          />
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
          chooseLabel={tt('settings.mergePath')}
          chooseTip="Choose KDBX file"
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
            chooseLabel={tt('panel.chooseKeyFile')}
            chooseTip="Choose key file"
            disabled={busy}
          />
        </div>
        <button
          type="button"
          className="dsh-kdbx-btn dsh-kdbx-btn-primary"
          title="Merge and save"
          aria-label="Merge and save"
          disabled={busy}
          onClick={() => void merge()}
        >
          {tt('settings.mergeButton')}
        </button>
      </section>
    </Modal>
  )
}
