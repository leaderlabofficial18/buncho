---
id: qs2kvmgi9i
title: "How do you handle long-running or slow tools?"
difficulty: EASY
companies: ["Temporal","Anthropic","OpenAI","LangChain","CrewAI","Pipedream","Inngest","Trigger.dev"]
---

- I handle long-running tools using asynchronous execution, background workers, job IDs, status tracking, and polling or webhooks. This prevents request timeouts, improves scalability, and allows the agent to manage long-running tasks without blocking the whole workflow.
- **Asynchronous Execution:** Instead of keeping the request open until the task finishes, start the task in the background.
- **Status Tracking:** Maintain the task status in a database or job queue.
  - `pending` – Task is waiting.
  - `running` – Task is being executed.
  - `completed` – Task finished successfully.
  - `failed` – Task encountered an error.
- **Timeout and Retry Handling**
  - Set reasonable timeouts.
  - Retry temporary failures using exponential backoff.
  - Avoid retrying tasks that are already running.
  - Use idempotency keys to prevent duplicate execution.
