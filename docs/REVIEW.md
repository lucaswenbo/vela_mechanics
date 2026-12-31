# 代码审查与合并

## 双重独立审查
- Codex：检查整体逻辑、架构、回归、测试和可复现性。
- GitHub Copilot Lite：独立审核 PR diff（账户及仓库默认和上限均为 Lite），使用 .github/copilot-instructions.md，尤其关注未覆盖的兼容性与错误路径。
- 两者检查同一版 HEAD；记录真实审查状态与评论链接。修复后对新 HEAD 复查，不仅机械接受 AI 建议。
- P0（崩溃/数据安全等阻断风险）或 P1（重大缺陷）必须修复并验证。P2 评估影响并解决或记录维护者接受的原因；P3 可按需处理。不得将仅 AI 给出的赞同当成正式维护者批准。
- 优先完成 Codex 和 Copilot 两套独立审查。若一个因额度、服务、权限或合理等待后仍未完成，另一个已真实完成当前 HEAD 的审查且已核实并处理有效意见（P0/P1 及其他阻断风险必须解决），可继续已授权开发和验收，无须等待另一套或额外请求许可；在 PR 如实记录缺失审查、原因、证据和后续待办，恢复可用时继续跟进，不得宣称双审通过。若两个均未完成当前 HEAD 的有效审查，在达到审查关口并合理尝试后必须暂停推进，明确告知维护者两个状态、原因、PR/HEAD、已完成验证与可选方案，询问下一步并等待决定；不得擅自跳过、合并或发布。审查成功不等于维护者授权，其他已有测试、分支保护、发布及权限规则不变。

## 官方 Codex Code Review（必须执行）
- 仓库内每个正式 PR，包括纯文档、AGENTS/REVIEW 等规范、构建/CI、依赖、配置与代码变更，都应主动请求官方独立 Codex Code Review。先检查 PR 是否已自动请求针对当前 HEAD 的 Codex 审查；如果没有，由开发者在 PR Conversation 中实际发布以下独立一行评论：

```text
@codex review
```

借助具有相应权限的 GitHub 连接器、已认证的 GitHub CLI 或 GitHub 页面提交评论。不要用开发者自己的总结、自我审查、普通 review 提交或仅在聊天中提及来替代官方审查。自动或手动触发都应核实 GitHub 上出现真实审查请求/响应；若官方集成未启用、没有访问权限、超出额度或未响应，记录真实未完成状态并按上述审查关口处理，不声称已成功触发；只有零审或另需替代审查时询问维护者。

## 双审闭环（负责开发的智能体必须跟进）
1. 正式 PR 准备完成后并行发起 Codex 与 Copilot 独立审查，记录请求时间、PR 链接、当前 HEAD SHA、各自的请求/待审/完成/失败状态。避免同一 HEAD 重复请求。
2. 在任务进行期间主动跟踪审查提交、PR Conversation、行内评论、未解决讨论和后续回复；可以并行运行测试或检查不依赖回执的工作，但不能将“已请求”“机器人已回复”“无红叉”当作审查完成。不要只查看 GitHub 的状态徽章，必须阅读两者实际反馈。对于确已完成且无发现的审查也保留真实证据。
3. 核对已返回审查是否覆盖当前 HEAD，优先收齐双方反馈；建立统一问题清单，保留来源、评论链接、路径/行号、P0-P3 优先级、复现/证据、处置与复查状态。重复意见可合并，但不得丢失任一审查来源或忽略实质问题。
4. 逐条结合源码、Vela 官方文档、测试证据判断。落实真实缺陷的最小修复，优先 P0/P1 并补充回归测试；P2/P3 依据风险修复或记录延期原因及维护者接受情况。对于误报、无效意见或超范围建议，给出具体代码/测试依据；不能无理由标记解决，也不能因建议来自 AI 就盲目修改。
5. 将处置反馈回复到原审查讨论或 PR 日志，列明所修 commit、实际测试命令和结果。确认最新 HEAD，并为变更/修复后的新版本重新请求两套独立审查，持续读取新反馈，优先双方完成且重大问题清零并通过检查；如果合理等待后仍缺一方，按审查关口处置；对已真正解决的讨论再标记解决。
6. 两套审查若有冲突，以源码、官方文档、可复现测试和仓库规范为准，并说明判断证据；不要只选一个审查结果。如果一套不可用，记录尝试、原因及待办，另一套有效完成当前 HEAD 且问题处理后可继续；若另需其他独立审查替代才要求维护者批准。
7. 如果审查耗时超出当前任务可用时间，报告仍待审、明确未完成项、PR/HEAD 与后续处理步骤；一套有效完成可继续已授权工作，零审则暂停并询问维护者；不擅自合并，恢复工作时优先读取已有反馈；不要虚构持续后台监听或宣称完成后放任不管。等待期间不得重复无效触发或绕过额度。
8. 合并/正式发布前按上述审查关口核实已完成审查的最新 HEAD、处理结论、缺失审查记录及实际测试结果；P0/P1 未解决或尚有待处理的重要反馈时不得合并。不能用审查触发的时间代替最终结果，也不能把 AI 审查当成维护者审批。

