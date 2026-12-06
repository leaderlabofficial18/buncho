---
id: qhgakyx8zu
title: "How do code execution and sandbox tools work, and how do you secure them?"
difficulty: HARD
companies: ["American Express"]
asked: 51
---

- **How does code execution work?**
  - **User request:** The user asks the agent to perform a task.
  - **Code generation:** The LLM generates Python code.
  - **Execution request:** The agent sends the generated code to a code execution tool.
  - **Sandbox execution:** The code runs inside an isolated environment.
  - **Result collection:** The execution tool captures the output, errors and execution status.
  - **Response generation:** The agent receives the result and explains it to the user.
- Sandbox tools allow AI agents to write and execute code in a controlled environment to perform tasks that are difficult to handle through normal tool calls.
- For example, instead of running Python code directly on your server, you can execute it inside a Docker container with restricted permissions.
- Even if the generated code behaves unexpectedly, the sandbox limits its ability to affect the main system.
- **How do you secure code execution tools?**
  - **Isolation:** Execute code inside containers or virtual machines.
  - **Resource Limits:** Set CPU and memory limits.
  - **Input Validation:** Validate code inputs.
  - **Monitoring and Logging:** Log execution requests, duration, errors and resource usage.
