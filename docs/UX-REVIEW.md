# UX review — dsh-kdbx

**Review date:** 2026-12-26 (Asia/Shanghai)

## Scope and evidence

Reviewed the Web panel and agent-tool UX for the local KeePass KDBX plugin:

- Source: `src/client.jsx`, `src/editors.jsx`, `src/ui.jsx`, `src/styles.js`, `src/api.js`, `src/i18n.js`.
- Host/tool behavior affecting the UI: `lib/index.js`, `lib/api.js`, `lib/tools.js`, `lib/vault-store.js`, `lib/engine.js`.
- Packaging and docs: `package.json`, `cordis.patch.yml`, `locale/en.json`, `locale/zh.json`, `README.md`, `README.zh-CN.md`.
- DSH theme tokens and the host `Button` primitive were checked read-only for consistency context.

Runtime evidence supplied by the lead (not re-verified in a browser) confirms the plugin is installed and active, the Host config row is mounted, the sidebar slot (`sidebar.panellist`) and main slot (`main`) are registered and active, and both `kdbx_vault` and `kdbx` are in the live tool list.

**Visual verification limit.** No browser control was available. No browser was launched, no DOM/React renderer or mock HTML was used, no screenshots were produced, and no personal browser profile was inspected. All visual, CSS-contrast, focus/hover appearance, and real responsive-layout behavior is therefore **unverified**. Layout and state-flow findings below are inferred from JSX/CSS and Host behavior only.

**Build caveat.** The working tree was being edited during this review. At the final snapshot (~06:55 CST), `lib/client.js` was last built at 06:39, while `src/client.jsx` and `src/ui.jsx` had 06:52 edits and `lib/tools.js` / `README.md` had 06:53 edits. References below are to the inspected source, which may be newer than the currently served browser bundle. The source fixes noted in this caveat (for example the draft dirty badge, activity touch endpoint, inline new-group errors, and modal autofocus) must be rebuilt before the live panel can reflect them.

## Findings

### Blocker

#### B1 — Deletion is presented as reversible but is permanent when no recycle bin is enabled

- **Evidence:** `src/editors.jsx:161` and `src/editors.jsx:847` infer “in trash” only from the entry/group's direct parent. The confirmation wording at `src/editors.jsx:295-304` and `src/editors.jsx:880-889` therefore says “Move … to the recycle bin?” for ordinary entries/groups. However, `lib/engine.js:956-962` and `lib/engine.js:1091-1099` permanently delete whenever the recycle bin is absent or disabled. The panel only checks for a recycle-bin tree node (`src/client.jsx:513`) and never checks the vault's recycle-enabled state before offering the reversible-sounding action.
- **Impact:** In a vault without an enabled recycle bin, clicking Delete can permanently destroy an entry or a group and its contents while the dialog promises a recoverable move. The settings screen can create a bin, but that fact is not connected to the delete confirmation.
- **Minimal fix:** Expose `recycleBinEnabled` to the panel. Before a delete, if the operation would be permanent, show the permanent-delete wording and a stronger confirmation (or block deletion and point to **Database settings → Create recycle bin**). Do not rely on client-side `inTrash` alone; use the server's actual recycle state.

### Major

#### M1 — Group-editor drafts have no dirty tracking or guard

- **Evidence:** `GroupDetails` keeps a local draft (`src/editors.jsx:838-843`, form at `src/editors.jsx:962-1000`) but never reports changes upward. The workspace only tracks entry dirtiness (`editorDirty` at `src/client.jsx:425`), and its guard checks only that flag (`src/client.jsx:520-527`). Selecting another tree item or entry remounts `GroupDetails` via `key={selectedTreeNode.id}` (`src/client.jsx:976-977`), and Lock/Back also consult only the entry flag (`src/client.jsx:620-621`, `src/client.jsx:732-734`).
- **Impact:** A name, notes, tags, or parent-group change typed in the group editor can be lost silently by selecting another item, locking, or leaving the panel.
- **Minimal fix:** Let `GroupDetails` emit dirty state, include it in the header indicator and in every navigation/lock guard, and add a discard confirmation for group drafts.

#### M2 — Local-only entry drafts can still be lost without a guard

