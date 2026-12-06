---
id: qbd2rpc54e
title: "What query transformation techniques improve retrieval?"
---

- Rewriting: turn a vague or conversational message into a clear standalone query, using chat history to resolve pronouns and references.
- Multi-query: generate several paraphrases or sub-questions, retrieve for each, and merge results (often with RRF).
- HyDE: have an LLM write a hypothetical answer, embed it, and retrieve documents similar to it, which helps when queries and documents look very different.
- Step-back prompting and decomposition: ask a broader question first, or split a complex question into sub-questions answered separately.
- All add LLM latency and cost, so apply them selectively and check that they actually improve retrieval metrics.
