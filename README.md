# KDBX for DeepSeek Harness

English | [简体中文](./README.zh-CN.md)

![KDBX icon](icon.svg)

Read, edit and manage local KeePass KDBX databases from DeepSeek Harness. The
plugin adds a **KDBX** entry to the left sidebar and two agent tools,
`kdbx_vault` and `kdbx`.

## Overview

### Plugin

Manage a local KeePass database in DSH.

Unlock a `.kdbx` file in the panel, then view, search, and edit entries. TOTP codes and passwords can be generated there too.

![KDBX vault panel](docs/images/dsh-kdbx-plugin.png)

## Features

- **Vaults:** unlock an existing `.kdbx` file or create a new KDBX 4 database;
  password, key file, or both; generate random key files; change the master
  password/key file; lock manually or after an idle timeout.
- **New vault storage:** databases created in the panel are stored on the DSH
  Host under `$DSH_HOME/kdbx-vaults` (default `~/.dsh/kdbx-vaults`). They need
  no browser download; generated or selected key files are stored in the same
  directory. Existing files opened from the browser remain temporary work
  copies and are written back or downloaded.
- **Local Workspaces file list:** the page uses a flat three-column layout. The
  left sidebar automatically discovers and lists `.kdbx` files from the local
  `~/Workspaces` directory (configurable through `workspacesRoot`) plus the
  plugin vault directory; click a file to switch, and **Discover files** rescans
  on demand. Local Workspaces files are read in place, files uploaded with
  **Upload file** are stored in the plugin vault directory, and list entries can
  be removed without deleting the files on disk (removed entries can be
  restored on the page) or permanently deleted after confirmation; both actions
  are available from the row's ⋯ menu or right-click context menu. The right side shows the unlock form or the
  group/entry manager, with **Add** and **Remove** entry actions in its top-right
  corner.
- **File selection:** files are chosen from the device that runs the browser,
  so the panel works when the DSH Host is on another machine. Desktop Chromium
  can write saves back through a file handle; mobile and other browsers use the
  system file picker and an explicit **Save to device** download. Paths are
  never typed by hand.
- **Recent databases:** the unlock screen keeps a short list of previously
  opened vaults with their database name, file name and last-opened time, like
  KeePassXC's recent-databases list. On desktop Chromium a remembered file
  handle lets a recent entry reopen directly; on browsers without persistent
  handles, or when a handle is no longer valid, clicking the entry asks you to
  pick the file again. Vaults created in the panel reopen from the Host path
  stored in recents using their password and Host key file. No master password
  or KDBX bytes are stored in recents.
- **KDBX formats:** KDBX 3.1 and 4; AES-KDF, Argon2d and Argon2id; AES-256-CBC
  and ChaCha20; GZip. KDBX 4 files are created with Argon2id (64 MiB, 3 passes).
- **Entries:** title, username, password, URL, notes, arbitrary custom fields
  (protected or plain), tags, standard icons, custom icons, foreground/background
  colors, URL override, expiry, Auto-Type configuration, quality-check flag and
  custom data.
- **Groups:** nested groups, rename/edit, move, delete to recycle bin, restore,
  root protection.
- **History:** automatic snapshots on content changes, history viewer and
  restore.
- **Attachments:** add, replace, download and delete; optional protected binary.
- **TOTP:** `otpauth://totp/...` fields, KeeOtp `TOTP Seed` / `TOTP Settings`,
  and native KeePass `TimeOtp-*` fields (SHA1/SHA256/SHA512, 6–10 digits).
- **Recycle bin:** delete/restore entries and groups, permanent deletion, empty
  recycle bin, create a recycle bin when missing.
- **Search:** case-insensitive across unprotected field values, field names and
  tags, scoped to the selected group and its subgroups (or all non-recycle
  entries for **All entries**). Select the recycle bin to search inside it.
  Protected field values (including passwords) are never searched.
- **Password generator:** random passwords with selectable character classes and
  an EFF large-word-list passphrase mode.
- **Database maintenance:** cleanup of history/unused binaries/custom icons,
  KDBX version and KDF switches, KeePass merge, reload from the device file.
