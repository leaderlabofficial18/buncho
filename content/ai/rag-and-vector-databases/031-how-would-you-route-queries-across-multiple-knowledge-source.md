---
id: q7sfvhicet
title: "How would you route queries across multiple knowledge sources?"
---

- A router (rules, a classifier, or an LLM with tool descriptions) decides which index or tool fits the question: product docs, policy documents, a SQL database, web search, or no retrieval at all for simple chat.
- Keep sources separate when their schemas, permissions or update cycles differ, and merge results only when the question spans several.
- Track routing accuracy as its own metric, provide a safe fallback (search everything or ask a clarifying question), and monitor which routes are used.
