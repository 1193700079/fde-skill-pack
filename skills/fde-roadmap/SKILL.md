---
name: fde-roadmap
description: FDE 技术技能路线图：15 步学习路径（ML 基础 → LLM 原理 → 模型选型 → 提示词/上下文工程 → RAG → Agent → 编码 Agent 工程 → Evals → 安全 → 延迟成本 → 微调 → 系统设计 → 实时语音 Agent 实战 → 面试），每步附公开博客与视频链接。当用户提到 FDE 技能补课、该学什么、技术缺口、面试准备，或问某个 AI 工程主题该从哪入手时使用。
---

# FDE 技术路线图（Roadmap）

来源：Outcome School 的公开路线图仓库（amitshekhariitbhu/forward-deployed-engineer-roadmap，Apache-2.0）。仓库本身是链接目录，没有代码；所有文章在 outcomeschool.com 免费阅读，部分配 YouTube 视频。

## 使用方法

- **按顺序走**，每步建立在上一步之上。零基础也能从 Step 0 开始。
- 每步内部按给定顺序读文章；有视频的话题文章和视频二选一或都看。
- **每步自检一个问题**："如果客户明天问我这个，我能解释并做出决定吗？" 能，才进下一步。FDE 要的是广度——LLM、RAG、Agent、评估、推理、安全、系统设计，每样都要够快做出判断。

## FDE 项目生命周期 → 学习步骤映射

| 项目阶段 | FDE 做什么 | 对应步骤 |
|---|---|---|
| Discover | 理解客户问题，定义成功 | Step 0 |
| Learn the toolbox | 知道 AI 能做什么不能做什么、为什么 | Step 1-3 |
| Prototype | 数天内用客户数据做出能跑的 demo | Step 4-7 |
| Prove value | 用 evals 度量质量、摆出数字 | Step 8 |
| Harden | 安全、可靠、快、便宜 | Step 9-11 |
| Deploy | 设计完整系统，决定跑在哪 | Step 12 |
| Ship | 一个真实用例把所有东西串起来 | Step 13 |
| Interview | 求职准备 | Step 14 |

## 十五步清单

0. **Must Know**——六个每次会议必出现的词：LLM、RAG、MCP、Agent、Fine-tuning、Quantization。
   视频：AI Engineering Explained（youtube.com/watch?v=lnfWvX66FUk）
1. **ML 基础**——监督/无监督、特征工程、train/val/test 划分、bias-variance、混淆矩阵、precision/recall、神经网络、反向传播、强化学习入门。（outcomeschool.com/blog/ 下有全部文章）
2. **LLM 如何工作**——自回归、预训练、tokenization/BPE、embedding、余弦相似、Transformer、self-attention、greedy/beam 解码、temperature、top-k/top-p、logprobs、token 流式、上下文窗口、lost in the middle、幻觉的 token 级解释。
3. **为客户选模型**——没有唯一最优模型。SLM vs LRM vs MoE、多模态/VLM、LLM routing。取决于任务、预算、延迟、数据能去哪。
4. **提示词与上下文工程**——system prompt、in-context learning、CoT、self-consistency、prompt chaining、Tree of Thoughts、context engineering、context compaction、prompt caching。大多数 FDE 项目的第一次大赢来自这里（最快最便宜）。
5. **客户数据 RAG**——embedding 模型、向量库、ANN/HNSW、语义搜索、倒排索引、BM25、稀疏 vs 稠密、混合搜索、reranker、OCR、chunking 策略、Contextual Retrieval、HyDE、query rewriting、ColBERT、图像 embedding、embedding/semantic cache、Agentic RAG、GraphRAG、Vectorless RAG。
6. **Agent 与工具集成**——function calling、约束解码、Agent loop、ReAct、Plan-and-Execute、Reflection、human-in-the-loop、agent 记忆、MCP、Agent Skills、多 Agent 系统、子 Agent、Agent 通信、编排、computer-use、浏览器 Agent、deep research agent。
7. **Agentic 工程**——Harness engineering、Loop engineering、Graph engineering、LangChain、LangGraph、Claude Code 如何工作、Cursor 如何工作。FDE 被期待数天内出货，编码 Agent 是主要手段。
8. **Evals 与可观测性**——LLM 评估指标/基准/方法、LLM-as-a-judge、RAG 评估、Agent 评估、trace/span/metric、data drift vs concept drift。**对 FDE，evals 不是可选项，是向客户证明价值的手段。**
9. **安全与信任**——guardrails、prompt injection 防御、jailbreak、data poisoning、LLM watermarking。
10. **延迟与成本**——prefill vs decode、首 token 延迟、GPU 显存、KV cache、PagedAttention、continuous batching、speculative decoding、PD 分离、量化、GGUF、llama.cpp、Ollama、vLLM、SGLang、TensorRT-LLM。
11. **微调**——何时该微调何时不该。instruction tuning、LoRA、QLoRA（单卡）、prefix tuning、知识蒸馏、灾难性遗忘、RLHF、DPO。
12. **AI 系统设计**——model serving、LLM gateway、GPU/CUDA、TPU/LPU/NPU、云 vs 端侧部署。配套仓库：github.com/amitshekhariitbhu/ai-system-design。
13. **实战：实时语音 AI Agent**——约 50 篇，FDE 最常被要的客户部署。cascaded vs speech-to-speech、半双工/全双工、WebRTC vs WebSocket、turn-taking、endpointing、barge-in、打断 vs 背景噪声、backchannel、中断截断上下文、延迟预算、time-to-first-audio、sentence chunking 喂 TTS、流式 TTS、speculative 生成、填充词、慢工具调用遮蔽、语音 Agent 的 system prompt、结构化输入、确认纠正、长通话状态管理、多 Agent handoff、通话结束判定、发音词典、ASR 关键词加权、口音与噪声、中途换语言、SIP/RTP 电话接入、DTMF、传真机检测、外呼、带上下文转人工、评估、模拟 caller 测试、生产指标、trace 调试、实时通话 guardrails、千路并发扩展、每分钟成本。
14. **FDE 面试准备**——三类考题：① 用 AI Agent 编码（真实开发：构建、调试、端到端交付功能）；② AI 系统设计（给定客户问题设计 RAG/Agent/语音 Agent，权衡质量/延迟/成本/安全，Step 5-13 打底）；③ 客户情景（模糊业务问题，问对问题、定义成功、选方案、讲简单，Step 0+8 打底）。

## 与其他技能的配合

- 学完 Step 5/8/13 后，回到真实项目用 `fde-poc` 和 `fde-activate` 的评估体系纪律落地。
- 技术选型判断（Step 3/10/11）直接喂给 `fde-scope` 的可行性检验和 `fde-value-frame` 的成本公式。
- 本路线图只负责"你会什么"；"项目怎么推"看 `fde-guide`。
