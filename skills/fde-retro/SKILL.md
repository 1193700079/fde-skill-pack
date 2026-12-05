---
name: fde-retro
description: 交付复盘：按客户每周四问（shipped/stuck/learned/next），滞留项升为 escalation 候选，前瞻问题产出新 HIGH unknown。当用户提到周复盘、这周交付了什么、卡在哪、学到了什么、下周要什么为真，或每个工作周结束时使用。
---

# 交付复盘（Engagement Retro）

按客户、按周。没有单独的 todo 系统——客户上下文文件**就是** todo 系统，复盘的职责是让它不腐烂。

## 四个问题（必问，逐条回答）

1. **Shipped**：这周交付了什么？对照 scope 的二元成功标准，哪些过了线、哪些没有。没过的不许写"接近完成"，写具体差距。
2. **Stuck**：卡在哪？每个 stuck 项必须有 owner 和解除条件。卡了两周以上的，标 escalation 候选。
3. **Learned**：学到了什么？分三类路由——新技术事实 → `stack.md`；设计决策 → `decisions.md`；跨客户适用 → `learnings.jsonl`。（POC 的回写纪律在这里同样生效。）
4. **Next**：下周做什么？必须是 shipped 的延续或 stuck 的解除动作，不允许是"继续推进"。

## 滞留检测

扫描该客户**跨多次 retro** 反复出现的项：

- 同一个 blocker 出现在三次 weekly retro → 正式 escalation 候选，提醒用户升级（找决策者、换切口、或体面散伙）。
- 同一个 unknown 滞留多周 → 在输出里显式点名，它已经在 session brief 里出现太多次了。

## 前瞻问题（最有产出的一步）

> **在下一个里程碑之前，什么必须为真？**

这个问题持续产出 FDE 正要忘记的 HIGH unknown——"风险委员会复审前，数据驻留问题必须有书面结论"这类。每个产出项标 `[retro-<DATE>]` 审计标签，写入 `unknowns.md` HIGH。

## 输出

1. `retro-<YYYY-MM-DD>.md`：四问逐条 + 滞留检测 + 前瞻问题清单。
2. 路由更新：stack.md / decisions.md / unknowns.md / learnings.jsonl。
3. 提交：`fde-retro: <客户> <YYYY-MM-DD>`。

复盘不是文档仪式：如果四问的答案全是"无"，说明这个客户该做 go/no-go 判断了。
