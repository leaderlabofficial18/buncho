---
id: qis7gb7u2c
title: "How do agents plan, and what is the difference between chain-of-thought and tree-of-thought?"
difficulty: HARD
asked: 68
---

- AI agents plan by breaking a broad goal into ordered steps, picking tools or actions and adjusts the plan based on the new result.
- **How Agents Plan**
  - **Clarify the goal:** Identify what needs to be done and what constraints apply.
  - **Break down and order tasks:** Split a big goal into smaller steps and decide which tools to use.
  - **Execute and observe:** Run a step, look at the output or error and update the plan if something changes or fails
- Chain-of-thought (CoT) follows a single linear path, whereas Tree of Thoughts (ToT) explores multiple reasoning branches at each step, scores them and backtracks from dead ends.
- CoT struggles if an early step goes wrong because the chain keeps building on it. ToT evaluates branches, drops weak or dead-end paths and backtracks.
- CoT is fast and cheap. ToT is slower and much more expensive because it explores and scores multiple paths.
