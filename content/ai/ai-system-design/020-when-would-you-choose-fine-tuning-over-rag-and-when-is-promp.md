---
id: q64a4s4xes
title: "When would you choose fine-tuning over RAG, and when is prompt engineering enough?"
pro: true
---

- Start with prompting: cheapest and fastest, and enough when the task is simple and examples fit in the prompt.
- Use RAG when the problem is knowledge: facts that change, private data, or a need for citations.
- Use fine-tuning when the problem is behavior: consistent style or format, domain-specific reasoning, lower latency and cost by moving to a smaller model, or tasks with plenty of examples.
- They combine well: fine-tune for format and tone, RAG for facts.
- Decide with an eval set: try the cheapest option first and move on only if the metrics fall short.