- **Agent tools:** read/search/edit vaults, return masked or revealed values,
  generate TOTP codes and passwords, and manage attachments and history.

## Requirements

- DeepSeek Harness `0.3.0-rc.1` through `0.4.x` (`>=0.3.0-rc.1 <0.5.0`).
- Node.js with `crypto.argon2` support (Node 24.22.2+). The plugin uses Node's
  native Argon2 implementation for KDBX 4 files.
- A Web profile for the **KDBX** panel. The Host tools work in profiles
  that have a tool registry even when the panel is not used.

## Install

Install from the GitHub repository (recommended; local `link:` / `file:`
directory installs are deprecated):

```sh
dsh plugin --profile web add github:shaowenchen/dsh-kdbx
```

Or open **Plugins → Add plugin** and enter `github:shaowenchen/dsh-kdbx`.

### Upgrade

```sh
dsh plugin --profile web update dsh-kdbx
# or re-add the GitHub source:
dsh plugin --profile web add github:shaowenchen/dsh-kdbx
```

Local development workflow: make changes in the local checkout, commit and
`git push` to `shaowenchen/dsh-kdbx` on GitHub, then install or update the
profile from GitHub with the commands above. Do not keep a Web profile
dependency pointing at the local checkout with `link:` or `file:`; restart
`dsh web` after the profile dependency changes when prompted.

The bundle's [`cordis.patch.yml`](cordis.patch.yml) inserts the `dsh-kdbx` row
and registers:

- the authenticated `/api/dsh.kdbx` route used by the browser panel;
- the `kdbx_vault` and `kdbx` tools;
- the sidebar entry and main panel through `dsh.client`.

No runtime npm package is needed: `kdbxweb` and its dependencies are bundled
under `lib/vendor/kdbxweb.mjs`. The only peer dependency is
`@deepseek-ai/schemastery`, resolved by DSH.

## Using the panel

Open **KDBX** in the left sidebar.

1. Pick a `.kdbx` file from the left file list (it refreshes automatically when
   the page opens or regains focus; **Discover files** rescans manually, and
   **Upload file** uploads a file from the browser's device into the plugin vault
   directory), enter the master password and, optionally, choose a key file.
   Choose **Unlock**. Local Workspaces files are read in place; existing
   temporary browser files keep their write-back/download behavior.
2. Or choose **Create a new KDBX vault** in the top-right header, set the database name, then set the password and
   choose or generate a key file. The new database and any selected/generated
   key file are stored on the DSH Host in `$DSH_HOME/kdbx-vaults`; nothing needs
   to be downloaded. The location is shown in the create form.
3. Browser-uploaded sessions keep the master password in Host memory only;
   there is no remember option because locking removes their temporary copy.
   Vaults created in the panel stay on the Host after locking and can be
   reopened from the left file list with their password. The
   unlock screen also summarizes the active agent permissions: reveal,
   mutations and raw password arguments.
4. Browse the group tree, search entries, and select an entry or group. Be careful:
   **New entry** and **New group** create and save a placeholder immediately, and
   **Save entry** / **Save group** persist typed edits. Attachment uploads and
   history restores save immediately too. The header Save button saves the
   current dirty entry/group draft when one exists, otherwise host-level vault
   changes.
5. Use **Database settings** for master-password/key-file changes, format/KDF
   changes, cleanup, recycle bin actions, reloading from the device file,
   forgetting a remembered credential, and merging another local database.
   Key files and merge sources are chosen from the current device. Credential
   rotation updates a remembered agent credential when the required factors
   are available and removes it otherwise. Reload and merge reset the selected
   editor view so stale drafts cannot overwrite reloaded content.

