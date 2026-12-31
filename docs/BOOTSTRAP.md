# 初始化与迁移记录

初始化日期：2026-12-29。仓库：`lucaswenbo/vela_mechanics`，私有；命名沿用 `vela_uno` 和 `vela_onestroke`。

维护者本次授权范围为创建仓库并添加说明，参考 Vela UNO 迁移通用部分；建好后先不开发。因此当前不包含应用源码、依赖工程、构建工作流、RPK 或 Release。

## 迁移来源与范围

参考仓库：[lucaswenbo/vela_uno](https://github.com/lucaswenbo/vela_uno)。

| 文件 | 处理 |
| --- | --- |
| LICENSE、SECURITY.md、.gitignore、.github/pull_request_template.md | 原样迁移。 |
| AGENTS.md | 保留通用开发、生命周期、依赖、测试、分支、独立双审、额度与发布约定；替换卡牌专属目标、架构与验收，调整设备说明和仓库路径，追加当前阶段限制。 |
| docs/REVIEW.md | 通用双审流程与审查关口保持原文；仅替换仓库路径，并将旧仓库专属的规则链接与「已开启」状态改为本仓库尚未配置/验证。 |
| .github/copilot-instructions.md | 通用审查标准保留；替换项目名称、卡牌专属检查项、设备假设与交互检查项。 |
| CONTRIBUTING.md、NOTICE、Issue 模板 | 保留通用约定，只调整项目名称、仓库链接和游戏专属措辞/示例。 |
| README、docs/REQUIREMENTS.md、docs/ROADMAP.md、docs/DEVICE.md | 按「腕上机械馆」目标编写，明确计划与实际状态。 |

未迁移 UNO 游戏源码、图片、音频、构建产物、旧进度、签名、设备验证结论或构建工作流。UNO 的非商业许可沿用，不能将其称作 OSI 开源许可。

## GitHub 审查状态

已迁移 Codex + Copilot Lite 双重独立审查、主动触发、读取反馈、逐条核实、修复与新 HEAD 复审、额度节约和审查关口约定。

初始化时未修改本仓库的自动审查规则、分支保护、Codex 集成、账户权限、付费设置或额度。GitHub 仓库配置不会随 Markdown 文件迁移；初始化提交没有创建正式 PR 或触发外部审查。

2026-12-30 按维护者的继续指令补齐实际配置，已创建 [Copilot automatic review](https://github.com/lucaswenbo/vela_mechanics/settings/rules/30882467)，并通过 GitHub 设置页及 API 回读核实：Active、默认分支 main、review_on_push=false、review_draft_pull_requests=false、无 bypass actors，与 Vela UNO 的对应规则一致。本次仅启用 Copilot 自动请求，未修改分支保护、Codex 集成、账户权限、付费设置或额度，也未开始应用开发。实际 PR 的触发、完成与有效意见处置仍须按 REVIEW 核实，不能宣称已启用或通过自动双审。

## 校验

提交前检查文档相对链接、旧项目名称/路径残留、迁移差异、文件范围和空白错误。未运行应用测试、构建或模拟器/真机验证，因为当前尚无应用工程。
