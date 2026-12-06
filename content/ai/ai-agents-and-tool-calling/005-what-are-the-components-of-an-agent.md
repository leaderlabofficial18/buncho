---
id: qftmnrvvx3
title: "What are the components of an agent?"
difficulty: EASY
companies: ["Wells Fargo"]
asked: 33
---

- **Model:** An LLM or reasoning model that interprets inputs, makes decisions, and picks the next step
- **Tools:** External functions, APIs, search engines or databases the agent calls to read data or take real-world actions.
- **Agent Loop(Planning & Orchestration):** Breaks big goals into smaller steps, manages the execution loop (observe → think → act → repeat) and coordinates sub-agents or multi-step workflows.
- **Memory:** Stores context so the agent doesn't start from scratch every time. This includes short-term memory for the current task/session and long-term memory (often via vector stores or knowledge bases) for past interactions and persistent facts.
- **Instructions & Guardrails:** System prompts, rules, permissions, and human-in-the-loop approvals that keep the agent aligned with its goal and prevent risky or unauthorized actions.
