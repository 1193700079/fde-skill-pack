---
name: fde-triage
description: 多客户分诊：扫描全部客户上下文，按紧急度公式排序，给出推荐第一动作。当用户提到多客户、先看哪个、组合、triage，或工作日开始且手头有多个进行中的客户项目时使用。纯只读，不写不改。
---

# 多客户分诊（Triage）

回答一个问题：**今天先看谁？** 纯只读视图，不写文件、不提交。

## 数据源

扫描 `customers/<客户>/` 目录（fde-memory 结构）。客户没有上下文目录的，标记"无记录"——那本身就是风险信号（人走知识丢的前兆）。

## 紧急度公式

```
urgency = blockers(HIGH 数) × 3
        + min(unknowns(HIGH 数), 5) × 2
        + 7 天内里程碑数 × 10
```

- blocker 是当前卡住推进的高危项（合规停滞、数据驻留冲突、高管否决）。
- unknowns 封顶 5 个参与计分——未知的债无限累积时，分诊会失真，此时该做的是清 unknowns 而不是继续排序。
- 7 天内里程碑权重最高：时间不可逆。

## 队列过滤（Cohort）

- `active`：最近 14 天有 commit 的客户（默认）
- `blocked`：只看有 HIGH 阻塞项的客户
- `all`：全部

## 输出格式

每个客户一段：

```
▶ 客户名 — 阶段（如：生产上线前一个月）
  Urgency: N  (blockers:x unknowns:y within-7d:z)
  HIGH blockers:
    - 具体阻塞项
  Upcoming:
    - YYYY-MM-DD：里程碑
```

最后给出 **RECOMMENDED FIRST ACTION**：第一个该看的客户 + 一句话理由（如"globex——13 天后生产上线，2 个 HIGH blocker，1 个 7 天内里程碑"）。

## 纪律

- 分诊不解决阻塞，它只决定注意力顺序。阻塞项的处理回到对应客户上下文里走 `fde-discovery`/`fde-scope`。
- 连续两周被分诊排在末尾且无进展的客户，提示用户做 go/no-go 判断（毕业标准没写的项目，拖得越久越像概念验证坟墓）。
