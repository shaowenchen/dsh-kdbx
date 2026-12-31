# DeepSeek Harness KDBX 密码库

[English](./README.md) | 简体中文

![KDBX 图标](icon.svg)

在 DeepSeek Harness 中读取、编辑和管理本地 KeePass KDBX 数据库。插件在左侧边栏新增“**密码库**”入口，并注册 `kdbx_vault`、`kdbx` 两个代理工具。

## 效果

### 插件

在 DSH 里管理本地 KeePass 密码库。

在面板中解锁 `.kdbx` 文件后，可以查看、搜索和编辑条目，也能直接生成 TOTP 和密码。

![KDBX 密码库面板](docs/images/dsh-kdbx-plugin.png)

## 功能

- **密码库**：解锁已有 `.kdbx` 或新建 KDBX 4 数据库；支持主密码、密钥文件或两者同时使用；生成随机密钥文件；修改主密码/密钥文件；手动锁定与空闲自动锁定。
- **新建密码库存储**：在面板中新建的数据库保存到 DSH Host 的 `$DSH_HOME/kdbx-vaults`（默认 `~/.dsh/kdbx-vaults`），无需浏览器下载；选择或生成的密钥文件也保存在该目录。存量文件从浏览器打开后仍使用临时工作副本，通过写回或下载保存。
- **本地 Workspaces 文件列表**：页面采用扁平三栏；左栏自动发现并列出本地 `~/Workspaces`（可通过 `workspacesRoot` 配置）下的 `.kdbx` 文件以及插件目录中的数据库，点击文件即可切换，“发现文件”按钮可手动重新扫描。本地 Workspaces 文件原地读取；通过“上传文件”上传的 `.kdbx` 保存到插件目录 `$DSH_HOME/kdbx-vaults`。文件行上的 ⋯ 菜单或右键提供“从列表移除”（只隐藏，可在页面恢复）和“移除文件”（确认后永久删除磁盘文件）。右侧显示当前文件的解锁表单或条目/分组管理区，右上角提供条目的新增与移除。
- **文件选择**：从运行浏览器的设备选择文件，因此 DSH Host 在另一台机器上也能正常使用。桌面 Chromium 可通过文件句柄把保存写回原文件；移动端和其他浏览器使用系统文件选择器，并通过“保存到设备”显式下载。全程无需手动输入路径。
- **最近使用的数据库**：解锁界面保留一小段打开过的密码库列表，显示数据库名称、文件名和上次打开时间，参考 KeePassXC 的最近数据库列表。桌面 Chromium 会记住文件句柄，点击最近项可直接重新读取；没有持久句柄的浏览器或句柄失效时，点击后会要求重新选择文件。在面板中新建的 Host 密码库会记录 Host 路径，点击后用密码和 Host 密钥文件重新解锁。最近记录不保存主密码，也不保存 KDBX 内容。
- **KDBX 格式**：KDBX 3.1 / 4；AES-KDF、Argon2d、Argon2id；AES-256-CBC、ChaCha20；GZip。新建 KDBX 4 默认使用 Argon2id（64 MiB、3 轮）。
- **条目**：标题、用户名、密码、URL、备注、任意自定义字段（受保护或明文）、标签、标准图标、自定义图标、前景/背景色、URL 覆盖、到期时间、Auto-Type 配置、质量检查标记和自定义数据。
- **分组**：嵌套分组、重命名/编辑、移动、移入回收站、恢复、根分组保护。
- **历史版本**：内容变化时自动生成快照，可查看并恢复。
- **附件**：添加、覆盖、下载、删除；可作为受保护二进制保存。
- **TOTP**：`otpauth://totp/...`、KeeOtp 的 `TOTP Seed` / `TOTP Settings`、KeePass 原生 `TimeOtp-*` 字段（SHA1/SHA256/SHA512、6–10 位）。
- **回收站**：删除/恢复条目与分组、永久删除、清空回收站、数据库缺少回收站时创建。
- **搜索**：大小写不敏感，匹配非受保护字段值、字段名和标签；范围为当前选中的分组及其子分组（选“所有条目”时为所有非回收站条目）。选中回收站后可搜索回收站内容。永远不会搜索受保护字段值（包括密码）。
- **密码生成器**：可选字符类别的随机密码，以及 EFF 大词表口令短语模式。
- **数据库维护**：清理历史/未使用附件/自定义图标、切换 KDBX 版本和 KDF、KeePass 合并、从设备文件重新载入。
- **代理工具**：读写/搜索密码库、按需返回掩码或明文、生成 TOTP 和密码、管理附件与历史版本。

