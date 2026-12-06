---
id: q53992emhb
title: "Why do LLMs struggle with counting letters or exact arithmetic?"
---

- The model sees tokens, not individual characters, so "strawberry" may be two or three chunks and the letter count is not directly visible.
- Arithmetic is learned statistically from text rather than computed by an algorithm, so long multiplication or precise numeric tasks are error-prone.
- Fixes: let the model call a calculator or code interpreter as a tool, ask for step-by-step reasoning, and verify outputs programmatically.
