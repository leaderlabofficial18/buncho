---
id: q64v8hcgis
title: "How do you test an AI agent before shipping it?"
---

- Unit-test each tool (inputs, errors, permissions) without the model.
- Integration-test full trajectories with mocked tools: did the agent pick the right tools in a sensible order and finish within budget?
- Run prompt-regression suites with LLM-as-judge plus assertions, and a red-team set for injection and misuse.
- Roll out gradually (shadow mode, canary, human approval for risky actions) and watch task success, cost and escalation metrics.
