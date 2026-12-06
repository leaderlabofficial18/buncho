---
id: qv5k33fvhu
title: "How do you manage context in long-running agents?"
difficulty: HARD
companies: ["TeamViewer"]
asked: 48
---

- Context management in long-running agents means maintaining the important information from previous steps while preventing the LLM's context window from becoming too large.
- **Conversation Summarization**
  - Summarize older conversation history into shorter notes.
  - Preserve important decisions, user instructions and task progress.

<!-- -->

- **Sliding Window**
  - Keep only the most recent N messages in the context.
  - Remove older messages when the context limit is reached.
  - Useful for maintaining recent conversation flow.
- **External Memory**
  - Store important information outside the LLM context window.
  - Use databases or vector stores to retrieve relevant information when required.
- **Context Filtering**
  - Send only information relevant to the current task.
  - Avoid passing unnecessary tool outputs and duplicate information.
  - Limit large tool responses using pagination or top-k retrieval.
- **How does context management work?**
  1. Receive the user's request.
  2. Load the current agent state.
  3. Retrieve relevant information from memory.
  4. Build a context containing recent messages, task state and relevant memories.
  5. Send that context to the LLM.
  6. Execute the next action using tools.
  7. Update the state with new results.
  8. Summarize older context when necessary.
  9. Repeat until the task is completed.
- **How would you implement this using LangGraph?**
  - LangGraph provides state management that helps maintain information across multiple agent steps.

```python
from typing import TypedDict, List

class AgentState(TypedDict):
    task: str
    messages: List[str]
    summary: str
    completed_steps: List[str]
    pending_steps: List[str]
```

| Challenge | Solution |
| --- | --- |
| Context window overflow | Summarization and sliding window |
| High token usage | Context filtering |
| Lost task progress | Persistent state |
| Large tool responses | Pagination |
| Irrelevant memories | Semantic retrieval and metadata filters |
| Agent restarts | Checkpointing |
| Outdated information | Memory updates and timestamps |
