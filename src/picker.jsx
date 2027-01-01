import * as React from 'react'
import { describeError, formatBytes, post, stripOk } from './api.js'
import { Field, Icon, Modal, Spinner } from './ui.jsx'

const { useEffect, useRef, useState } = React

/**
 * In-app fallback for hosts without a native desktop file dialog. It browses
 * the Host filesystem, never asks the user to type a path, and returns either
 * an existing file path or a directory plus filename.
 */
export function FileBrowserDialog({ tt, options, onPick, onClose }) {
  const mode = options.mode === 'save' ? 'save' : 'open'
  const filter = options.filter === 'kdbx' ? 'kdbx' : 'any'
  const initialPath = options.initialPath || ''
  const [location, setLocation] = useState(initialPath)
  const [showAll, setShowAll] = useState(filter === 'any')
  const [listing, setListing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selected, setSelected] = useState('')
  const [name, setName] = useState(options.defaultName || (filter === 'kdbx' ? 'vault.kdbx' : 'vault.key'))
  const [busy, setBusy] = useState(false)
  const [retryToken, setRetryToken] = useState(0)
  const loadRequest = useRef(0)

  useEffect(() => {
    let alive = true
    const requestId = ++loadRequest.current
    setLoading(true)
    setError('')
    setSelected('')
    ;(async () => {
      try {
        const useAll = filter === 'any' || showAll
        let response
        try {
          response = await post('browse', { path: location, filter: useAll ? 'any' : 'kdbx' })
        } catch (firstError) {
          if (!location) throw firstError
          response = await post('browse', { path: '', filter: useAll ? 'any' : 'kdbx' })
        }
        if (!alive || requestId !== loadRequest.current) return
        setListing(stripOk(response))
      } catch (err) {
        if (!alive || requestId !== loadRequest.current) return
        setListing(null)
        setError(tt('file.loadError', { message: describeError(tt, err) }))
      } finally {
        if (alive && requestId === loadRequest.current) setLoading(false)
      }
    })()
    return () => {
      alive = false
    }
  }, [location, showAll, retryToken, filter, tt])

  async function pick() {
    setError('')
    if (mode === 'open') {
      if (!selected) return
      onPick(selected)
      return
    }
    const fileName = name.trim()
    if (!fileName) {
      setError(tt('file.fileNameRequired'))
      return
    }
    if (!listing) return
    setBusy(true)
    try {
      const resolved = stripOk(await post('resolvePath', { directory: listing.path, name: fileName }))
      onPick(resolved.path)
    } catch (err) {
      setError(describeError(tt, err))
    } finally {
      setBusy(false)
    }
  }

  const openFile = (file) => {
    setSelected(file.path)
    if (mode === 'save') setName(file.name)
  }

  const primaryLabel = tt(mode === 'save' ? 'common.save' : 'common.open')
  const canPick = mode === 'save'
    ? !loading && Boolean(listing) && Boolean(name.trim()) && !busy
    : Boolean(selected)

  return (
    <Modal
      title={options.title || (mode === 'save' ? tt('panel.chooseSaveLocation') : tt('panel.openKdbxFile'))}
      onClose={onClose}
      tt={tt}
      wide
      footer={(
        <>
          <button type="button" className="dsh-kdbx-btn" onClick={onClose}>{tt('common.cancel')}</button>
          <button type="button" className="dsh-kdbx-btn dsh-kdbx-btn-primary" disabled={!canPick} onClick={() => void pick()}>
            {busy ? <Spinner label={tt('common.loading')} /> : primaryLabel}
          </button>
        </>
      )}
    >
      {mode === 'save' ? (
        <Field label={tt('file.fileName')}>
          <input
            className="dsh-kdbx-input"
            data-autofocus
            value={name}
            onChange={(event) => {
              setName(event.target.value)
              if (error) setError('')
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault()
                if (canPick) void pick()
              }
            }}
            autoComplete="off"
            spellCheck={false}
          />
        </Field>
      ) : null}
      {error ? <div className="dsh-kdbx-inline-error" role="alert">{error}</div> : null}
      <div className="dsh-kdbx-file-toolbar">
        <button
          type="button"
          className="dsh-kdbx-btn dsh-kdbx-btn-small"
          disabled={loading}
          onClick={() => {
            setLocation('')
            setRetryToken((value) => value + 1)
          }}
        >
          <Icon name="home" size={14} /> {tt('file.home')}
        </button>
        <button
          type="button"
          className="dsh-kdbx-btn dsh-kdbx-btn-small"
          disabled={loading || !listing || !listing.parent}
          onClick={() => listing && listing.parent && setLocation(listing.parent)}
        >
          <Icon name="arrowUp" size={14} /> {tt('file.up')}
        </button>
        {filter === 'kdbx' ? (
          <label className="dsh-kdbx-check" title={tt('file.showAll')}>
            <input
              type="checkbox"
              checked={showAll}
              onChange={(event) => setShowAll(event.target.checked)}
            />
            <span>{tt('common.all')}</span>
          </label>
        ) : null}
      </div>
      <div className="dsh-kdbx-file-current" title={listing && listing.path}>
        {listing ? listing.path : ''}
      </div>
      <div className="dsh-kdbx-file-list">
        {loading ? (
          <div className="dsh-kdbx-file-empty"><Spinner label={tt('file.loading')} /></div>
        ) : error && !listing ? (
          <div className="dsh-kdbx-file-empty">
            <button type="button" className="dsh-kdbx-btn dsh-kdbx-btn-small" onClick={() => setRetryToken((value) => value + 1)}>
              {tt('common.retry')}
            </button>
          </div>
        ) : listing ? (
          <>
            {listing.directories.map((directory) => (
              <button
                type="button"
                className="dsh-kdbx-file-row"
                key={`dir:${directory.path}`}
                title={directory.path}
                onClick={() => setLocation(directory.path)}
              >
                <Icon name="folder" size={15} />
                <span className="dsh-kdbx-file-row-name">{directory.name}</span>
                <span className="dsh-kdbx-file-row-meta">›</span>
              </button>
            ))}
            {listing.files.map((file) => (
              <button
                type="button"
                className="dsh-kdbx-file-row"
                key={`file:${file.path}`}
                data-selected={selected === file.path ? 'true' : undefined}
                title={file.path}
                onClick={() => openFile(file)}
                onDoubleClick={() => {
                  if (mode === 'open') onPick(file.path)
                }}
              >
                <Icon name="file" size={15} />
                <span className="dsh-kdbx-file-row-name">{file.name}</span>
                <span className="dsh-kdbx-file-row-meta">{formatBytes(file.size)}</span>
              </button>
            ))}
            {listing.directories.length === 0 && listing.files.length === 0 ? (
              <div className="dsh-kdbx-file-empty">{tt('file.empty')}</div>
            ) : null}
            {listing.truncated ? <div className="dsh-kdbx-file-note">{tt('file.truncated')}</div> : null}
          </>
        ) : null}
      </div>
    </Modal>
  )
}
