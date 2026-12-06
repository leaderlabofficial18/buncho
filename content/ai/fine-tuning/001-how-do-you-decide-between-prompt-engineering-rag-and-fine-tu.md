---
id: qjbundjsyg
title: "How do you decide between prompt engineering, RAG and fine-tuning?"
---

- Short version: prompting and retrieval change what the model sees; fine-tuning changes how the model responds to what it sees.
- Start with prompting (cheapest, fastest). Add RAG when the gap is knowledge: private, large or fast-changing facts, citations, access control.
- Fine-tune when the gap is behavior: consistent format or tone, domain-specific reasoning, tool-use patterns, lower latency and cost by moving to a smaller model, or prompts that have become too long and brittle.
- Do not fine-tune to inject facts that change often, or when you have no reliable evaluation set and clean data.
- Common production answer is a hybrid: a small tuned model or adapter, retrieval for facts, and a tight prompt. Decide with an eval set, trying the cheapest option first.
