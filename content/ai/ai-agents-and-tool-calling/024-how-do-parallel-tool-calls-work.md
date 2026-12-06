---
id: qr43s85epu
title: "How do parallel tool calls work?"
difficulty: MEDIUM
companies: ["OpenAI","Anthropic","Google","Microsoft","LangChain","Cohere"]
asked: 56
---

- Parallel tool calls allow an AI agent to execute multiple independent tools at the same time instead of waiting for one tool to finish before calling the next.
- **Example:** Suppose a user asks: "Find me the latest AI jobs and summarize the company's details."
- The agent can call three tools simultaneously:
  - `search_jobs()` – Find relevant AI jobs.
  - `get_company_details()` – Fetch company information.
  - `get_weather()` – Check the location's weather, if relevant.
  - The agent waits for the results and combines them into one response.
- **Benefits:**
  - Reduces overall response time.
  - Improves efficiency.
  - Allows independent tasks to run simultaneously.
- **Important:** Parallel calls work best when tools don't depend on each other's outputs. If one tool needs the result of another, execute them sequentially.
