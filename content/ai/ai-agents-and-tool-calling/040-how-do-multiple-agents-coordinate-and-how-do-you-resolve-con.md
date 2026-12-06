---
id: qcyk3rfpvr
title: "How do multiple agents coordinate and how do you resolve conflicts?"
difficulty: HARD
asked: 86
---

- Multiple agents coordinate by sharing information, passing task results, and following a common workflow managed by an orchestrator or a shared state.
- However, different agents may sometimes produce conflicting results, duplicate work or make different decisions.
- There are five common coordination mechanisms.
  - **Orchestrator based coordination**
    - A central orchestrator assigns tasks to specialized agents.
    - It decides which agent should execute next.
    - It collects their outputs and combines the results.
  - **Shared State**
    - Agents access a common state.
    - Each agent reads the information it needs and updates its own output.
    - This avoids repeatedly passing the entire conversation history.
  - **Sequential Coordination**
    - Agents execute in a predefined order.
    - One agent's output becomes the next agent's input.
  - **Parallel Coordination**
    - Multiple agents work on independent tasks simultaneously.
    - Their results are collected by an aggregator.
  - **What types of conflicts can happen?**

| Conflict | Example |
| --- | --- |
| Information conflict | Two agents report different job salaries. |
| Decision conflict | One agent recommends a job; another rejects it. |
| Data conflict | Two agents overwrite the same shared state. |
| Duplicate execution | Two agents submit the same job application. |
| Priority conflict | Agents disagree about which task to execute first. |

- **How do you resolve conflicts?**
  - Define Clear Agent Responsibilities
  - Use a Centralized Decision Maker
  - Use Structured Shared State
  - Add Human Approval
- **How would you implement coordination in LangGraph?**

```python
from typing import TypedDict
from langgraph.graph import StateGraph, START, END

class AgentState(TypedDict):
    query: str
    research: str
    verification: str
    final_result: str


def research_agent(state):
    return {
        "research": "Job A and Job B found"
    }


def verification_agent(state):
    return {
        "verification": "Job A is not eligible. Job B is eligible."
    }

def orchestrator(state):
    research = state["research"]
    verification = state["verification"]

    return {
        "final_result": (
            f"Research: {research}\n"
            f"Verification: {verification}\n"
            "Decision: Recommend verified Job B."
        )
    }

graph = StateGraph(AgentState)

graph.add_node("research", research_agent)
graph.add_node("verification", verification_agent)
graph.add_node("orchestrator", orchestrator)

graph.add_edge(START, "research")
graph.add_edge("research", "verification")
graph.add_edge("verification", "orchestrator")
graph.add_edge("orchestrator", END)

app = graph.compile()

result = app.invoke({
    "query": "Find suitable AI internships",
    "research": "",
    "verification": "",
    "final_result": ""
})

print(result["final_result"])
```
