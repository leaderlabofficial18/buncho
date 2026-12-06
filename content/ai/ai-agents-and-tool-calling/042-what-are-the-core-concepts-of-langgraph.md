---
id: q9id9nrpbq
title: "What are the core concepts of LangGraph?"
difficulty: MEDIUM
companies: ["Cognizant"]
asked: 42
---

- LangGraph is a framework for building stateful, controllable, and long-running AI agent workflows using graphs.

- Unlike a basic LangChain chain, where tasks generally execute in a predefined sequence, LangGraph allows agents to make decisions, execute tools, maintain state, loop through tasks, and resume execution after interruptions.

- Its two important capabilities are graph-based workflow orchestration and persistence through checkpointing.

- **Core concepts of LangGraph**

- **State:** State is the shared data structure that stores information about the current workflow.

  It can contain:

  - User messages.
  - Tool results.
  - Task progress.
  - Agent responses.
  - Intermediate results.

```python
from typing import TypedDict

class AgentState(TypedDict):
    query: str
    messages: list
    result: str
```

- **Nodes:** Nodes are individual functions that perform specific tasks in the graph.

```python
def research_agent(state):
    return {
        "result": "Found 10 AI internships"
    }
```

- **Edges:** Edges define how execution moves from one node to another.

```python
graph.add_edge("research", "matching")
```

- **Conditional Edges:** Conditional edges allow the graph to make decisions about what to execute next.

```python
def decide_next(state):
    if state["result"]:
        return "end"
    return "research"

graph.add_conditional_edges(
    "agent",
    decide_next,
    {
        "research": "research",
        "end": "__end__"
    }
)
```

- **START and END:** 
  - `START` represents the entry point of the workflow.
  - `END` represents the completion of the workflow.

```python
from langgraph.graph import START, END

graph.add_edge(START, "research")
graph.add_edge("research", END)
```

- **Reducers:** Reducers define how updates to state are combined.

```python
from typing import Annotated
import operator

class AgentState(TypedDict):
    results: Annotated[list, operator.add]
```

- **Compile:** After defining nodes and edges, we compile the graph to create an executable workflow.

```python
app = graph.compile()

result = app.invoke({
    "query": "Find AI internships",
    "messages": [],
    "result": ""
})
```