## 环境要求

- DeepSeek Harness `0.3.0-rc.1` 至 `0.4.x`（`>=0.3.0-rc.1 <0.5.0`）。
- Node.js 支持 `crypto.argon2`（Node 24.22.2+），用于 KDBX 4 的 Argon2。
- 使用“密码库”面板需要 Web profile；只要 profile 有工具注册表，Host 工具也可单独使用。

## 安装

从 GitHub 仓库安装（推荐；本地 `link:` / `file:` 目录安装已废弃）：

```sh
dsh plugin --profile web add github:shaowenchen/dsh-kdbx
```

也可以在 **Plugins → Add plugin** 中填写 `github:shaowenchen/dsh-kdbx`。

### 升级

```sh
dsh plugin --profile web update dsh-kdbx
# 或重新安装 GitHub 源：
dsh plugin --profile web add github:shaowenchen/dsh-kdbx
```

本地迭代流程：在本地仓库改完后先 commit 并 `git push` 到 GitHub 的 `shaowenchen/dsh-kdbx`，再执行上面的命令从 GitHub 安装/更新 profile。不要再在 Web profile 中使用指向本地仓库的 `link:` / `file:` 依赖；profile 依赖变更后按提示重启 `dsh web`。

[`cordis.patch.yml`](cordis.patch.yml) 会插入 `dsh-kdbx` 行并注册：

- 浏览器面板使用的已认证 `/api/dsh.kdbx` 路由；
- `kdbx_vault` 和 `kdbx` 工具；
- 通过 `dsh.client` 注册的侧边栏入口与主面板。

运行时不需要安装 npm 依赖：`kdbxweb` 及其依赖已打包在 `lib/vendor/kdbxweb.mjs`。唯一 peer 依赖是 DSH 提供的 `@deepseek-ai/schemastery`。

## 使用面板

在左侧边栏打开 **密码库**。

1. 在左侧文件列表中选择自动发现到的 `.kdbx` 文件（文件列表会在页面打开、窗口重新获得焦点时自动刷新，也可以点击“发现文件”重新扫描；点击“上传文件”可把浏览器所在设备的 `.kdbx` 上传到插件目录），输入主密码，按需选择密钥文件，点击“解锁”。本地 Workspaces 文件会原地读写；从浏览器打开的存量临时文件仍按原有写回/下载方式保存。
2. 或点击右上角的“新建密码库”，填写数据库名称，再设置主密码并选择或生成密钥文件。新数据库和选择/生成的密钥文件都保存到 DSH Host 的 `$DSH_HOME/kdbx-vaults`，无需下载；创建界面会显示保存目录。
3. 浏览器上传的会话只在 Host 内存中保留主密码，不提供“记住主密码”选项，因为锁定会删除临时副本。在面板中新建的 Host 密码库在锁定后仍保留在 Host，可从左侧文件列表用密码重新打开。解锁界面也会说明当前代理权限：是否可读取受保护内容、修改密码库、直接传入主密码。
4. 浏览分组树、搜索条目，选择条目或分组。注意：**“新建条目”和“新建分组”会立即创建并保存占位内容**，输入后的修改需要点“保存条目”/“保存分组”；附件上传和历史恢复也会立即保存。标题栏的“保存”按钮会优先保存当前有未保存修改的条目/分组编辑器，否则保存密码库层面的修改。
5. “数据库设置”可修改主密码/密钥文件、切换格式/KDF、清理、回收站操作、从设备文件重新载入、删除已记住的代理凭据，以及合并另一个本地数据库。密钥文件和合并来源都从当前设备选择。修改主密码/密钥文件时，如果新因子可用会同步更新已记住的代理凭据，否则会删除它；重载和合并会重置当前编辑器视图，避免旧草稿覆盖新内容。

