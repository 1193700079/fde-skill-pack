# FDE 前线交付技能包

面向 AI 编码 Agent 的前线部署工程（FDE）交付技能包。把 ToB AI 交付流标准化为十一个可加载技能：先校准认知，再跑交付循环，最后是客户记忆与技术课纲。

## 技能清单

- `fde-guide` — 认知框架：PSF 三关、MVD 三军规、拒绝机制三防线、影子工作法、读旧写新、角色边界。新项目第一次进场先加载它。
- `fde-discovery` — 解析访谈纪要与交接材料：表面问题 vs 真实问题、干系人地图、领域术语映射、对证据做算术、唯一北极星指标。
- `fde-scope` — 逼出 wedge 问题与二元成功标准；模糊答案进 `unknowns.md` 变成可见的债。
- `fde-value-frame` — 单一杠杆、显式单位经济公式、`[measured]/[stated]/[estimated]` 假设分级、headline+敏感性、强制预演客户反驳。
- `fde-poc` — 一次性构建纪律 + 强制学习回写（stack/decisions/learnings 三路），是洁净室契约的前提。
- `fde-integrate` — 拒读 POC 代码的生产重建；集成战役四策略（系统地图先行、数据先于模型、用 AI 打 AI、知道何时绕开）。
- `fde-activate` — 上线不等于激活：热修复文化、评估体系三步、四种降门槛手法、支持者/影响者/受损者经营。
- `fde-triage` — 只读跨客户组合分诊：`blockers×3 + min(unknowns,5)×2 + within_7d×10`，给出今天先看谁。
- `fde-retro` — 每周四问复盘（shipped/stuck/learned/next），滞留项升 escalation，前瞻问题产出新 HIGH unknown。
- `fde-memory` — git ops 仓库规范：每客户 7 个上下文文件 + `learnings.jsonl`、session brief 协议、commit 纪律、交接与审计、FDE.md 部署简报。
- `fde-roadmap` — 15 步技术课纲（ML 基础到实时语音 Agent），全部公开链接，映射到 FDE 生命周期。

## 怎么用

技能在本 profile 的所有会话里都可通过 `skill` 工具加载。典型入口：

- 新客户：`fde-guide` → `fde-memory`（建客户目录）→ `fde-discovery` → `fde-scope` → `fde-value-frame`。
- 多客户的一天：先 `fde-triage`，按推荐动作干活。
- 构建阶段：`fde-poc`（value/showcase/feasibility）→ `fde-integrate`。
- 上线后：`fde-activate` + 每周 `fde-retro`。

客户上下文存在你自己的私有 git ops 仓库（约定 `~/fde-ops`）里——技能写结构化 Markdown 并 commit，没有托管服务、没有网络调用。

## 内容来源与许可

- 工作流技能蒸馏自 [fdestack](https://github.com/Dan-Cleary/fdestack)（MIT）与 [fdeops](https://github.com/suboss87/fdeops)（MIT）；记忆设计另参考 [openfde](https://github.com/memovai/openfde)（许可见其仓库）。
- 方法论蒸馏自范冰（XDash）的开源书《前线部署工程师》（[fde4.ai](https://fde4.ai)）：免费阅读、非商业性分享须注明出处，商业用途需作者书面许可。本文引用的案例与数字以原书附录 C 标注的出处为准。
- 课纲链接来自 [forward-deployed-engineer-roadmap](https://github.com/amitshekhariitbhu/forward-deployed-engineer-roadmap)（Apache-2.0），所链文章归 Outcome School 所有。

## 局限

- 技能是指令，不是运行时自动化：Agent 用常规工具（文件编辑、git、写代码）执行流程。没有仪表盘、没有托管状态、没有网络调用。
- 客户 ops 仓库由你自建自维护；技能包不替你建仓或推送。
- 蒸馏是有损摘要。完整 165 案例索引与章节细节，读原书与原始仓库。
