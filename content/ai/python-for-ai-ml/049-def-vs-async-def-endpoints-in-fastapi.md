---
id: qkc4m9grtn
title: "def vs async def endpoints in FastAPI?"
---

Use `async def` when you `await` async I/O. Plain `def` endpoints run in a threadpool, which is safe for blocking libraries. Never put blocking calls inside `async def`.