对于**从当前设备打开的存量文件**，桌面 Chromium 通过 File System Access API 把保存直接写回所选文件。移动浏览器、Firefox、Safari 等没有可写句柄的浏览器上，“保存”只更新 Host 临时副本，并在标题栏显示“保存到设备”按钮与横幅，直到你下载文件；“保存到设备”会下载最新的 `.kdbx` 副本，可在设备文件管理器中用它替换原文件。锁定尚未保存到设备的密码库时会先确认，因为临时副本会被删除。标题栏还会显示当前文件是已关联可写句柄，还是仅为浏览器临时副本。**在面板中新建的密码库**保存在 `$DSH_HOME/kdbx-vaults`，直接保存 Host 文件，不出现下载提示；密钥文件保存在同一目录，重新打开时自动使用。

左栏顶部的文件列表自动发现本地 Workspaces 文件与插件目录文件；点击已解锁的文件会直接切换，点击未解锁的文件会在右栏显示解锁表单。文件行上的关闭按钮只把文件从列表隐藏（记录在浏览器本地存储中），可通过“恢复已移除”重新显示；不会删除磁盘文件。

对于 Host 路径密码库（例如由代理工具解锁或在面板中新建的密码库），如果解锁后文件被外部修改，保存会被拒绝，面板会提供“强制保存”和重新载入。对于浏览器上传的密码库，“从设备文件重新载入”会重新读取本地文件（没有句柄时会再次要求选择文件），并丢弃内存中未保存的修改。锁定的浏览器会话和 Host 进程退出时会删除所有临时文件；`$DSH_HOME/kdbx-vaults` 中的新库文件会保留。

解锁后的密码库使用两栏（条目列表、编辑器）；分组统一通过条目列表顶部的下拉框选择；“编辑分组”会打开分组编辑器，条目编辑器和分组编辑器都提供“返回列表”。小于 900px 时变为列表/详情布局。手机和平板上的文件选择使用操作系统自带的文件选择器；主要控件使用更大的触控区域，输入框避免 iOS 聚焦缩放。

密码库解锁后，顶部状态条会显示空闲自动锁定的倒计时与进度条，并提供“立即锁定”按钮；用户操作会重置倒计时，有未保存的编辑草稿时会暂停自动锁定。

## 配置

在 profile 的 `cordis.patch.yml` 中添加 `id: dsh-kdbx` 覆盖项：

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

| 字段 | 默认值 | 含义 |
| --- | --- | --- |
| `autoLockMinutes` | `15` | 空闲多少分钟后锁定；`0` 关闭。也可以在页面右上角“设置”里修改（保存在浏览器本地存储中）。有未保存修改时会先尝试保存。 |
| `agentTools` | `true` | 注册 `kdbx_vault` 与 `kdbx` 工具。 |
| `allowAgentReveal` | `true` | 允许代理工具在请求 `reveal: true` 时返回受保护字段值和附件内容。 |
| `allowAgentMutations` | `true` | 允许代理工具新建/编辑/删除密码库内容。 |
| `allowPasswordInTools` | `false` | 允许工具参数直接携带主密码。保持关闭可避免主密码进入会话日志。 |
| `allowedRoots` | `[]` | 工具/API 使用的 Host KDBX 与密钥文件路径的可选目录白名单；为空表示允许用户或工具选择任意路径。 |
| `workspacesRoot` | `~/Workspaces` | 面板扫描本地 `.kdbx` 文件的目录，本地文件原地读取；上传的文件和新建的密码库保存在 `$DSH_HOME/kdbx-vaults`。目录不存在时会跳过扫描。 |
| `maxAttachmentBytes` | `26214400`（25 MiB） | 附件大小上限。 |
| `maxFileBytes` | `268435456`（256 MiB） | 读取 KDBX 文件的大小上限。 |
| `maxUploadBytes` | `67108864`（64 MiB） | 浏览器上传本地 KDBX 文件时允许的大小上限。请求体使用 base64 JSON，因此实际请求更大。 |
| `maxOpenVaults` | `8` | Host 内存中同时保持解锁的密码库数量上限。 |
| `maxKdfMemoryMiB` | `1024` | 接受 KDBX 文件请求的 Argon2 内存上限（MiB）。可按需提高以打开内存开销较大的密码库。 |
| `maxKdfIterations` | `1000` | 接受 KDBX 文件请求的 Argon2 迭代次数上限。可按需提高以打开强度较高的密码库。 |
| `maxAesKdfRounds` | `100000000` | 接受 KDBX 文件请求的 AES-KDF 轮数上限。 |

