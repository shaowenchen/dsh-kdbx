# UX review resolution — dsh-kdbx

This addendum records how the findings in [`UX-REVIEW.md`](UX-REVIEW.md) were
addressed by the lead. The review's visual-limitation caveat still applies:
there was no browser control, so CSS rendering, light/dark contrast and real
responsive behavior remain unverified.

## Finding status

| ID | Status | Resolution |
| --- | --- | --- |
| B1 | Fixed | `VaultWorkspace` now passes `recycleAvailable` (`vault.recycleBinEnabled` + an existing recycle group) to both editors. Delete dialogs and button labels switch to explicit permanent-delete wording when no recycle bin exists; tests cover the server behavior. |
| M1 | Fixed | `GroupDetails` now computes a dirty draft like `EntryEditor`, reports it via `onDirtyChange`, and is included in the shared discard guard, header indicator and Back/Lock/Vaults guards. |
| M2 | Mitigated | Mobile **Back to list**, history restore with a dirty draft, and all editor navigation now go through the discard guard. A `beforeunload` warning is active while a draft is dirty. The panel also sends activity touches and pauses idle auto-lock while an unsaved draft exists, with a visible banner; drafts remain in browser memory only. |
| M3 | Fixed | Opening Database settings with a dirty draft requires discarding it first. Reload from disk, merge and empty-recycle-bin reset the selected editor/list view through `onReloaded` after the operation succeeds. |
| M4 | Fixed (defaults unchanged) | The unlock screen and Database settings now summarize active agent permissions (reveal, mutations, raw password arguments) and warn that revealed content enters tool results/session logs. The remember hint now explicitly says key-file bytes are stored too. Defaults remain reveal/mutations on, disclosed in the panel. |
| M5 | Fixed | Credential rotation refreshes a remembered agent credential when the new password/key-file factors are known, and removes it otherwise. The settings hint explains this. Tests cover password and key-file rotation with a remembered record. |
| M6 | Fixed | `kdbx` `get_attachment` now requires `reveal: true` in addition to `allowAgentReveal`; tests cover both refusal and successful retrieval. |
| M7 | Fixed | At ≤900 px, **Edit group** in the entry-list toolbar opens the group editor; the group editor has a guarded back-to-list action. The layout uses the same list/detail pattern as the entry editor. |
| M8 | Fixed | The header Save button is enabled by editor dirtiness and saves the current entry/group draft through a shared save ref; otherwise it saves vault-level dirty state. New entry/group creation is labelled as immediately persisted with tooltips and success toasts. README explains the split. |
| m1 | Fixed | Uploading a file whose name already exists now asks for confirmation before overwriting. |
| m2 | Fixed | A pending settings confirmation is scrolled into view and focuses its Cancel button. |
| m3 | Fixed | Search is scoped to the selected group and its subgroups (including the recycle bin when selected), the search placeholder names the scope, and the header reports “Showing 500 of N” when the 500-row response is truncated. Tests cover scoped search. |
| m4 | Fixed | Changing any generator option clears the stale result and error; copy and Use become unavailable until the user regenerates. |
| m5 | Fixed | The header has a **Vaults** action that returns to the unlock/open-vault list without locking the current vault; existing open vaults can be switched from there. |
| m6 | Fixed | Merge clears its password/key-file fields only when the merge succeeds. |
| m7 | Fixed | The URL **Open** action prefers the URL override and only opens http(s) URLs. |
| m8 | Partially fixed | Primary buttons now use the host primary fill/hover/foreground tokens; regular/small/icon controls are slightly larger and the password input has an accessible name. Full visual consistency and shared primitive reuse remain unverified without a browser. |
| m9 | Fixed | README now says generated key files are written to the user-provided key-file path. |
| n1 | Fixed | Copy failures now report the new `common.copyFailed` message for TOTP, generated values and entry passwords. |
| n2 | Fixed | When the DSH credential store is unavailable, the unlock form shows an explanatory hint instead of silently hiding the remember option. |

## Additional hardening

- KDBX command-line-style KDF costs (Argon2 memory/passes/parallelism and AES-KDF
  rounds) are bounded from the file header before key derivation; the limits are
  configurable.
- `kdbx` `update_entry`/`create_entry` support `protectedFields` so agents can
  mark custom fields as protected.
- A dedicated `touch` API operation lets the panel extend the idle timer only
  while the user is active or an unsaved draft is open.
- The English sidebar/plugin title is now **KDBX** rather than **KDBX vault**.
- The unlock, create, key-file and merge flows no longer ask for paths. They call
  a Host file dialog (zenity on Linux) or an in-app Host file browser when no
  desktop dialog is available; the fallback lists directories and `.kdbx` files
  and joins a filename server-side.

## Verification snapshot

- `npm run build` succeeds (client bundle ~140 kB; bundled kdbxweb ~189 kB).
- `npm test` passes 36 tests (engine/store, API, tools, file browser paths, TOTP vectors, password
  generation, KDBX 3.1/4 fixtures, Argon2id interop with `keepassxc-cli`,
  oversized-KDF rejection, manifest/locale checks).
- `npm pack --dry-run` lists the expected 20 runtime files (no tests or review
  docs) and no runtime npm dependency.
- After recomposing the installed bundle, live inspection still reports the
  `include:dsh-kdbx` row with the new KDF-limit config fields, both `kdbx_vault`
  and `kdbx` in the tool list, the updated tool schema (including
  `protectedFields`), and active `dsh-kdbx` occupants in both
  `sidebar.panellist` and `main`.

## Still unverified

- Real browser rendering, CSS contrast/typography/spacing, hover/focus visuals,
  modal stacking, and responsive behavior at the 900/600 px breakpoints.
- End-to-end browser flows: unlock/create, dirty-draft guards, auto-lock pause,
  mobile group editing, vault switching, settings reload/merge reset, clipboard,
  upload/download, `localStorage`, the native file dialog actually opening on the
  desktop, and the in-app file browser in a real browser.
- Whether the refreshed remembered credential is usable by a real DSH agent
  after a rotation; this is covered by a fake credential-store test.
