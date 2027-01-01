import * as React from 'react'

const { useCallback, useEffect, useId, useRef, useState } = React

const openModalStack = []

const STROKE = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const ICONS = {
  key: (
    <>
      <circle cx="8" cy="15" r="4" {...STROKE} />
      <path d="M11 12 20 3M16 7l2 2M18 5l2 2" {...STROKE} />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 19 6v6c0 4-3 7-7 9-4-2-7-5-7-9V6Z" {...STROKE} />
      <path d="m9 12 2 2 4-4" {...STROKE} />
    </>
  ),
  folder: (
    <>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" {...STROKE} />
    </>
  ),
  folderOpen: (
    <>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v2H3Z" {...STROKE} />
      <path d="M3 11h18l-2 8H5Z" {...STROKE} />
    </>
  ),
  trash: (
    <>
      <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" {...STROKE} />
    </>
  ),
  lock: (
    <>
      <rect x="4" y="10" width="16" height="11" rx="2" {...STROKE} />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" {...STROKE} />
    </>
  ),
  unlock: (
    <>
      <rect x="4" y="10" width="16" height="11" rx="2" {...STROKE} />
      <path d="M8 10V7a4 4 0 0 1 7-2.6" {...STROKE} />
    </>
  ),
  save: (
    <>
      <path d="M5 3h11l3 3v15H5Z" {...STROKE} />
      <path d="M8 3v6h8V3M8 21v-7h8v7" {...STROKE} />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" {...STROKE} />,
  minus: <path d="M5 12h14" {...STROKE} />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" {...STROKE} />
      <path d="m20 20-4-4" {...STROKE} />
    </>
  ),
  copy: (
    <>
      <rect x="8" y="8" width="12" height="12" rx="2" {...STROKE} />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" {...STROKE} />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" {...STROKE} />
      <circle cx="12" cy="12" r="3" {...STROKE} />
    </>
  ),
  eyeOff: (
    <>
      <path d="M3 3l18 18M10.6 5.2A10.7 10.7 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3 3.8M6.2 6.4A17 17 0 0 0 2 12s4 7 10 7c1.3 0 2.5-.3 3.6-.8" {...STROKE} />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" {...STROKE} />
    </>
  ),
  download: (
    <>
      <path d="M12 3v12M7 10l5 5 5-5M4 21h16" {...STROKE} />
    </>
  ),
  upload: (
    <>
      <path d="M12 21V9M7 14l5-5 5 5M4 3h16" {...STROKE} />
    </>
  ),
  close: <path d="M6 6l12 12M18 6 6 18" {...STROKE} />,
  more: (
    <>
      <circle cx="5" cy="12" r="1.5" fill="currentColor" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      <circle cx="19" cy="12" r="1.5" fill="currentColor" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" {...STROKE} />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" {...STROKE} />
    </>
  ),
  back: <path d="M15 5l-7 7 7 7" {...STROKE} />,
  chevronRight: <path d="M9 6l6 6-6 6" {...STROKE} />,
  chevronDown: <path d="M6 9l6 6 6-6" {...STROKE} />,
  file: (
    <>
      <path d="M6 3h8l4 4v14H6Z" {...STROKE} />
      <path d="M14 3v4h4" {...STROKE} />
      <path d="M9 12h6M9 16h6" {...STROKE} />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" {...STROKE} />
      <path d="M12 7v5l3 2" {...STROKE} />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" {...STROKE} />
      <path d="M12 11v6" {...STROKE} />
      <circle cx="12" cy="8" r="1" fill="currentColor" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 12a8 8 0 1 1-2.3-5.7M20 3v5h-5" {...STROKE} />
    </>
  ),
  warning: (
    <>
      <path d="M12 3 2 21h20Z" {...STROKE} />
      <path d="M12 9v5" {...STROKE} />
      <circle cx="12" cy="17.5" r="1" fill="currentColor" />
    </>
  ),
  eyeKey: (
    <>
      <circle cx="7" cy="16" r="4" {...STROKE} />
      <path d="M10 13 21 2M16 7l2 2M18 5l2 2" {...STROKE} />
    </>
  ),
  home: (
    <>
      <path d="M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10" {...STROKE} />
    </>
  ),
  arrowUp: <path d="M12 19V5M6 11l6-6 6 6" {...STROKE} />,
}

export function Icon({ name, size = 16, className }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      {ICONS[name] || ICONS.key}
    </svg>
  )
}

function focusableChildren(node) {
  if (!node) return []
  return [...node.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
  )].filter((element) => !element.hasAttribute('disabled') && element.getAttribute('aria-hidden') !== 'true')
}

