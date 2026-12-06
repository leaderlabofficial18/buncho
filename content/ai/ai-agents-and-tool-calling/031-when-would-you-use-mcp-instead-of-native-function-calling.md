---
id: qxpkw2qsnu
title: "When would you use MCP instead of native function calling."
difficulty: MEDIUM
asked: 64
---

- Both MCP and native function calling allow an AI model to interact with external tools but they solve different problems.
- **Native Function Calling:** Used when you want to connect an LLM to functions defined directly inside your application.

<!-- -->

- **MCP:** Used when you want a standardized way to connect AI applications to external tools, services and data sources.

- **Example:** Suppose you're building an AI job-search agent.

  With native function calling, you define functions such as:

  - `search_jobs()`
  - `get_company_details()`
  - `send_email()`

  Your application manages their implementation and integration.

  With MCP, you can connect to existing MCP servers that expose these capabilities. You don't need to build every integration from scratch.
