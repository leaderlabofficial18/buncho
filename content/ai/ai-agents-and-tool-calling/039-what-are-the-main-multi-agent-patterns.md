---
id: q6anu4uc69
title: "What are the main multi-agent patterns?"
difficulty: MEDIUM
asked: 66
---

- **Supervisor / Orchestrator Pattern:** A central agent (Supervisor) manages multiple specialized agents.
  - Supervisor receives the user's request.
  - Decides which agent should handle each task.
  - Assigns tasks to specialized agents.
  - Collects their results.
  - Produces the final response.

![](./images/image-49a3cadc.png)

- **Sequential / Pipeline Pattern:** Agents execute one after another. The output of one agent becomes the input of the next agent.

![](./images/image-e64b19d3.png)

- **Parallel / Concurrent Pattern**
  - Multiple agents work on independent subtasks simultaneously.
  - Their results are collected and combined by an aggregator.

![](./images/image-cb19c544.png)

- **Hierarchical Pattern**
  - Agents are organized into multiple levels.
  - A top-level manager delegates tasks to sub-managers, who coordinate their own specialized agents.

![](./images/image-016f0f8a.png)

- **Collaborative / Debate Pattern**
  - Multiple agents independently analyze the same problem, exchange opinions, and critique each other's outputs.
  - A final agent or evaluator combines their findings.
