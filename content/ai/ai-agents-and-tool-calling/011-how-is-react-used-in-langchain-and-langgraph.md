---
id: q44dnicnb6
title: "How is ReAct used in LangChain and LangGraph?"
difficulty: MEDIUM
companies: ["CrewAI","Haystack","LlamaIndex","Vellum","Flowise"]
---

- In agentic AI development, ReAct is commonly used to build tool using agents.
- For example, you can give an LLM access to:
  - Search tools
  - Calculator
  - Database queries
  - Weather APIs
  - Python execution tools
- The LLM decides which tool to call based on the user's request, receives the result and continues until it can provide a final answer.