For **existing files opened from this device**, saves write back to the chosen
file through the File System Access API on desktop Chromium. On mobile browsers,
Firefox, Safari and other browsers without a writable handle, **Save** updates
only the temporary Host copy and shows a **Save to device** button and a banner
until the file is downloaded; **Save to device** downloads a fresh `.kdbx` copy
that you can use to replace the file in your device's file manager. Locking a
vault that has not been saved to the device asks for confirmation because the
temporary copy is deleted. The header also reports whether the current file is
linked to a writable local handle or is only a temporary browser copy.
**New vaults created in the panel** live in `$DSH_HOME/kdbx-vaults`, save
directly to the Host file, and show no download prompt. Their key files are
stored with them on the Host and reused when reopening.

The left sidebar file list discovers local Workspaces files and plugin vault
directory files automatically; choosing an unlocked file switches directly,
while a locked file shows its unlock form in the right pane. The close button on
a file row only hides it from the list (stored in browser local storage) and can
be restored with **Restore removed**; it does not delete the file on disk.

For Host-path vaults (for example those opened by agent tools or created in the
panel), a file changed on disk after unlock makes saving fail and offers
**Force save** or reload. For browser-uploaded vaults, **Reload from device
file** rereads the local file (picking it again when no handle exists) and
discards unsaved in-memory changes. Locked browser sessions and the end of the
Host process remove all temporary files; files in `$DSH_HOME/kdbx-vaults`
remain.

The unlocked vault uses two columns (entries, editor). Group selection uses the
dropdown at the top of the entry list on every screen size; **Edit group** opens
the group editor, and both the entry editor and the group editor have a
back-to-list button. Below 900 px the panel collapses to a list/detail layout.
The file picker
on phones and tablets is the operating system's file chooser; primary controls
use larger touch targets and inputs avoid iOS focus zoom.

While a vault is unlocked, a status bar at the top shows the idle auto-lock
countdown and a progress bar, together with a **Lock now** button. User
activity resets the countdown; an unsaved editor draft pauses it.

## Configuration

Change these defaults with an `id: dsh-kdbx` override in the profile's
`cordis.patch.yml`:

```yaml
- id: dsh-kdbx
  name: dsh-kdbx
  config:
    autoLockMinutes: 15
    agentTools: true
    allowAgentReveal: true
    allowAgentMutations: true
    allowPasswordInTools: false
    allowedRoots:
      - /home/me/vaults
    workspacesRoot: ~/Workspaces
```

| Field | Default | Meaning |
| --- | --- | --- |
| `autoLockMinutes` | `15` | Lock idle vaults after this many minutes; `0` disables. It can also be changed from the page's top-right **Settings** dialog (saved in browser local storage). Dirty vaults are saved first when possible. |
| `agentTools` | `true` | Register `kdbx_vault` and `kdbx`. |
| `allowAgentReveal` | `true` | Let agent tools return protected values/attachment contents when `reveal: true` is requested. |
| `allowAgentMutations` | `true` | Let agent tools create/edit/delete vault content. |
| `allowPasswordInTools` | `false` | Accept raw master passwords as tool arguments. Keep off to avoid writing passwords into session logs. |
| `allowedRoots` | `[]` | Optional directory allow-list for Host KDBX and key-file paths used by tools/API. Empty means any path chosen by the user or tools is allowed. |
| `workspacesRoot` | `~/Workspaces` | Local directory scanned for `.kdbx` files; local files are read in place. Uploaded files and new vaults are stored in `$DSH_HOME/kdbx-vaults`. A missing directory is skipped during scans. |
| `maxAttachmentBytes` | `26214400` (25 MiB) | Attachment size limit. |
| `maxFileBytes` | `268435456` (256 MiB) | KDBX file size read limit. |
| `maxUploadBytes` | `67108864` (64 MiB) | KDBX file size accepted when a browser uploads a local file. The body is base64-encoded JSON, so the actual request is larger. |
| `maxOpenVaults` | `8` | Maximum unlocked vaults kept in Host memory. |
| `maxKdfMemoryMiB` | `1024` | Maximum Argon2 memory cost accepted from a KDBX file. Raise it for unusually memory-hard vaults. |
| `maxKdfIterations` | `1000` | Maximum Argon2 pass count accepted from a KDBX file. Raise it for unusually strong vaults. |
| `maxAesKdfRounds` | `100000000` | Maximum AES-KDF rounds accepted from a KDBX file. |

