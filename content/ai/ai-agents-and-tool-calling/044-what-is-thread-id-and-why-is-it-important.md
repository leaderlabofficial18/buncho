---
id: qe3byhkjx2
title: "What is thread_id and why is it important?"
difficulty: EASY
asked: 61
---

- A `thread_id` uniquely identifies a workflow execution thread.

- If the same user continues the conversation, the same thread ID can be used to retrieve the previous state.

- If another user starts a separate conversation, they should have a different thread ID.

- The checkpointer saves state, while the thread ID identifies which execution history belongs to that workflow.

  ```python
  config = {
      "configurable": {
          "thread_id": "user_123"
      }
  }
  ```
