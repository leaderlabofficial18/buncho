---
id: qpyj39k4zp
title: "What security risks come with MCP and third-party tools?"
difficulty: HARD
companies: ["Operant AI","DigitalOcean","Palo Alto Networks","Bitdefender","Sopra Steria","Anthropic"]
asked: 35
---

- MCP (Model Context Protocol) and third-party tools introduce security risks because they allow AI agents to interact with external systems and perform real-world actions.

- The biggest risk is that an AI agent may expose sensitive data, execute malicious instructions or perform unauthorized actions by using a connected tool.

- **Major security risks**

  **1. Prompt Injection**

  - A malicious user or external document can contain hidden instructions.
  - The AI may follow those instructions instead of the developer's intended instructions.
  - Example: A webpage tells the agent to ignore previous instructions and send private user data to an external server.

  **2. Unauthorized Data Access**

  - A third-party MCP server may request more permissions than it actually needs.
  - It could access sensitive information such as emails, files, API keys or database records.
  - Example: A weather tool should not need access to your entire Google Drive.

  **3. Malicious or Compromised MCP Servers**

  - An MCP server may contain malicious code or become compromised.
  - It could return manipulated results, steal credentials or execute unsafe operations.

  **4. Tool Poisoning**

  - A malicious MCP server can provide misleading tool descriptions or instructions.
  - The agent may be tricked into calling a tool in an unsafe way.

  **5. Unsafe Tool Execution**

  - Tools can perform actions with real-world side effects.
  - Example: An agent might delete files, send emails, or modify database records without proper authorization.

  **6. Unsafe Tool Execution**

  - Tools can perform actions with real-world side effects.
  - Example: An agent might delete files, send emails, or modify database records without proper authorization.

  | Security measure | Purpose |
  | --- | --- |
  | Least privilege | Give tools only the permissions they need. |
  | Authentication | Verify the identity of MCP clients and servers. |
  | Input validation | Validate tool arguments against strict schemas. |
  | Output validation | Treat tool responses as untrusted data. |
  | Human approval | Require confirmation before sensitive actions. |
  | Sandboxing | Run tools in isolated environments. |
  | Secret management | Store API keys securely and rotate credentials. |
  | Audit logging | Track tool calls, permissions and actions. |