## Agent tools

Both tools are available to agents in profiles with `ctx.tools`. Vaults unlocked
through the panel are immediately usable by tools.

### `kdbx_vault`

Actions: `status`, `unlock`, `create`, `lock`, `save`, `reload`, `info`,
`change_credentials`, `set_version`, `set_kdf`, `cleanup`, `merge`,
`generate_keyfile`, `forget_credential`.

Unlock ways, in order of preference:

1. Ask the user to unlock in the **KDBX** panel.
2. Set `passwordEnv` to the name of an environment variable containing the
   master password.
3. Use a credential remembered from the panel (used automatically when no
   password is passed).
4. `password` / `newPassword` are only accepted when `allowPasswordInTools` is
   `true`.

`change_credentials`, `set_version`, `set_kdf`, `cleanup` and `merge` save the
file immediately. `save` remains useful for explicit retries and `force` saves.

### `kdbx`

Actions: `list_groups`, `list_entries`, `search`, `get_entry`, `create_entry`,
`update_entry`, `move_entry`, `delete_entry`, `restore_entry`, `history`,
`restore_history`, `create_group`, `update_group`, `delete_group`,
`restore_group`, `empty_recycle_bin`, `create_recycle_bin`, `list_attachments`,
`get_attachment`, `add_attachment`, `delete_attachment`, `totp`,
`generate_password`, `list_icons`, `add_icon`.

Mutating actions save immediately. Pass `reveal: true` to return protected fields
or attachment contents (requires `allowAgentReveal`); otherwise protected values
are returned as `null` with `protected: true` and `hasValue`, and attachment
contents are refused. Search is scoped to `groupId` and its subgroups, or all
non-recycle entries when omitted, and never matches protected values.
Use `protectedFields` together with `fields` when a custom field must be stored
as a protected value.

Examples:

```json
{"action":"search","query":"github"}
{"action":"get_entry","entryId":"...","reveal":true}
{"action":"create_entry","groupId":"...","fields":{"Title":"SSH host","UserName":"root","Password":"..."}}
{"action":"totp","entryId":"..."}
```

## Security model

- **Master passwords in the panel** are sent only to the local DSH Host over the
  authenticated same-origin route. They stay in Host memory for the lifetime of
  the unlocked vault. Browser-uploaded files are never remembered; the remember
  option applies to Host-path vaults opened through the tools/API. When the
  browser and Host are on different machines, use HTTPS for the DSH connection.
- **Remembered credentials** are stored as a `grant` record under
  `dsh-kdbx/<vault-id>` in the DSH credential store. They can be removed from
  **Database settings** or `forget_credential`. They include the password and
  key-file bytes when those factors were supplied, and are refreshed on
  credential rotation when the new factors are known; otherwise they are
  removed so agents do not keep failing with a stale secret.
- **Auto-lock** clears the in-memory database and credential hash after the idle
  timeout. A dirty vault is saved first; if that save fails (for example, the
  file changed externally), the vault remains unlocked so data is not lost.
  While the panel has an unsaved entry or group draft, it keeps the vault
  unlocked and shows an explicit banner; save or discard the draft to let idle
  locking resume. `0` disables auto-lock.
- **Files** are written atomically through a same-directory temporary file,
  `fsync`, and rename/link, with mode `600`. Before saving, the file fingerprint
  (mtime, size, inode) is compared with the unlocked file; external changes
  cause a `file-changed` error unless `force` is used. Symlinks are resolved to
  their target before reading/writing.
- **Browser uploads** are copied to a private session directory under
  `$DSH_HOME/kdbx-sessions` (mode `700`), with each work file mode `600`. The
  directory is removed on lock, idle auto-lock and plugin shutdown. File
  handles live in the browser's IndexedDB; where they are unavailable or
  permission is denied, the panel falls back to an explicit download until the
  file is chosen again.
- **New vaults** are stored persistently in `$DSH_HOME/kdbx-vaults` (mode
  `700`, files mode `600`) along with any key file selected or generated for
  them. They are not deleted when the session locks or the plugin shuts down.
