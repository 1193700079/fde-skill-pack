# FDE Skill Pack

Forward-deployed engineering (FDE) delivery skills for AI coding agents. The pack turns the ToB AI delivery workflow into eleven agent-loadable skills: methodology first, then the delivery loop, then memory and curriculum.

## What it does

- `fde-guide` — cognitive framework: PSF three gates, MVD three rules, rejection mechanisms, shadow-work method, read-old-write-new, role boundaries. Load this first in a new engagement.
- `fde-discovery` — parse interview transcripts and handoff material into stated-vs-real problem, stakeholder map, domain-term map, and one north-star metric.
- `fde-scope` — force the wedge question and binary success criteria; vague answers become visible debt in `unknowns.md`.
- `fde-value-frame` — one lever, explicit unit-economics formula, `[measured]/[stated]/[estimated]` labels, headline + sensitivity, mandatory pushback rehearsal.
- `fde-poc` — throwaway build discipline plus the mandatory learnings write-back that makes the clean-room contract work.
- `fde-integrate` — production rebuild that refuses to read POC code; integration-battle strategy (system map first, data before model, AI-fights-AI, know when to route around).
- `fde-activate` — shipped is not activated: hot-fix culture, three-step eval system, four threshold-lowering techniques, champion/influencer/loser change management.
- `fde-triage` — read-only cross-customer portfolio ranking: `blockers×3 + min(unknowns,5)×2 + within_7d×10`.
- `fde-retro` — weekly four-question review (shipped/stuck/learned/next) with stale-item escalation and forward-looking "what must be true" unknowns.
- `fde-memory` — the git ops-repo schema (7 context files per customer + `learnings.jsonl`), session-brief protocol, commit discipline, handoff and audit, and the FDE.md agent deployment brief.
- `fde-roadmap` — the 15-step technical curriculum (ML basics through real-time voice agents) with public blog and video links, mapped to the FDE lifecycle.

## How to use

Skills are available in every session of this profile through the `skill` tool. Typical entry points:

- New customer: `fde-guide` → `fde-memory` (create the customer directory) → `fde-discovery` → `fde-scope` → `fde-value-frame`.
- Multi-customer day: `fde-triage`, then work the recommended customer.
- Build phases: `fde-poc` (value/showcase/feasibility) → `fde-integrate`.
- Post-launch: `fde-activate`, weekly `fde-retro`.

Customer context lives in your own private git ops repo — the skills write structured markdown and commit it. Nothing is hosted, no external service is required.

## Sources and licenses

- Workflow skills distilled from [fdestack](https://github.com/Dan-Cleary/fdestack) (MIT) and [fdeops](https://github.com/suboss87/fdeops) (MIT); memory design also draws on [openfde](https://github.com/memovai/openfde) (see that repo for its license).
- Methodology distilled from the open-source book 《前线部署工程师》 by 范冰 (XDash), [fde4.ai](https://fde4.ai) — free to read and share non-commercially with attribution; commercial use requires the author's written permission. Case data and figures cited here come from the book's own sourced chapters (its Appendix C).
- Curriculum links from [forward-deployed-engineer-roadmap](https://github.com/amitshekhariitbhu/forward-deployed-engineer-roadmap) (Apache-2.0); the linked articles are owned by Outcome School.

## Limitations

- The skills are instructions, not runtime automation: the agent executes the workflow with its normal tools (file editing, git, code). No dashboards, no hosted state, no network calls.
- The customer ops repo must be maintained by the user (any directory, `~/fde-ops` by convention); the pack does not create or push repositories on your behalf.
- Distilled content is a lossy summary of the sources; for the full 165-case index and per-chapter detail, read the original book and repos.