## 代理工具

在带 `ctx.tools` 的 profile 中，代理可使用两个工具。面板解锁的密码库可立即被工具使用。

### `kdbx_vault`

动作：`status`、`unlock`、`create`、`lock`、`save`、`reload`、`info`、`change_credentials`、`set_version`、`set_kdf`、`cleanup`、`merge`、`generate_keyfile`、`forget_credential`。

解锁方式按推荐顺序：

1. 让用户在“密码库”面板中解锁。
2. 使用 `passwordEnv` 指向存放主密码的环境变量。
3. 使用面板中记住的凭据（未传密码时自动使用）。
4. 仅当 `allowPasswordInTools: true` 时才接受 `password` / `newPassword` 参数。

`change_credentials`、`set_version`、`set_kdf`、`cleanup`、`merge` 会立即保存文件；`save` 可用于显式重试和 `force` 强制保存。

### `kdbx`

动作：`list_groups`、`list_entries`、`search`、`get_entry`、`create_entry`、`update_entry`、`move_entry`、`delete_entry`、`restore_entry`、`history`、`restore_history`、`create_group`、`update_group`、`delete_group`、`restore_group`、`empty_recycle_bin`、`create_recycle_bin`、`list_attachments`、`get_attachment`、`add_attachment`、`delete_attachment`、`totp`、`generate_password`、`list_icons`、`add_icon`。

写操作会立即保存。`reveal: true` 返回受保护字段或附件内容（需要 `allowAgentReveal`）；否则受保护值返回 `null`，并带 `protected: true`、`hasValue`，附件内容会被拒绝。搜索范围为 `groupId` 及其子分组，省略时为所有非回收站条目，并且不会匹配受保护值。自定义字段需要受保护时，可同时使用 `protectedFields` 与 `fields`。

## 安全模型

- **面板中的主密码**只通过已认证的同源路由发给 DSH Host，只在解锁期间保存在 Host 内存中。浏览器上传的文件不会被记住；记住选项只适用于工具/API 打开的 Host 路径密码库。如果浏览器与 Host 不在同一台机器，请通过 HTTPS 访问 DSH。
- **记住的凭据**以 `grant` 记录形式保存在 DSH 凭据库的 `dsh-kdbx/<vault-id>` 下，可在“数据库设置”中删除。记录包含主密码和/或密钥文件字节；修改凭据时若新因子已知会同步更新，否则会删除，避免代理继续使用过期凭据。
- **自动锁定**在空闲超时后清除内存中的数据库和凭据哈希。有未保存修改时先尝试保存；如果保存失败（例如文件已被外部修改），密码库会保持解锁以免丢数据。面板存在未保存的条目/分组草稿时会保持解锁并显示明确提示；保存或放弃草稿后恢复空闲锁定。设为 `0` 关闭自动锁定。
- **文件写入**使用同目录临时文件、`fsync`、rename/link 原子替换，权限 `600`。保存前比较文件指纹（mtime、大小、inode），外部修改会触发 `file-changed`，除非使用 `force`。读取/写入前会解析符号链接到目标文件。
- **浏览器上传**会复制到 `$DSH_HOME/kdbx-sessions` 下的私有会话目录（权限 `700`），工作文件权限 `600`。锁定、空闲自动锁定和插件退出时会删除该目录。文件句柄保存在浏览器的 IndexedDB 中；不可用或权限被拒绝时，面板会退回到显式下载，直到重新选择文件。
- **新建密码库**持久保存在 `$DSH_HOME/kdbx-vaults`（权限 `700`，文件权限 `600`），选择或生成的密钥文件也在同一目录；锁定会话或插件退出时不会删除。
- **最近使用的数据库**只保存数据库名称、文件名、文件大小、上次打开时间、本地文件句柄引用或 Host 密码库/密钥文件路径（`localStorage` 与 IndexedDB）。不会保存主密码或 KDBX 内容。可在解锁界面逐条移除或清空。
- **代理 reveal** 会把密码写进工具结果和会话日志，默认开启以便使用；可设 `allowAgentReveal: false` 关闭。`totp` 只返回派生的验证码，不返回种子。
- **工具参数中的原始主密码**默认关闭，因为参数会进入会话日志。`passwordEnv` 可避免出现在参数中；本插件不会记录该环境变量的值。
- **搜索**排除受保护字段值，避免搜索变成密码枚举通道；搜索范围限定在当前分组及其子分组，只有选中回收站时才能搜索回收站。
- **KDF 开销限制**会在任何密钥派生之前从文件头检查，避免恶意或异常 KDBX 文件迫使 Host 分配无界的 Argon2 内存或消耗无界的 AES-KDF 轮数。如确有合法的昂贵密码库，可提高上述三个上限。

