---
id: qbqntwsi44
title: "When do you use JSON mode, structured outputs or function calling?"
difficulty: EASY
companies: ["OpenAI","Anthropic","Google","Microsoft","Cohere","Mistral AI","Vellum","LangChain"]
---

- **JSON Mode:** JSON mode forces the model to return a valid JSON object instead of plain text.

<!-- -->

- **When to use:**
  - When you need machine-readable responses.
  - When passing model output to another application.

```python
{
  "name": "Ritesh",
  "role": "AI Engineer",
  "experience": "Fresher"
}
```

- **Structured Outputs:** Structured Outputs enforce a JSON schema, including required fields, data types and allowed values.

<!-- -->

- **When to use:** When output must follow a strict format.

```python
{
  "type": "object",
  "properties": {
    "name": {"type": "string"},
    "experience": {"type": "integer"},
    "is_eligible": {"type": "boolean"}
  },
  "required": ["name", "experience", "is_eligible"],
  "additionalProperties": false
}
```

### **Function Calling (Tool Calling):** Function calling allows an LLM to request that an external function, API, or tool be executed.

**When to use:**

- When an agent needs real-time information.
- When interacting with external APIs or databases.

<!-- -->

- When building autonomous AI agents.

```python
{
  "name": "search_jobs",
  "arguments": {
    "role": "AI Intern",
    "location": "Bangalore"
  }
}
```