- **Recent databases** store only the database name, file name, file size,
  last-opened time, a local file-handle reference or Host vault/key-file path in
  browser storage (`localStorage` plus IndexedDB for the handle). No master
  password or KDBX content is stored there. Entries can be removed individually
  or cleared from the unlock screen.
- **Agent reveal** sends secrets into tool results and therefore into the
  session log. It is on by default for utility; set `allowAgentReveal: false` to
  prevent it. `totp` returns a derived code, not the stored seed.
- **Raw master passwords as tool arguments** are off by default because tool
  arguments are part of the session log. `passwordEnv` keeps the value out of
  the arguments; the environment variable itself is not logged by this plugin.
- **Search** excludes protected values to avoid turning a search query into a
  password oracle. It is scoped to the selected group and its subgroups, so the
  recycle bin can be searched only while it is selected.
- **KDF cost limits** are checked from the file header before any key
  derivation, so a malicious or malformed KDBX file cannot force the Host to
  allocate unbounded Argon2 memory or burn unbounded AES-KDF rounds. The three
  limits above can be raised for legitimate unusually expensive vaults.

## Supported formats and limitations

- KDBX 3.1 and KDBX 4 (4.0/4.1) databases are supported. KeePass 1.x `.kdb`
  files are not.
- KDBX 4 Argon2 v1.0 (version parameter `0x10`) is rejected; Node's `crypto`
  implements Argon2 v1.3 (`0x13`), which modern KeePass/KeePassXC files use.
- Hardware challenge-response (YubiKey) is not supported by the bundled engine
  and cannot be passed through the tools.
- Auto-Type settings are read and preserved, but the plugin does not type into
  other applications.
- Existing browser-uploaded KDBX files work across machines by copying bytes to
  a temporary Host work copy; saving requires the browser write-back API or an
  explicit download. Newly created vaults stay in `$DSH_HOME/kdbx-vaults` on the
  Host and need no download. Agent tools can still open Host filesystem paths
  directly and operate on the same unlocked session while a browser vault is
  open.
- Attachments are transferred as base64 over the local same-origin route.
  Very large attachments are bounded by `maxAttachmentBytes`.
- The panel loads at most 500 entries per list request. When more entries match,
  the header shows “Showing 500 of N”; narrow the search or group selection to
  reach the rest.
- KDBX custom icons are supported by the tools/API; the panel shows generic
  entry/group icons rather than rendering every KeePass icon number.

## Development

```sh
npm install
npm run build       # rebuild vendor kdbxweb + client bundle
npm test            # Node test suite
```

Important source files:

- `lib/engine.js` — KDBX operations on kdbxweb (crypto, entries, groups,
  attachments, TOTP, history, recycle bin, merge).
- `lib/vault-store.js` — unlocked-session state, file I/O, atomic writes,
  auto-lock, credential records, validation.
- `lib/api.js` — authenticated `/api/dsh.kdbx` request dispatcher.
- `lib/tools.js` — `kdbx_vault` and `kdbx` tool definitions.
- `src/client.jsx`, `src/editors.jsx`, `src/ui.jsx`, `src/styles.js` — panel.
- `src/browser-files.js` — browser file pickers, File System Access write-back,
  session-to-local-file registry and save/download coordination.
- `src/recents.js` — recent-database metadata, local file-handle persistence,
  deduplication and cleanup.
- `scripts/build-vendor.mjs` — bundles `kdbxweb` with `@xmldom/xmldom` 0.9.12.

The bundled `kdbxweb` build uses the newer `onError` DOM parser callback instead
of the removed `errorHandler` object. Tests cover KDBX 3.1 and KDBX 4 Argon2id
fixtures, RFC 6238 TOTP vectors, password generation, entry/group history,
attachments, recycle bin, credentials, merge, host API and agent-tool gates.
When `keepassxc-cli` is installed, the test suite also verifies that a vault
created by this plugin is readable by KeePassXC (Argon2id).

## License

MIT. Third-party notices for kdbxweb, xmldom, fflate and the EFF word list are
in [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md).
