---
id: q88f46w34i
title: "What types of memory does an agent need, and how do you implement them?"
difficulty: MEDIUM
pro: true
companies: ["Snap"]
---

- Agent memory allows an AI agent to store and retrieve information from previous interactions, maintain context and learn about user preferences.
- Without memory, an agent may forget previous instructions or lose track of a multi-step task.
- **Short-Term Memory (Working Memory)**
  - Stores information needed for the current conversation or task.
  - Maintains recent messages, tool outputs and intermediate reasoning state.
  - Usually stored in the context window or temporary state.
- **Long-Term Memory**
  - Stores information across multiple conversations.
  - Helps the agent remember user preferences, important facts and previous decisions.
  - Information can be retrieved whenever needed.
- **Episodic Memory**
  - Stores records of past experiences and interactions.
  - Helps the agent understand what happened during previous tasks.
- **Semantic Memory**
  - Stores general knowledge, facts and learned information.
  - Focuses on what the agent knows rather than what happened in a particular interaction.
- A typical flow looks like this:
  1. User sends a request.
  2. Agent checks its current conversation context.
  3. It retrieves relevant information from long-term memory.
  4. The LLM uses both current context and retrieved memories to decide what to do.
  5. New useful information is stored for future interactions.
- **Important challenges in agent memory**
  - **Memory overload:** Storing everything increases context size and retrieval cost.
  - **Incorrect memories:** The agent may store incorrect information and use it later.
  - **Outdated information:** Old preferences or facts may no longer be valid.
  - **Privacy:** Sensitive user information must be protected.
  - **Retrieval accuracy:** The agent should retrieve relevant memories rather than unrelated information.
- To implement these, I would use LangGraph state for working memory, PostgreSQL for structured long-term and episodic memory, and a vector database like Qdrant for semantic retrieval. When a new request arrives, the agent retrieves relevant memories and passes them to the LLM as context. I would also implement summarization, relevance filtering, and memory updates to avoid storing outdated information.
