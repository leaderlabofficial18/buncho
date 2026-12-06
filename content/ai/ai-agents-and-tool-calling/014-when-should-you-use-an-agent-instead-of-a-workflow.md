---
id: q9jdu34pen
title: "When should you use an agent instead of a workflow?"
difficulty: EASY
companies: ["Dust.tt","Vellum","n8n","CrewAI","Cognition AI","Relevance AI"]
---

- Use a workflow when the task has clearly defined steps and doesn't require much dynamic decision-making.

- **Example: Resume analyzer**

  Suppose a user uploads a resume. The application needs to:

  - Extract text from the resume.
  - Identify technical skills.
  - Extract education details.
  - Compare the resume with a job description.
  - Generate a matching score.

- These steps are predictable. You don't need an autonomous agent to decide what to do at every stage.

- Use an agent when the task requires dynamic decision-making and the next action cannot always be determined in advance.
