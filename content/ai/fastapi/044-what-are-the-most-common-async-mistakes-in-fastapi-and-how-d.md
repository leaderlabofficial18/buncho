---
id: q9nuu2g8pt
title: "What are the most common async mistakes in FastAPI, and how do you fix them?"
---

- Calling blocking code inside async def (requests.get, time.sleep, a synchronous database driver, a heavy computation): it freezes the event loop, so every other request waits.
- Fixes: use async libraries (httpx.AsyncClient, asyncpg, async SQLAlchemy), declare the endpoint with plain def so it runs in the thread pool, or offload the blocking call with run_in_threadpool or asyncio.to_thread.
- Also avoid forgetting await (you get a coroutine object instead of a result) and creating a new HTTP client for every request.

```python
from fastapi.concurrency import run_in_threadpool

@app.get("/report")
async def report():
    data = await run_in_threadpool(build_report_blocking)   # keeps the loop responsive
    return data
```
