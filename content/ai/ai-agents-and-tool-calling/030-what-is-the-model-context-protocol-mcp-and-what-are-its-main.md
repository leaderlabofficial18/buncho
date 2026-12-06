---
id: qdd7v3559t
title: "What is the Model Context Protocol (MCP), and what are its main concepts?"
difficulty: MEDIUM
companies: ["Mastercard"]
---

- Model Context Protocol (MCP) is an open standard that allows AI applications and agents to connect with external tools, data sources and services through a common interface.
- Without MCP, developers often need to build custom integrations for every tool. MCP makes these integrations reusable and standardized.
- **MCP Architecture:** MCP follows a client-server architecture with three main components:
  - **MCP Host:** The AI application that users interact with, such as an AI assistant.
  - **MCP Client:** The component inside the host that maintains a connection with an MCP server.
  - **MCP Server:** Exposes tools, resources and prompts to the AI application.
- **How MCP Communication Works:** MCP communication generally follows this flow:
  1. Client connects to the MCP server.
  2. Client and server exchange information.
  3. They negotiate supported capabilities.
  4. Client discovers available tools, resources and prompts.
  5. The AI application uses the appropriate capability.
  6. The server returns the result.