export function Modal({ title, children, footer, onClose, wide = false, tt }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose
  const titleId = useId()

  useEffect(() => {
    const previous = typeof document !== 'undefined' ? document.activeElement : null
    const node = dialogRef.current
    if (!node) return undefined
    openModalStack.push(titleId)
    const initial = node.querySelector('[data-autofocus]') || focusableChildren(node)[0]
    if (initial && typeof initial.focus === 'function') initial.focus()
    const onKeyDown = (event) => {
      if (openModalStack[openModalStack.length - 1] !== titleId) return
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        closeRef.current?.()
        return
      }
      if (event.key !== 'Tab') return
      const items = focusableChildren(node)
      if (items.length === 0) {
        event.preventDefault()
        return
      }
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown, true)
    return () => {
      document.removeEventListener('keydown', onKeyDown, true)
      const index = openModalStack.lastIndexOf(titleId)
      if (index >= 0) openModalStack.splice(index, 1)
      if (previous && typeof previous.focus === 'function' && document.contains(previous)) {
        previous.focus()
      }
    }
  }, [])

  return (
    <div
      className="dsh-kdbx-modal-layer"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeRef.current?.()
      }}
    >
      <div
        ref={dialogRef}
        className={`dsh-kdbx-modal${wide ? ' dsh-kdbx-modal-wide' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <header className="dsh-kdbx-modal-header">
          <h2 id={titleId} className="dsh-kdbx-modal-title">{title}</h2>
          <button
            type="button"
            className="dsh-kdbx-icon-btn"
            aria-label={tt ? tt('modal.close') : 'Close'}
            title={tt ? tt('modal.close') : 'Close'}
            onClick={() => closeRef.current?.()}
          >
            <Icon name="close" size={16} />
          </button>
        </header>
        <div className="dsh-kdbx-modal-body">{children}</div>
        {footer ? <footer className="dsh-kdbx-modal-footer">{footer}</footer> : null}
      </div>
    </div>
  )
}

export function ConfirmDialog({
  tt,
  title,
  message,
  confirmLabel,
  confirmTitle,
  danger = false,
  onConfirm,
  onCancel,
}) {
  return (
    <Modal
      title={title || tt('common.confirmTitle')}
      onClose={onCancel}
      tt={tt}
      footer={(
        <>
          <button type="button" className="dsh-kdbx-btn" data-autofocus onClick={onCancel}>
            {tt('common.cancel')}
          </button>
          <button
            type="button"
            className={`dsh-kdbx-btn ${danger ? 'dsh-kdbx-btn-danger' : 'dsh-kdbx-btn-primary'}`}
            title={confirmTitle || confirmLabel || tt('common.confirm')}
            aria-label={confirmTitle || confirmLabel || tt('common.confirm')}
            onClick={onConfirm}
          >
            {confirmLabel || tt('common.confirm')}
          </button>
        </>
      )}
    >
      <p className="dsh-kdbx-confirm-text">{message}</p>
    </Modal>
  )
}

export function useConfirm(tt) {
  const [state, setState] = useState(null)
  const resolver = useRef(null)
  const ask = useCallback((options) => new Promise((resolve) => {
    resolver.current = resolve
    setState(options)
  }), [])
  const settle = useCallback((value) => {
    const resolve = resolver.current
    resolver.current = null
    setState(null)
    if (resolve) resolve(value)
  }, [])
  const dialog = state ? (
    <ConfirmDialog
      tt={tt}
      {...state}
      onConfirm={() => settle(true)}
      onCancel={() => settle(false)}
    />
  ) : null
  return [ask, dialog]
}

export function Toast({ message }) {
  if (!message) return null
  return (
    <div className="dsh-kdbx-toast" role="status" aria-live="polite">
      <Icon name="shield" size={15} />
      <span>{message}</span>
    </div>
  )
}

export function Spinner({ label }) {
  return (
    <span className="dsh-kdbx-spinner-wrap" role="status">
      <span className="dsh-kdbx-spinner" aria-hidden="true" />
      {label ? <span>{label}</span> : null}
    </span>
  )
}

export function EmptyState({ icon = 'key', title, hint }) {
  return (
    <div className="dsh-kdbx-empty">
      <div className="dsh-kdbx-empty-icon"><Icon name={icon} size={24} /></div>
      <div className="dsh-kdbx-empty-title">{title}</div>
      {hint ? <div className="dsh-kdbx-empty-hint">{hint}</div> : null}
    </div>
  )
}

export function Field({ label, hint, children }) {
  return (
    <label className="dsh-kdbx-field">
      <span className="dsh-kdbx-field-label">{label}</span>
      {children}
      {hint ? <span className="dsh-kdbx-field-hint">{hint}</span> : null}
    </label>
  )
}

export function FileChoice({
  tt,
  label,
  value,
  detail,
  onChoose,
  onClear,
  chooseLabel,
  chooseTitle,
  hint,
  prominent = false,
  disabled = false,
  readOnly = false,
}) {
  const name = value ? String(value).split(/[\\/]/).pop() : ''
  return (
    <div className="dsh-kdbx-field">
      <span className="dsh-kdbx-field-label">{label}</span>
      {value ? (
        <div className="dsh-kdbx-file-card" data-prominent={prominent ? 'true' : undefined}>
          <span className="dsh-kdbx-file-icon"><Icon name="file" size={17} /></span>
          <div className="dsh-kdbx-file-meta">
            <strong title={name}>{name}</strong>
            <span title={detail || value}>{detail || value}</span>
          </div>
          {readOnly ? null : (
            <div className="dsh-kdbx-file-actions">
              <button type="button" className="dsh-kdbx-btn dsh-kdbx-btn-small" disabled={disabled} onClick={onChoose}>
                {tt('common.change')}
              </button>
              {onClear ? (
                <button
                  type="button"
                  className="dsh-kdbx-icon-btn"
                  title={tt('common.remove')}
                  aria-label={tt('common.remove')}
                  disabled={disabled}
                  onClick={onClear}
                >
                  <Icon name="close" size={14} />
                </button>
              ) : null}
            </div>
          )}
        </div>
      ) : (
        <button
          type="button"
          className={`dsh-kdbx-file-choose${prominent ? ' dsh-kdbx-file-choose-prominent' : ''}`}
          disabled={disabled}
          title={chooseTitle || chooseLabel}
          aria-label={chooseTitle || chooseLabel}
          onClick={onChoose}
        >
          <Icon name="folder" size={17} />
          <span>{chooseLabel}</span>
        </button>
      )}
      {hint ? <span className="dsh-kdbx-field-hint">{hint}</span> : null}
    </div>
  )
}

export function Switch({ checked, onChange, label, title }) {
  return (
    <label className="dsh-kdbx-switch" title={title}>
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className="dsh-kdbx-switch-track" aria-hidden="true"><span /></span>
      <span className="dsh-kdbx-switch-label">{label}</span>
    </label>
  )
}
