---
id: q7auec243d
title: "Agent vs Chatbot vs Workflow"
difficulty: EASY
asked: 49
---

- A chatbot is a conversational program that talks and answers questions. It doesn't take action.
- An AI agent is an AI system that can
  - Understand a goal
  - Decide what actions + tools are needed
  - Observe the results
  - Decide the next action
  - Continue till the goal is completed
- A workflow follows a predefined sequence of steps used to accomplish a task.

```python
START
 ↓
Get resume
 ↓
Extract text
 ↓
Calculate skills
 ↓
Generate report
 ↓
END
```

| **<span style="color: #ffffff">Workflow</span>** | **<span style="color: #ffffff">Agent</span>** | **<span style="color: #ffffff">Chatbot</span>** |
| --- | --- | --- |
| <span style="color: #ffffff">Predefined path</span> | <span style="color: #ffffff">Dynamic path</span> | <span style="color: #ffffff">Mainly responds</span> |
| <span style="color: #ffffff">Developer controls flow</span> | <span style="color: #ffffff">LLM can influence flow</span> | <span style="color: #ffffff">Usually conversation-focused</span> |
| <span style="color: #ffffff">More predictable</span> | <span style="color: #ffffff">More flexible</span> | <span style="color: #ffffff">May not use tools</span> |
| <span style="color: #ffffff">Easier to test</span> | <span style="color: #ffffff">Harder to test</span> | <span style="color: #ffffff">Usually simpler flow</span> |
| <span style="color: #ffffff">Usually cheaper</span> | <span style="color: #ffffff">Can consume more tokens</span> | <span style="color: #ffffff">User drives each step</span> |
