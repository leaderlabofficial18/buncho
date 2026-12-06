---
id: q6m7ck7p2e
title: "What are guardrails, and how do you implement them?"
---

- Guardrails are checks around the model: input filters (toxicity, PII, injection attempts, off-topic requests), output filters (unsafe content, policy violations, ungrounded claims, schema validity), and action-level policies for tools.
- Implement with rules and regexes for simple cases, classifier or LLM-based moderation for nuance, and a policy engine that validates tool calls against the user's permissions.
- Run cheap checks first to save latency, decide whether to block, rewrite or escalate, and measure false positives so the product stays usable.