- **Evidence:** The mobile **Back to list** button replaces the editor directly via `onBackToList={() => setEntry(null)}` (`src/client.jsx:972`; button at `src/editors.jsx:460-463`) without calling `confirmDiscardDraft`. Restoring history overwrites the local draft via `setDraft(entryToDraft(restored))` (`src/editors.jsx:344-363`) after a confirmation that talks only about saved history state. There is no `beforeunload`/`pagehide` handler anywhere in `src/`. Idle auto-lock (`lib/vault-store.js:964-983`) can also remove the session while an unsaved draft is still local; the next save reaches the unlock screen through `src/client.jsx:430-437`.
- **Impact:** Users can lose typed changes through the primary narrow-layout back action, history restore, browser refresh/tab close, or an unannounced idle lock. The new header unsaved badge (`src/client.jsx:761`) improves visibility but does not protect these paths.
- **Minimal fix:** Centralize all editor leave/replace operations behind the discard guard; explicitly mention unsaved editor changes in the history-restore confirmation; add a `beforeunload` warning while dirty; show an auto-lock countdown/warning and avoid silently discarding a dirty draft.

#### M3 — Reloading from Database settings can leave a stale, still-savable editor

- **Evidence:** The settings dialog reloads the database (`src/editors.jsx:1332-1345`) and propagates changes through `onChanged={handleGroupChanged}` (`src/client.jsx:1056`). `handleGroupChanged` only refreshes the tree and entry list (`src/client.jsx:582-587`); it never clears or refreshes the selected `entry`. The banner-triggered reload in the workspace *does* clear the editor (`src/client.jsx:643-644`), showing the intended behavior.
- **Impact:** After a settings reload (or a merge that changes entries), the editor can still display an old draft. Saving that draft writes stale content over the reloaded database.
- **Minimal fix:** Before opening settings with a dirty editor, guard the transition. After any settings operation that reloads/merges entries (or generally after settings changes), clear the selected entry or re-fetch it and confirm before replacing a dirty editor.

#### M4 — Agent access is permissive by default but not disclosed in the panel

- **Evidence:** Defaults enable agent reveal and mutations (`cordis.patch.yml:15-18`, `lib/index.js:15-20`). The unlock screen only explains that “Remember password for agent tools” lets tools unlock the file (`src/client.jsx:354-366`, `src/i18n.js:16-17`, `src/i18n.js:335-336`); it does not state that, by default, agents can reveal protected values into session logs or edit/delete vault content. The panel receives the config but only consumes `rememberSupported` (`src/client.jsx:109`). Additionally, checking remember stores both the password and key-file bytes (`lib/vault-store.js:200-215`), while the UI hint mentions only the master password; the README is more accurate (`README.md:71-72`).
- **Impact:** A user may opt into auto-unlock for agents without realizing the default reveal/mutation capabilities and without realizing that a key-file factor is copied into the credential store. This is a security-disclosure gap, not just a documentation omission.
- **Minimal fix:** Show an **Agent access** summary in the unlock/settings UI (reveal, mutations, log implications) and make the remember hint explicitly mention key-file bytes. Consider defaulting `allowAgentReveal` to false or requiring explicit opt-in.

#### M5 — Rotating the master password leaves a stale remembered agent credential

- **Evidence:** Credentials are remembered only at unlock/create (`lib/vault-store.js:407`, `lib/vault-store.js:484`). `changeCredentials` updates the open session and file but never updates or deletes the stored record (`lib/vault-store.js:845-878`). `info` still reports `savedCredential: true` from the old record (`lib/vault-store.js:330`), and settings displays **Agent credential: Saved** (`src/editors.jsx:1404-1407`). Settings offers only **Forget saved agent credential**, not adding or rotating one.
- **Impact:** After changing the master password or key file, the UI continues to claim a saved agent credential exists, but agent auto-unlock will fail with invalid credentials. The stale secret also remains stored unnecessarily.
- **Minimal fix:** On successful credential rotation, update the saved credential if one exists, or delete it and report **Not saved**. Add an explicit “save current credentials for agent tools” action if users should be able to enable remember after unlock.

#### M6 — `get_attachment` ignores the explicit `reveal` flag

