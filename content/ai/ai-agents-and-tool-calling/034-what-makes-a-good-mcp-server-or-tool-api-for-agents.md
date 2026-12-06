---
id: qiet75t92n
title: "What makes a good MCP server or tool API for agents?"
difficulty: MEDIUM
asked: 61
---

- A good MCP server or tool API should be simple, predictable, secure and easy for an AI agent to understand and use correctly.
- **Clear Tool Descriptions**
  - Every tool should have a meaningful name and description.
  - Explain what the tool does and when the agent should use it.
- **Well-Defined Input Schemas**
  - Use clear parameter names and data types.
  - Specify required and optional fields.
  - Validate inputs to prevent invalid requests.
- **Predictable Outputs**
  - Return structured responses like JSON.

<!-- -->

- **Single Responsibility**
  - Each tool should perform one specific task.
  - Avoid creating one tool that handles too many unrelated operations.
  - Example:
    - `search_jobs()` → Search jobs.
    - `get_job_details()` → Fetch job details.
    - `apply_for_job()` → Submit an application.
- **Error Handling**
  - Return meaningful errors when something goes wrong.
  - Distinguish between authentication errors, validation errors, rate limits and server failures.
- **Security and Permissions**
  - Follow the principle of least privilege.
  - Validate inputs.
  - Require confirmation for sensitive actions.
- **Idempotency and Safe Execution**
  - Repeated requests should not accidentally create duplicate actions.
