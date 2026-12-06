---
id: qdxvbfsnmv
title: "How do you handle very large tool outputs?"
difficulty: EASY
companies: ["Anthropic","OpenAI","LangChain","LlamaIndex","Microsoft","Google","Dust.tt","Vellum"]
asked: 34
---

- When a tool returns a very large output, I avoid passing the entire response directly to the LLM because it increases token consumption, latency, and cost. It can also exceed the model's context window.
- I handle large tool outputs using filtering, pagination, summarization, and selective retrieval.
- **Filtering:** Return only the fields relevant to the user's query instead of the complete response.
- **Pagination:** Split large results into smaller chunks instead of returning everything at once.
- **Summarization:** Summarize large tool responses before sending them to the LLM.
- **Retrieval-Based Selection:** Use semantic search or vector databases to retrieve only the most relevant chunks.
