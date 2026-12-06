---
id: q5pqjgs9q2
title: "What is the Model Context Protocol (MCP), and when would you use it instead of native function calling?"
---

- MCP is a standard protocol for exposing tools, resources and prompts from servers to any compatible client, so one integration works across many applications.
- Use it when you want reusable, shareable integrations (databases, SaaS apps, file systems) or to let users plug in their own tools; native function calling is simpler for a few tools inside one application.
- Treat MCP servers as an attack surface: authenticate, apply least privilege, and be careful with untrusted servers and tool descriptions.
