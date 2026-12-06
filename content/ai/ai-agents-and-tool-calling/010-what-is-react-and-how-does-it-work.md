---
id: q8ippphm8c
title: "What is ReAct, and how does it work?"
difficulty: MEDIUM
companies: ["Cognition AI","CrewAI","LlamaIndex","AutoGPT","Relevance AI","Fixie.ai"]
---

- ReAct stands for Reasoning + Acting.

- It is a prompting framework used in LLM-based AI agents that allows an AI model to think about a problem, take an action using a tool, observe the result and decide what to do next.

- Instead of simply generating an answer in one go, the AI agent follows a step-by-step process to solve a task.

- **How does ReAct work?**

  Let's understand with an example.

  **User:** Find the latest AI/ML internship opportunities in Noida.

  1. **Thought (Reasoning):** The agent understands that it needs to find current AI/ML internships in Noida.
  2. **Action:** The agent uses a search tool to find AI/ML internship listings.
  3. **Observation:** The search tool returns available job listings, company names, requirements and links.
  4. **Thought (Reasoning):** The agent checks which listings match the user's requirements.
  5. **Action:** It may use another tool to visit company career pages and verify the listings.
  6. **Final Answer:** The agent presents the relevant verified internship opportunities.

![](./images/image-77d3810a.png)

| Chain-of-Thought | ReAct |
| --- | --- |
| Chain-of-Thought (CoT) is a prompting technique that encourages a large language model to break down complex problems into intermediate, step-by-step reasoning steps before giving a final answer. | It is a prompting framework used in LLM-based AI agents that allows an AI model to think about a problem, take an action using a tool, observe the result and decide what to do next. |
| Focuses on reasoning | Combines reasoning and actions |
| Mainly uses internal knowledge | Can use external tools |
| Doesn't inherently interact with tools | Can call APIs, search engines, databases |
| Produces an answer through reasoning | Uses observations to update its next action |
