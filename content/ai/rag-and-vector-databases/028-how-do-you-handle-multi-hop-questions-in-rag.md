---
id: qgxrav2j8v
title: "How do you handle multi-hop questions in RAG?"
---

- A multi-hop question needs facts from several chunks (for example "who is the CFO of the company that acquired Acme?"), so single-shot retrieval and reranking usually fail because no single chunk contains the answer.
- Decomposition: an LLM splits the question into sub-questions, retrieves for each, and assembles the answer; predictable but adds latency and cost.
- Iterative or agentic retrieval: retrieve, reason, form the next query from partial answers, and repeat; more flexible, higher latency.
- Graph-based retrieval: represent entities and relations in a graph so multi-hop becomes traversal; best for relationship-heavy domains. Often decomposition is enough.