## 开发者主动触发 Copilot（必须执行）
每次创建或更新正式 PR 后，开发者/Codex 应主动确认该 PR 最新 HEAD 的 Copilot 审查状态，即使仓库没有启用自动审查。若自动审查已请求、正在运行或已覆盖该 HEAD，则不要重复请求或浪费额度。否则在现有授权与免费额度内，通过 GitHub PR 的 Reviewers 选择 Copilot，或使用已认证的 GitHub CLI：

```bash
gh pr edit PR-NUMBER --repo lucaswenbo/vela_mechanics --add-reviewer @copilot
```

（将 PR-NUMBER 换成实际 PR 编号。）创建 PR 时也可用官方 CLI 的 `gh pr create --reviewer @copilot`，但如果已知仓库会自动请求，优先避免重复审查。使用 GitHub 连接器仅限其实际支持的 Copilot 请求操作；不得用评论中的 @提及、普通 Code Review 提交或自建机器人冒充 Copilot。对于已完成且代码有重要修复的 PR，在最新 HEAD 重新请求 Copilot（GitHub PR 页面 Reviewers 中的重新审查按钮可用时优先使用），并再次执行 Codex 独立审查。
- 请求后核实 GitHub 已接受；区分待审、进行中、完成、失败/不可用。读取实际评论与审查结果，记录 PR 链接、被审查的 HEAD SHA 和真实状态；发现额度或权限错误时不要反复消耗资源。
- 如果临时没有 CLI/权限、Copilot Student 权益失效、额度耗尽或 GitHub 不支持请求，则明确写出阻塞原因及手动操作路径，按审查关口处置：另一套真实完成可继续；若两套都未完成，告知维护者并询问下一步。不得伪造审查完成、绕过额度、支付超出授权的费用，或因 AI 审查未完成而擅自合并。
- 若审查结果迟迟未返回，记录已请求及待审状态，继续不依赖回执的测试；维护者仍掌握合并/发布授权；若一套有效完成且阻断问题解决，不额外等待另一套；若两套均未完成，暂停并询问维护者。处理 P0/P1 和重要修复，复查后再申请合并。
- 2026-12-30 已创建并通过 GitHub 设置页及 API 回读核实本仓库的 [Copilot automatic review](https://github.com/lucaswenbo/vela_mechanics/settings/rules/30882467) 规则，Active，适用默认分支 main；Review new pushes 与 Review draft pull requests 均关闭，与 Vela UNO 的触发配置一致。新正式 PR 仅在作者有 Copilot 代码审查权限和可用 AI Credits 时自动请求。配置回读不等于真实 PR 审查完成；每个正式 PR 仍须核实实际触发与结果，未触发时使用上述手动请求兜底。

## 节省额度

Copilot 一律使用 Lite（账户及仓库默认、最高等级均为 Lite）；不要自行提升档位或购买额度。每个正式 PR 请求两套审查，已有同一 HEAD 的结果或在途请求不重复；不对草稿、每次临时推送、无代码变化/仅 PR 文本更新重复审查，不因已知额度或账务阻塞反复尝试。重要实质修订集中提交、针对新 HEAD 复审；始终核实并处理真实反馈。先在本地/隔离环境做适用的验证，把远程 CI 留给相关变更与发布候选；仅文档变更避免无关重型功能回归（明确要求的检查仍需执行），不跳过受影响的功能、安全或发布验证，不为了节省额度伪造或改写检查状态。

## GitHub 配置建议（维护者执行）
1. 激活 GitHub Education 提供的 Copilot 权益，检查个人账户实际计划、剩余额度与预算。
2. 每个正式 PR 核实自动 Copilot 审查；未触发则手动请求，另行在 PR 中发送 @codex review（若未自动触发官方 Codex 审查）。两套审查独立执行，并按上面的闭环跟踪。
3. 仓库 Settings → Rulesets → New ruleset → New branch ruleset，名称可用 Copilot review；Enforcement status 选 Active，Target branches 选默认分支，勾选 Automatically request Copilot code review。默认不要选 Review new pushes 或 Review draft pull requests，以节省额度；重要修复后手动要求复审。若该规则在当前 GitHub/Copilot 计划不可用，按上面的手动流程执行。GitHub 官方的个人级自动审查计划列表不含 Copilot Student；不要将 GitHub Pro 仓库权益与 Copilot Pro 订阅混为一谈。
4. 若账户计划不支持自动请求，按 PR 手动请求；若完全不提供云端审查，可在受支持的 IDE 中进行独立审查并记录结果。
5. 主分支建议禁止强推及删除，要求 PR、解决讨论、通过实际存在的 CI 检查；是否要求一名独立人工批准由维护者按协作者数量决定，避免单人项目锁死。不要让 AI 自动批准替代维护者确认。
6. 仅允许使用已包含额度或明确批准的预算。建议额外 AI 消费预算为零；不以 API token 或 Actions 绕过配额。

本仓库 Copilot 自动审查规则已启用并核实配置；仓库文件本身不代表每个 PR 已审查、Copilot 权益已验证或 Codex 集成已启用。Codex 仍需按上述流程主动请求；实际 PR 审查状态与额度仍须确认。

参考：
- https://developers.openai.com/blog/custom-code-review-rules-for-codex
- https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/configure-code-review
- https://docs.github.com/en/copilot/get-started/plans
- https://docs.github.com/en/copilot/how-tos/use-copilot-agents/use-code-review
- https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets
