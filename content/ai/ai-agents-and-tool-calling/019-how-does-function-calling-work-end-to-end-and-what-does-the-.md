---
id: qrm4izsb9u
title: "How does function calling work end to end, and what does the model actually see?"
difficulty: MEDIUM
companies: ["OpenAI","Anthropic","Google","Microsoft","LangChain","Cohere","Mistral AI","Vellum","Dust.tt","Relevance AI"]
asked: 55
---

- Function calling works through a structured interaction between the **LLM, your application, and external tools**.
- The model does not directly execute Python code, call APIs, or access databases. It receives tool definitions, generates a structured tool-call request, and your application handles execution.

![](./images/image-c218f710.png)

**What happens inside the application?**

- Your application receives the tool call.
- It then:
  - Identifies the requested function.
  - Parses and validates its arguments.
  - Executes the corresponding function.
  - Captures the result or error.
  - Sends the result back to the LLM.

**How does the model receive the tool result?**

- After the application executes the function, it gets the result and sends it back to the LLM along with the previous conversation and the original tool call ID. The LLM receives this result as a new message, understands the output, and decides what to do next. It can either generate the final answer for the user or request another tool if more information is needed.

What is the difference between tool calling and function calling?

- **Function Calling:** The LLM generates a structured request to call a specific function with the required arguments. Your application executes that function and returns the result.
- **Tool Use:** A broader concept where an LLM uses external capabilities such as APIs, web search, databases, calculators or other functions to complete a task.
