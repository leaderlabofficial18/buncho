---
id: qs96fzpbkt
title: "Describe one turn of the agent loop."
difficulty: MEDIUM
companies: ["OpenAI","Anthropic","Google","Microsoft","Amazon","LangChain"]
---

- One turn of an agent loop is a single cycle where an AI agent gathers current context, reasons about what to do next, takes an action or responds and captures the outcome for the next step.
- **What Happens in One Turn**
  - **Assemble context:** The harness collects the system instructions, user request, available tools, prior messages or tool outputs.
  - **Reason (think):** The model reads that state and decides whether to call a tool, ask for help, or give a final answer.
  - **Act:** If a tool is chosen, the system runs that tool (like a search or API call).
  - **Observe and check stop rules:** The tool result is added to the history for the next turn. The loop exits if the task is done.