- **Evidence:** The tool description and schema say protected values are masked unless `reveal=true` (`lib/tools.js:264-266`, `lib/tools.js:296-299`), and the README makes the same claim for attachment contents (`README.md:112`, `README.md:156-158`). The implementation gates only on `allowAgentReveal` and returns attachment bytes regardless of `args.reveal` (`lib/tools.js:470-475`).
- **Impact:** With the default `allowAgentReveal: true`, an agent can retrieve attachment contents without asking for reveal. That contradicts the tool contract and the masking model users are told to expect.
- **Minimal fix:** Require `reveal === true` for attachment content retrieval (at least for protected binaries) or explicitly document that attachment bytes are always returned when reveal is enabled.

#### M7 — At the narrow breakpoint, group details and group actions are unreachable

- **Evidence:** At `max-width: 900px`, the CSS hides the group tree and hides `.dsh-kdbx-detail` unless `.dsh-kdbx-has-detail` is present (`src/styles.js:416-424`). That class is added only when an entry is selected (`src/client.jsx:743`). Selecting a group renders `GroupDetails` without adding the class (`src/client.jsx:975-987`), so the group detail pane remains hidden. The README says narrow layouts use a group dropdown (`README.md:87-88`) but does not explain that group editing is unavailable there.
- **Impact:** On narrow screens, users can browse groups but cannot edit, move, delete, restore, or empty the recycle bin through group details. Core management actions are inaccessible.
- **Minimal fix:** Treat a selected group as a detail view too (`has-detail` plus a mobile Back action), or provide a separate narrow-layout group editor route.

#### M8 — Save behavior is inconsistent and under-explained

- **Evidence:** Clicking **New entry** immediately creates and saves a placeholder titled “New entry” (`src/client.jsx:656-680`), and **New group** behaves the same way (`src/client.jsx:683-720`). Entry text edits require **Save entry** (`src/editors.jsx:248-273`), while attachments and history restores save themselves (`src/editors.jsx:388`, `src/editors.jsx:360`). The header badge now includes draft dirtiness (`src/client.jsx:761`), but the header Save button is still disabled unless the session itself is dirty (`src/client.jsx:770`). The README explains the entry-save rule (`README.md:75-76`) but not the placeholder creation or the other auto-saved operations.
- **Impact:** A user can create unwanted persisted placeholder entries by accident, and an “Unsaved changes” badge can sit next to a disabled Save button with no explanation. It is difficult to predict which actions are persisted immediately.
- **Minimal fix:** Either make creation local until the user saves, or clearly label it as immediately persisted and provide feedback. Give the header Save button an explanatory tooltip/label (or rename it “Save vault”) and document which entry-level operations immediately write to disk.

### Minor

#### m1 — Replacing an attachment happens without a confirmation

- **Evidence:** Upload always sends `overwrite: true` (`src/editors.jsx:373-397`), so choosing the same attachment filename silently replaces it. The dedicated warning string exists (`src/i18n.js:159`, `src/i18n.js:478`) but is only reachable through an API error that the panel never triggers. Entry history may preserve the prior state, but the user is not told that a replacement occurred.
- **Impact:** Users can unintentionally replace an attachment; the UI gives only a generic “Attachment added” toast.
- **Minimal fix:** Check for an existing name before upload and require explicit confirmation, or use overwrite=false and surface the existing warning with a Replace action.

#### m2 — Settings confirmations are rendered at the top of a long, scrolled dialog

- **Evidence:** Destructive settings actions set `pending` from controls near the bottom of the settings body (`src/editors.jsx:1501-1505`, `src/editors.jsx:1514-1518`, `src/editors.jsx:1539-1542`, `src/editors.jsx:1554-1558`), while the confirmation block is inserted before all sections (`src/editors.jsx:1375-1392`). The modal body is independently scrollable (`src/styles.js:141-143`), and the code neither scrolls to nor focuses the confirmation.
- **Impact:** If the user clicks Clean, Empty recycle bin, Reload, or Forget credential while scrolled down, the confirmation can appear off-screen; the click may look like it did nothing.
- **Minimal fix:** Scroll/focus the confirmation block or render confirmations in a proper nested dialog (with focus trapped) instead of at the document's top.

