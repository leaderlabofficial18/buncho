---
id: q5tw9i7p4g
title: "What is RAG-Fusion or multi-query retrieval?"
---

- An LLM generates several variants of the user query (paraphrases, sub-aspects), each is retrieved separately, and the result lists are merged, commonly with reciprocal rank fusion.
- It improves recall on ambiguous or underspecified questions, at the cost of extra LLM and retrieval calls.
- Order of techniques by added latency: cached rewrite, HyPE (offline), small-model rewrite, HyDE, multi-query, decomposition, then full agentic loops.
