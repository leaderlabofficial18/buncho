---
id: qppt8ucfrj
title: "What roles do Starlette, Pydantic and ASGI play in FastAPI?"
difficulty: EASY
---

- Starlette provides the web toolkit: routing, requests, responses, middleware, WebSockets and the test client.
- Pydantic defines data models and validates as well as parses data based on type hints. FastAPI turns those models into JSON Schema for the docs.
- ASGI (Asynchronous Server Gateway Interface) is the standard interface between async Python web servers (such as Uvicorn) and applications. It supports async code, WebSockets and long lived connections.