#### m3 — Search silently ignores the selected group/recycle view and caps results

- **Evidence:** `listEntries` uses `entriesExcludingRecycle` whenever a query is present (`lib/engine.js:623-634`), ignoring the selected `groupId`. Thus searching while **Recycle bin** is selected returns normal-vault entries, not trashed entries. The browser requests only 500 rows (`src/client.jsx:463`) but displays the unbounded total as the count (`src/client.jsx:465`, `src/client.jsx:738`, `src/client.jsx:899`); the prepared “X of Y entries” string (`src/i18n.js:100`, `src/i18n.js:419`) is unused.
- **Impact:** Search results can seem to come from the wrong scope, trash contents cannot be searched, and large vaults silently omit results after 500 without indicating truncation.
- **Minimal fix:** Make search scope explicit (global vs selected group, including recycle), and show “first 500 of N” or paginate when `total > entries.length`.

#### m4 — The password generator can apply a stale result after options change

- **Evidence:** Options are only held in state (`src/editors.jsx:1085-1086`); generating is explicit (`src/editors.jsx:1161-1173`, `src/editors.jsx:1201-1203`). Changing mode, length, or character classes does not clear or regenerate `result`, and **Use in entry** / **Copy** remain enabled for the old value (`src/editors.jsx:1102-1118`). Switching to passphrase mode still shows and can apply the previous password-mode result.
- **Impact:** Users can insert a value that no longer matches the visible generator settings.
- **Minimal fix:** Clear the result whenever generation options change, or regenerate automatically and mark the displayed value as stale.

#### m5 — No way to switch or open another vault while one is open

- **Evidence:** The unlocked-vaults list with **Switch** actions exists only in `UnlockView` (`src/client.jsx:211-237`). `KdbxApp` automatically adopts the last open vault on load (`src/client.jsx:1091-1104`). The workspace header has Back, Save, Generator, Settings, and Lock but no vault selector (`src/client.jsx:744-781`), and `UnlockView` is shown only when `vault` is null (`src/client.jsx:1180-1195`).
- **Impact:** To open another vault or use the advertised `maxOpenVaults` multi-vault capability from the panel, a user must first lock the current vault. That flow is not discoverable and may be mistaken for “this plugin only supports one vault.”
- **Minimal fix:** Add an always-available vault switcher/“Open another vault” action to the workspace header, or at least a command in Database settings.

#### m6 — A failed merge still clears the merge password and key-file fields

- **Evidence:** `run()` catches and displays errors without rethrowing (`src/editors.jsx:1263-1266`), and `merge()` unconditionally clears the password and key-file fields after awaiting it (`src/editors.jsx:1348-1359`).
- **Impact:** A typo or wrong password requires re-entering secrets after every failed merge attempt.
- **Minimal fix:** Clear those fields only on success (for example, have `run` return a success flag).

#### m7 — The URL Open action ignores URL override

- **Evidence:** The **Open** link is rendered only from `draft.url` (`src/editors.jsx:534-553`); the editable `overrideUrl` (`src/editors.jsx:663-672`) is never considered. README lists URL override as a supported entry field.
- **Impact:** Users who configure a KeePass URL override still launch the base URL, which can be surprising and potentially unsafe.
- **Minimal fix:** Prefer the trimmed `overrideUrl` when present, then fall back to `url`, and validate only the scheme that will actually be opened.

#### m8 — Custom controls and small targets may diverge from DSH conventions

- **Evidence:** The plugin defines its own buttons/inputs rather than host primitives; primary buttons are outlined/tinted and 30 px high (`src/styles.js:17-34`), whereas the installed DSH `Button` primitive uses a filled primary style with 36 px/28 px sizes (`.../dsh-client-ui-primitives/src/client/Button.module.css:8-45`). Icon-only controls are 28×28 px (`src/styles.js:43-46`) and tree carets are 20×24 px (`src/styles.js:207-210`). The entry password input is labelled by an unassociated `<span>` (`src/editors.jsx:495-532`).
- **Impact:** The panel may look subtly foreign next to native DSH controls, and touch/keyboard users have small targets and at least one unlabeled password field. This is inferred from CSS/JSX, not visually confirmed.
- **Minimal fix:** Reuse DSH primitives where practical, or align metrics/primary styling with the host tokens; increase interactive hit areas and associate the password field label with the input.

