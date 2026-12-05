# FDE 前线交付技能包（fde-skill-pack）

把 ToB AI 交付流标准化为 AI Agent 可消费的上下文与技能。一个 DSH 插件（bundle），安装后在本 profile 的所有会话里提供 11 个 `fde-*` 技能：

| 技能 | 作用 |
|---|---|
| `fde-guide` | 认知框架：PSF 三关、MVD 三军规、拒绝机制、影子工作法、角色边界 |
| `fde-discovery` | 访谈/交接材料 → 真实问题、干系人、领域映射、北极星指标 |
| `fde-scope` | wedge 问题 + 二元成功标准，模糊项进 unknowns |
| `fde-value-frame` | 单一杠杆、单位经济、假设分级、预演反驳 |
| `fde-poc` | 一次性构建 + 强制学习回写 |
| `fde-integrate` | 洁净室生产重建 + 集成战役四策略 |
| `fde-activate` | 热修复、评估体系、降门槛、变革管理 |
| `fde-triage` | 多客户紧急度排序（只读） |
| `fde-retro` | 每周四问复盘 + 滞留升级 |
| `fde-memory` | git ops 仓库规范、session brief、交接、FDE.md |
| `fde-roadmap` | 15 步技术课纲（公开链接） |

## 内容来源

- 工作流：[fdestack](https://github.com/Dan-Cleary/fdestack)（MIT）、[fdeops](https://github.com/suboss87/fdeops)（MIT）、[openfde](https://github.com/memovai/openfde)
- 方法论：范冰《前线部署工程师》开源版（[fde4.ai](https://fde4.ai)），非商业使用须注明出处
- 课纲：[forward-deployed-engineer-roadmap](https://github.com/amitshekhariitbhu/forward-deployed-engineer-roadmap)（Apache-2.0）

## 实现

- `index.js`：Host 插件，向 `ctx.skills` 注册一个 bundled 技能提供者（rank 600，同名用户技能可覆盖）。
- `skills/<name>/SKILL.md`：YAML frontmatter（name/description）+ 指令正文。
- 无运行时依赖、无网络调用、无构建步骤。

## 安装

**从本仓库安装**（推荐）：DSH Desktop → **Plugins > Add plugin**，填 git 地址 `git+https://github.com/1193700079/fde-skill-pack.git`；或由 Agent 用 `plugin_manager install_bundle` 指定该地址安装。

**本地目录安装**：**Plugins > Add plugin** 选择本目录；或由 Agent 用 `plugin_manager install_bundle` 安装。安装后新会话的技能目录中即可看到 `fde-*` 技能。

## 许可

插件代码 MIT。技能内容各来源许可不同，详见 `docs/DETAIL.md` / `docs/DETAIL.zh.md`。
