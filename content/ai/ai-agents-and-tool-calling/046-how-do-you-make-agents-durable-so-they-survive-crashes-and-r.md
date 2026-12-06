---
id: qiz9mj9cz2
title: "How do you make agents durable so they survive crashes and restarts?"
difficulty: MEDIUM
asked: 55
---

- To make an agent **durable**, we need to ensure it can recover from crashes, server restarts, API failures, or interrupted execution without losing its progress.
- The key idea is: Persist the agent's state so it can resume from where it stopped instead of starting everything again.
- **Persist agent state:** Store important information such as:
  - Current task and execution step.
  - Conversation history.
  - Tool results.
  - Agent decisions and intermediate outputs.
- **Use checkpointing:** Save snapshots of the agent's state at important execution points. In LangGraph, we can use a checkpointer such as:
  - `InMemorySaver` – development and testing.
  - `PostgresSaver` – persistent production storage.

```python
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.graph import StateGraph

checkpointer = InMemorySaver()

builder = StateGraph(State)

# Add nodes and edges here

app = builder.compile(checkpointer=checkpointer)

config = {
    "configurable": {
        "thread_id": "job_search_101"
    }
}

result = app.invoke(
    {"task": "Find AI internships"},
    config=config
)
```

- **Make tools idempotent:** An agent might crash after executing a tool but before saving its result. When it retries, the same tool could execute twice.

  To prevent this:

  - Use idempotency keys.
  - Track whether an operation has already been performed.
  - Avoid duplicate payments, emails, or database updates.

- **Handle failures and retries**

  Use:

  - Timeouts for slow tools.
  - Exponential backoff for temporary API failures.
  - Retry limits.
  - Fallback mechanisms.
  - Error logging and monitoring.

- **Use durable storage and execution**

  - PostgreSQL for agent state and checkpoints.
  - Redis for temporary caching or coordination.
