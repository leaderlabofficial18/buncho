---
id: qbsr5pc5n6
title: "How would you write a minimal tool-calling agent loop?"
difficulty: MEDIUM
asked: 34
---

- A minimal tool calling agent loop is a while loop that repeatedly sends a conversation history and tool definitions to an LLM, executes any requested tool calls, appends the outputs and stops once the model returns a final response.

```python
from langchain.chat_models import init_chat_model
from langchain.messages import HumanMessage, ToolMessage
from langchain.tools import tool

# 1. Define a tool (LangChain auto-generates the JSON schema from type hints & docstring)
@tool
def get_weather(city: str) -> str:
    """Get current weather for a city."""
    return f"Sunny, 28°C in {city}"

tools = [get_weather]
tools_map = {t.name: t for t in tools}

# 2. Initialize any provider model and bind the tools
llm = init_chat_model("openai:gpt-4o").bind_tools(tools)

# 3. Run the agent loop
def run_agent(user_prompt: str, max_turns: int = 5) -> str:
    messages = [HumanMessage(content=user_prompt)]

    for _ in range(max_turns):
        ai_msg = llm.invoke(messages)
        messages.append(ai_msg)  # Save model's response / tool request

        # Stop condition: no tool calls requested
        if not ai_msg.tool_calls:
            return ai_msg.content

        # Act & Observe: run each requested tool and append a ToolMessage
        for call in ai_msg.tool_calls:
            tool_fn = tools_map[call["name"]]
            output = tool_fn.invoke(call["args"])
            messages.append(
                ToolMessage(content=str(output), tool_call_id=call["id"])
            )

    return "Max turns reached without a final answer."
```