#### m9 — README says generated key files are written beside the database

- **Evidence:** `README.md:70` says a generated key file is written “beside the database,” while the create form lets the user enter an independent key-file path (`src/client.jsx:309-321`) and the server writes to that path. The Chinese README correctly says “指定路径” (`README.zh-CN.md:45`).
- **Impact:** English documentation can misstate where a security-critical key file will be stored.
- **Minimal fix:** Change the English sentence to say the key file is written to the specified key-file path.

### Nit

#### n1 — Copy failures are silent for TOTP and generated-password actions

- **Evidence:** `TotpCard` passes a no-op error callback when copying (`src/editors.jsx:117-123`); the generator copy path likewise notifies only on success (`src/editors.jsx:1106-1110`). The shared helper returns `false` on failure (`src/api.js:169-188`).
- **Impact:** If clipboard access fails, the user gets no “could not copy” feedback. Entry-password copy does report failure (`src/editors.jsx:521`), so behavior is inconsistent.
- **Minimal fix:** Pass the local error/notification handler and show the existing copy-failure message.

#### n2 — Remember option is silently absent when no credential store is available

- **Evidence:** The unlock screen renders the remember control only when `rememberSupported` is true (`src/client.jsx:354-366`), with no fallback message, although `panel.credentialsUnavailable` exists in both dictionaries (`src/i18n.js:39`, `src/i18n.js:358`).
- **Impact:** Users in such a profile cannot discover why the README-promised remember option is missing.
- **Minimal fix:** Render the explanatory message with the disabled/missing option.

## Things that look solid

- **Discoverability and first run:** A named, localized sidebar entry opens a focused unlock/create screen with path, password, key-file, generate/overwrite, confirm-password, recent-vault, and open-vault sections. Loading and inline error states are present.
- **Entry workflow breadth:** The editor exposes title, username, password reveal/copy/generate, URL, notes, protected custom fields, tags, group move, expiry, advanced fields, attachments, history, and TOTP with countdown.
- **Feedback for destructive actions where the UI knows the state:** Permanent deletes from the recycle bin, empty-recycle, cleanup, reload, and forgetting a credential all have explicit confirmation.
- **Accessibility basics:** Focus-visible outlines, reduced-motion handling, labelled icon buttons, modal focus trapping/Escape handling, `role=alert` errors, and cancel-first focus for confirmations are present.
- **Security defaults:** Raw master passwords are off for tools by default; reveal and mutation are gated; the panel does not write the master password anywhere unless remember is checked; protected fields are not searchable; file-change detection and Force save/Reload recovery are surfaced.
- **Theme source:** All `--dsw-alias-*` color tokens used by the plugin resolve in the installed DSH theme stylesheet. The CSS leans on theme tokens rather than hard-coded colors.
- **Localization/docs:** English and Chinese UI dictionaries have matching key sets, and the README configuration table now includes the KDF cost-limit settings.

## What remains unverified

- Visual rendering and CSS appearance in the real DSH Web UI: light/dark themes, contrast, typography, spacing, hover/focus visuals, and z-index/overlay behavior.
- Real responsive behavior at the 900 px and 600 px breakpoints when the panel is embedded in the actual DSH shell, including whether viewport-based media queries match the available panel width.
- End-to-end clicks and state transitions: unlock/create, save failure/recovery, mobile back, history restore, settings reload, and multi-vault switching.
- Browser clipboard, download, upload, and `localStorage` behavior.
- Actual DSH credential-store persistence/permissions and whether the “stale remembered credential” secret survives rotation as inferred.
- How DSH handles switching to another sidebar panel or reloading while this panel is mounted (whether the client is kept alive or unmounted).
- The runtime panel behavior of the latest source edits, because `lib/client.js` was older than the source snapshot when this review ended. A rebuild and fresh runtime check are required.
- Component-level UI tests: the test directory contains Host/engine/manifest tests, not browser/component tests for these flows.
