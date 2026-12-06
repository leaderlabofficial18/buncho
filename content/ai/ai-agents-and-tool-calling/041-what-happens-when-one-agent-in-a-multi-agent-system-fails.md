---
id: qcja5afamy
title: "What happens when one agent in a multi-agent system fails?"
difficulty: MEDIUM
asked: 52
---

- When one agent in a multi-agent system fails, the entire workflow may be interrupted or produce incomplete results, depending on how the system is designed.

- Common types of agent failures.

  | Failure | Example |
  | --- | --- |
  | Timeout | Agent takes too long to respond. |
  | API failure | LLM API returns an error. |
  | Invalid output | Agent returns unexpected JSON. |
  | Tool failure | Agent cannot access an external API. |
  | Hallucination | Agent produces incorrect information. |
  | Resource exhaustion | Agent exceeds token or memory limits. |

- **How do you handle agent failures?**

  - **Retry Mechanism**
    - Retry the failed agent when a temporary error occurs.
    - Use exponential backoff to avoid repeatedly hitting an unavailable service.
  - **Timeout Handling**
    - Set a maximum execution time for each agent.
    - Stop agents that exceed the limit.
    - Return a timeout error instead of waiting indefinitely.
  - **Fallback Agent**
    - If the primary agent fails, assign the task to another agent.
    - Alternatively, use a simpler fallback implementation.
  - **Checkpointing**
    - Save the agent's progress after important steps.
    - If an agent fails, resume from the last successful checkpoint.
    - Avoid repeating completed operations.
  - **Error Logging and Monitoring**
    - Record which agent failed and why.
    - Track execution time, retry count and error rate.
    - Use logs to identify problems.

```python

from langgraph.graph import StateGraph, START, END
from langgraph.types import RetryPolicy
from typing import TypedDict

class AgentState(TypedDict):
    query: str
    research: str
    result: str


def research_agent(state):
    # Simulate an API call
    response = "Found 10 AI internships"
    return {"research": response}


def matching_agent(state):
    if not state.get("research"):
        return {"result": "Research unavailable"}

    return {
        "result": f"Matching completed: {state['research']}"
    }


graph = StateGraph(AgentState)

# Configure retry policy
graph.add_node(
    "research",
    research_agent,
    retry_policy=RetryPolicy(
        max_attempts=3,
        initial_interval=1.0,
        backoff_factor=2.0
    )
)

graph.add_node("matching", matching_agent)

graph.add_edge(START, "research")
graph.add_edge("research", "matching")
graph.add_edge("matching", END)

app = graph.compile()

result = app.invoke({
    "query": "Find AI internships",
    "research": "",
    "result": ""
})

print(result["result"])
```
