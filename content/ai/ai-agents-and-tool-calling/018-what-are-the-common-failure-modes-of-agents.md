---
id: qrkajfkbf2
title: "What are the common failure modes of agents?"
difficulty: MEDIUM
companies: ["Multi-On","LangChain","Anthropic","Replit","CrewAI","Cognition AI","Xebia"]
---

- **Infinite loops and retry storms.** 
  - An agent gets stuck repeating the exact same failing tool call or reasoning step because it lacks a clear exit condition or cycle detector.
  - **Solution:**
    - Set a maximum iteration limit.
    - Track previously executed actions.
    - Add stopping conditions.

<!-- -->

- **Hallucination:** 
  - The agent generates incorrect or fabricated information but presents it as fact.
  - **Solution:**
    - Validate outputs against actual sources.
    - Use structured output and fact-checking.

<!-- -->

- **Tool-Calling Failure:** 
  - The agent selects the wrong tool or passes incorrect arguments.
  - **Solution:**
    - Define clear tool descriptions.
    - Use strict input schemas.
    - Validate tool arguments before execution.
- **Incorrect Memory Management:** 
  - The agent stores irrelevant information, forgets important details, or retrieves outdated information.
  - **Solution:**
    - Use structured memory.
    - Update or remove outdated information.
    - Retrieve memory based on relevance.
