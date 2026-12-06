---
id: qetcipnfst
title: "How do you evaluate a RAG system when you have no labeled data?"
---

- Bootstrap a test set: sample chunks, have an LLM write realistic questions and reference answers from them, filter out vague or leaky ones, and manually review a subset.
- Use reference-free metrics (faithfulness, answer relevancy) with LLM judges, plus programmatic checks (citations exist and match, answers in the right format).
- Collect real queries from users as soon as possible, label a sample with domain experts, and grow the set with failures; synthetic data helps you start but rarely matches real user behavior.