## 支持格式与限制

- 支持 KDBX 3.1 和 KDBX 4（4.0/4.1）；不支持 KeePass 1.x 的 `.kdb`。
- 拒绝 KDBX 4 的 Argon2 v1.0（版本参数 `0x10`）；Node 的 crypto 实现的是现代 KeePass/KeePassXC 使用的 Argon2 v1.3（`0x13`）。
- 不支持硬件挑战响应（YubiKey），工具也无法透传。
- Auto-Type 配置可读取和保留，但插件不会向其他应用发送按键。
- 存量浏览器上传的 KDBX 文件通过把字节复制到 Host 临时工作副本来跨机器使用；保存依赖浏览器的写回 API 或显式下载。新建密码库保存在 Host 的 `$DSH_HOME/kdbx-vaults`，无需下载。代理工具仍可直接打开 Host 文件系统路径，并在浏览器密码库解锁期间操作同一个会话。
- 附件通过本地同源路由以 base64 传输，大小受 `maxAttachmentBytes` 限制。
- 面板每次列表请求最多加载 500 个条目；匹配更多时标题栏显示“显示 500 / N”，可通过搜索或分组缩小范围。
- 工具/API 支持 KDBX 自定义图标；面板目前显示通用条目/分组图标，不逐一渲染所有 KeePass 图标编号。

## 开发

```sh
npm install
npm run build       # 重新打包 kdbxweb 与客户端
npm test            # Node 测试套件
```

主要文件：

- `lib/engine.js` — 基于 kdbxweb 的密码库操作（加密、条目、分组、附件、TOTP、历史、回收站、合并）。
- `lib/vault-store.js` — 已解锁会话状态、文件 I/O、原子写入、自动锁定、凭据记录与校验。
- `lib/api.js` — `/api/dsh.kdbx` 请求分发。
- `lib/tools.js` — `kdbx_vault` 和 `kdbx` 工具定义。
- `src/client.jsx`、`src/editors.jsx`、`src/ui.jsx`、`src/styles.js` — 面板界面。
- `src/browser-files.js` — 浏览器文件选择器、File System Access 写回、会话与本地文件映射以及保存/下载协调。
- `src/recents.js` — 最近数据库元数据、本地文件句柄持久化、去重与清理。
- `scripts/build-vendor.mjs` — 将 `kdbxweb` 与 `@xmldom/xmldom` 0.9.12 打包。

打包的 `kdbxweb` 使用新版 DOM parser 的 `onError` 回调，替代已移除的 `errorHandler` 对象。测试覆盖 KDBX 3.1 与 Argon2id 样本、RFC 6238 TOTP 向量、密码生成、条目/分组历史、附件、回收站、凭据修改、合并、Host API 与代理工具配置开关。如果机器安装了 `keepassxc-cli`，测试还会验证本插件创建的 KDBX 文件可被 KeePassXC 打开。

## 许可证

MIT。kdbxweb、xmldom、fflate 与 EFF 词表的第三方声明见 [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md)。
