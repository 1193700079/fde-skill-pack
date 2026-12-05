---
name: fde-memory
description: 客户业务记忆规范：git ops 仓库结构、7 个上下文文件、session brief 协议、commit 纪律、交接与 FDE.md。当用户提到客户上下文、项目记忆、交接、人走知识丢、会话开始前的上下文加载，或为既有客户开始新会话时使用。核心信条：用技能管流程执行，用仓库管业务记忆。
---

# 客户业务记忆（Memory）

**git 历史就是项目履历本身。** 笔记和代码一样被 commit；unknowns 和 bug 一样被严格跟踪；二元成功标准和类型一样被强制。没有外部系统要维护，没有笔记应用会忘记。

## 仓库结构（私有 ops 仓库）

```
~/fde-ops/                      # 独立 git 仓库，与客户代码仓库分开
├── customers/<客户>/
│   ├── profile.md              # 公司概况、项目阶段
│   ├── stack.md                # 语言、基础设施、认证、数据系统、硬约束
│   ├── stakeholders.md         # 支持者、决策者、技术对接人、怀疑者
│   ├── blockers.md             # 当前阻塞项，按严重度 HIGH/MED/LOW
│   ├── unknowns.md             # 开放未知项，按严重度，带审计标签
│   ├── decisions.md            # 决策日志，每条带理由
│   ├── timeline.md             # 关键日期、里程碑、历史
│   ├── discovery-<date>.md     # 每次访谈一份
│   ├── scope-<date>.md         # 每次定界一份
│   ├── value-frame-<date>.md   # 每次价值框架一份
│   ├── poc/                    # 一次性原型 + README
│   ├── integrate/              # 生产代码 + README
│   └── retro-<date>.md         # 每次周复盘一份
└── ~/.fde-ops/learnings.jsonl  # 跨客户学习账本（一行一条）
```

## Session Brief 协议（进入客户会话必做第一步）

任何 fde-* 技能跑在该客户上之前，先输出 session brief：

1. 开放 unknowns（HIGH 优先，含滞留周数）
2. 当前 blockers
3. 距上次会话的 drift（时间线上发生了什么）
4. 跨客户 learnings 相关条目（`learnings.jsonl` 里与该客户技术栈/情境匹配的）
5. 推荐第一动作
6. 问一句"有什么新的？"——把回答路由进对应文件

## Commit 纪律

- 每个技能执行完必须 commit。
- message 格式：`<技能名>: <客户> <YYYY-MM-DD>`。
- `git log -- customers/<客户>/` 应能回答："这个项目发生了什么、什么顺序、谁决定了什么。"

## unknowns 闭环（自己闭合，不需要 todo 系统）

`fde-scope`/`fde-value-frame`/`fde-retro` 把模糊项推入 `unknowns.md` HIGH → session brief 浮现 → `fde-triage` 把数量计入紧急度 → `fde-retro` 标记跨周滞留项。模糊回答变成**可见的债**，债会自己浮到水面。

## 交接协议（handoff）

项目换人时，上下文必须完整转移：

- **debrief**：每次客户对话后，把笔记变成带来源的决策与下一步。
- **audit**：继承的声明（"客户说过…"、"我们决定…"）要对照证据核查，无证据的降级为 unknown。
- **handoff 文档**：带着开放问题一起交接——交接的不是完成状态，是完整问题清单。
- 交接后的第一会话，新工程师/新 Agent 必须从 session brief 开始，不得凭旧文档直接干活。

## FDE.md（Agent 部署简报）

仓库根维护一份 `FDE.md`，是任何 Agent 进场先读的东西：

- 我们服务谁、使命是什么
- 什么绝不能违反（硬约束）
- 信任哪些数据源、谁拍板
- 使用记忆与任务账本的精确协议
- 从仓库事实生成，不能与上下文文件漂移；FDE 自己的笔记放在可再生成的保留块里

## learnings.jsonl（复利）

跨客户可泛化的模式，一行一条 JSON：

```json
{"date":"2026-05-19","pattern":"Snowflake 环境常禁 UDF","source":"globex/poc","applies":"数据集成选型"}
```

三个项目之后，你不再重复发现同样的事——这是交付资产化的最小单元，也是"收入随人头线性增长"的对冲。
