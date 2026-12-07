---
description: "Use when creating git branches, writing commit messages, preparing commits, or performing day-to-day git workflow in chatot. Covers branch naming, commit message structure, preview confirmation, and non-interactive git usage constraints."
name: "Chatot Git Workflow"
applyTo: "**/*"
---
# Git 工作流与提交规范

本仓库的 Git 提交遵循 VS Code 插件 [git-commit-plugin（redjue）](https://marketplace.visualstudio.com/items?itemName=redjue.git-commit-plugin) 的风格。该插件基于 [Angular 团队提交规范](https://github.com/angular/angular.js/blob/master/DEVELOPERS.md#-git-commit-guidelines)，本仓库的类型、图标与措辞约定均与其内置默认保持一致。版本发布脚本 `commit-and-tag-version`（`npm run release`）会按同一格式解析历史提交，因此提交信息必须准确分类。

## 分支与工作流

- 工作中如需新建 git 分支，分支名使用 `/` 作为层级分隔符，例如 `feature/reply/cache`、`fix/user/scope`。
- 不使用 `-` 作为整段分支名分隔形式，例如避免 `feature-reply-cache`、`fix-user-scope` 这类命名。
- 优先使用非交互式 git 命令，避免依赖交互式控制台流程。
- 如工作区本身已有未提交修改，不要回退或覆盖与当前任务无关的用户变更。

## 消息结构

按插件默认的「Angular」模板（`<icon>` 位于最前）生成，完整结构如下：

```
<icon> <type>(<scope>): <subject>

<body>

<footer>
```

- 首行 `<icon> <type>(<scope>): <subject>` 为头（`header`），必须单行。
- `<body>`、`<footer>` 按需填写；出现时与 `header` 之间空一行，无内容时整段省略。
- 必须严格符合本规范。

## 类型（`Type`）

类型只能取插件内置的下列之一，图标（`icon`）与类型一一对应，不得使用表外自定义类型：

| 图标 | 类型 | 含义 | 仓库使用提示 |
| --- | --- | --- | --- |
| 🎉 | `init` | 项目初始化 | 仅限仓库与项目脚手架建立 |
| ✨ | `feat` | 添加新特性 | 版本发布按 `minor` 升级 |
| 🐞 | `fix` | 修复 bug | 版本发布按 `patch` 升级 |
| 📃 | `docs` | 仅修改文档 | 含 `.github/` 下的游戏设计文档与约定文档 |
| 🌈 | `style` | 仅修改空格、格式缩进、标点等，不改变代码逻辑 | 与代码格式化、eslint 修复配合使用 |
| 🦄 | `refactor` | 代码重构，没有新增功能或修复 bug | 行为不变的重写 |
| 🎈 | `perf` | 优化，如提升性能、体验 | — |
| 🧪 | `test` | 增加测试用例 | — |
| 🔧 | `build` | 依赖相关的内容 | 依赖、构建、打包配置 |
| 🐎 | `ci` | CI 配置相关 | CI、docker 等配置修改 |
| 🐳 | `chore` | 构建流程、依赖库、工具等变动 | 发布脚本生成的 `chore(release)` 提交固定用此类型 |
| ↩ | `revert` | 回滚到上一个版本 | 建议 `subject` 说明回滚对象 |

## 范围（`Scope`）

`scope` 用简洁的小写英文标识本次改动所在的模块/系统，例如：

- 设计文档章节：`design`；`.github` 约定文档：`github`。
- 玩法系统落地后，用其在设计文档中的模块名或 `src/` 下的目录名，如城镇 `town`、世界地图 `world`、战斗采集 `combat`，界面层 `ui`。
- 发布提交固定为 `release`（由脚本生成，如 `🐳 chore(release): 0.1.0`）。
- 改动跨越多个模块时，用 ` & ` 并列多个 `scope`（如 `feat(ui & world): ...`）。

## 概述（`Subject`）

- 提交信息统一使用英文撰写（`type`/`scope` 固定英文，不得用中文代替），用词需精准描述改动，避免模糊、泛泛的表达。
- 应以精简的描述反馈当前修改主题，让读者一眼看清本次改动的主体，而非罗列全部细节。
- 用一句话说明本次提交「做了什么」，使用祈使/直陈语气；英文遵循 `Angular` 规则：祈使句现在时（`change`，而非 `changed` / `changes`）。
- 动词需具体、直接（如 `complete`、`correct`），避免 `fill out`、`work on`、`deal with`、`update something` 等迂回或笼统的动词短语。
- 英文首字母小写；句末不加句号。
- 不超过 60 字符（本仓库已在 `.vscode/settings.json` 中将 `GitCommitPlugin.MaxSubjectCharacters` 设为 60）。
- 并列多个动作时用 `&` 代替 `and`，以节省字符并保持简洁。
- 提及的关键字、代码符号、文件名、命令、配置项、模块名、依赖包名、工具名或产品名等技术标识符需用 `` ` `` 包裹以高亮展示，如 `PlayerController`、`npm run build`、`agents`、`redjue.git-commit-plugin`、`Git`。
- 不要在 `subject` 里解释「为什么改」——动机放入 `body`。

## 详情（`Body`）

`body` 同样用英文撰写，用词精准，避免模糊表述；内容围绕下列三个维度回答本次改动，并按此顺序排列。某个维度确实无内容时整项省略，不得为凑齐维度写空话。

1. 为什么做（`Why`）：说明本次改动要解决的问题或要达成的目标；动机写在这里，`subject` 不再重复。
2. 做了什么（`What`）：直接说明改了什么，不需要先点明主题或章节名。
3. 有什么影响（`Impact`）：说明改动的波及范围与后果，如行为变化、接口与数据格式变更、需要同步的其他位置；破坏性变更按「备注（`Footer`）」节写入 `footer`，不在此重复。

书写时另需遵守：

- 分点写各维度内容，分点用 ` - ` 前缀，点的顺序与上述三个维度一致。
- 不逐条列举文件路径或文件名来代表改动；文件名无法体现改动主题，仅在确有必要指向具体文件时才提及。
- 每行建议不超过 72 字符，避免在常见终端里被折行。
- 并列多个动作时用 `&` 代替 `and`。
- 提及的关键字、代码符号、文件名、命令、配置项、模块名、依赖包名、工具名或产品名等技术标识符需用 `` ` `` 包裹以高亮展示。

## 备注（`Footer`）

- 破坏性变更：`footer` 以 `BREAKING CHANGE: <说明>` 单独一段开头（与正文隔空行），版本发布将按 `major` 升级。
- 关联 issue：使用 `Closes #<编号>`、`Fixes #<编号>` 等关键字。
- 不添加 `Co-authored-by`、`Signed-off-by` 等协作署名尾注；`footer` 只登记破坏性变更与 issue 关联。

## 与版本发布的关系

`npm run release` 依据历史提交自动决定版本号：`feat` 升 `minor`、`fix` 升 `patch`、`footer` 含 `BREAKING CHANGE` 升 `major`，并生成形如 `🐳 chore(release): <版本>` 的发布提交。因此：

- 仅当确实新增用户可见特性时用 `feat`；纯修复用 `fix`；两者皆非用 `refactor`、`perf` 等，避免误升版本号。
- 不手工改写发布脚本生成的提交。

## 使用插件生成（推荐）

1. 在 VS Code 安装 `redjue.git-commit-plugin`，在「源代码管理」视图点击插件图标，或执行命令 `showGitCommit`。
2. 按向导依次填写：类型 →（可选）范围 → 概述 →（可选）详情 →（可选）备注 → `Complete`。
3. 插件自动拼装为 `<icon> <type>(<scope>): <subject>` 形态并完成提交。

手工 `git commit` 时同样按此规范书写。

## 示例

```
✨ feat(player): add `Dash` ability with cooldown

 - add dash input & cooldown state to `PlayerController`
 - play dash animation on trigger
```

```
🐞 fix(ui): correct `InventorySlot` focus order

The focus jumped back to the first cell after every refresh.
Closes #12
```

```
📃 docs(design): record confirmed assumptions & decisions

 - confirm assumptions in `Production Plan`
 - complete milestone, risk & test tables
 - confirm `Game Vision` target platform
```

```
🎈 perf(combat): reduce enemy spawn overhead

 - keep frame time stable when large enemy waves spawn
 - batch spawns into a single object pool & lower draw call count
 - cut frame time on mid-tier devices by about 30%
```

```
🐳 chore(release): 0.1.0
```

## 自查清单

- [ ] `type` 属于上表，`icon` 与 `type` 匹配
- [ ] `header` 单行，格式为 `<icon> <type>(<scope>): <subject>`
- [ ] 提交信息用英文撰写，且用词精准
- [ ] `subject` 以精简描述反馈当前修改主题，未堆砌细节
- [ ] `subject` 的动词具体、直接，未出现 `fill out` 等迂回或笼统的短语
- [ ] `body` 按「为什么做、做了什么、有什么影响」的顺序呈现，未逐条列举文件路径或文件名、校验命令、执行结果或验证结论
- [ ] 以「半角空格 + `-` + 半角空格」开头，并列多个动作时用 `&` 代替 `and`
- [ ] 提及的代码符号、文件名、命令、配置项、模块名、依赖包名、工具名或产品名等技术标识符用 `` ` `` 包裹
- [ ] `subject` 与 `body` 的技术标识符已用 `` ` `` 包裹
- [ ] `body` / `footer` 与 `header` 之间有空行
- [ ] 破坏性变更写入 `footer` 的 `BREAKING CHANGE:`
- [ ] 未添加 `Co-authored-by` 等协作署名尾注

## 最后阶段：预览确认

- 在执行 `git commit` 之前，必须先展示最终提交信息与差异内容，并等待人工确认。
- 没有人工确认，不能执行任何提交命令；不得直接提交。
- 预览确认必须覆盖：最终 `header`、`body`、`footer`，以及当前改动范围与差异摘要。
- 只有在人工确认后，才允许执行最终提交动作。

> 这是强制规则：提交必须经过人工确认，且确认通过后才能提交。
