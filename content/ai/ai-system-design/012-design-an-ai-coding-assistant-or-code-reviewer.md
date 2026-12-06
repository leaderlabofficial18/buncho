---
id: qc2xfxpszu
title: "Design an AI coding assistant or code reviewer"
pro: true
---

- Context building: index the repo (code chunks, symbols, dependency graph) and retrieve relevant files; for review, send the diff plus related code.
- Model routing: a small fast model for autocomplete (a few hundred ms), a larger model for chat, review, and multi-file edits.
- Safety: run generated code only in a sandbox, scan for secrets and license issues, and require approval before anything executes.
- Output quality: run linters, type checks and tests on suggestions; filter low-confidence review comments to avoid noise.
- Privacy: respect repo permissions, redact secrets, and do not train on customer code by default.
- Metrics: suggestion acceptance rate, edits after acceptance, test pass rate, and latency.
