---
title: "TITLE MISSING: write the question here"
draft: true
---

**Q42. Threading vs multiprocessing vs asyncio: when to use which?**

| Tool | Best for | Why |
| --- | --- | --- |
| `asyncio` | many I/O-bound calls (LLM APIs, HTTP, DB) | single thread, cheap tasks, explicit `await` points |
| `threading` | I/O-bound code using blocking libraries | threads release the GIL while waiting on I/O |
| `multiprocessing` | CPU-bound work (parsing, embeddings on CPU) | separate processes bypass the GIL |

**Q43. What do `async` and `await` do?**

`async def` defines a coroutine. `await` pauses it until the awaited operation finishes, letting the event loop run other tasks meanwhile. Nothing runs concurrently until you schedule coroutines as tasks or with `gather`.

```python
import asyncio

async def fetch(i):
    await asyncio.sleep(1)   # simulates an API call
    return i

async def main():
    print(await fetch(1))

asyncio.run(main())
```

**Q44. How do you run many LLM calls concurrently?**

Use `asyncio.gather`. Ten 1-second calls finish in about 1 second instead of 10.

```python
async def main():
    results = await asyncio.gather(*(fetch(i) for i in range(10)))
    print(results)
```

**Q45. How do you limit concurrency to respect rate limits?**

Use an `asyncio.Semaphore`.

```python
sem = asyncio.Semaphore(5)   # max 5 in flight

async def limited(i):
    async with sem:
        return await fetch(i)

results = await asyncio.gather(*(limited(i) for i in range(100)))
```

**Q46. How do you handle errors and timeouts in async code?**

`gather(..., return_exceptions=True)` returns exceptions as results instead of failing the whole batch; `asyncio.wait_for` enforces a timeout.

```python
results = await asyncio.gather(*tasks, return_exceptions=True)
ok = [r for r in results if not isinstance(r, Exception)]

try:
    await asyncio.wait_for(fetch(1), timeout=5)
except asyncio.TimeoutError:
    print("timed out")
```

**Q47. What is a common async mistake?**

Calling blocking code (`time.sleep`, `requests.get`, a sync SDK call) inside `async def`. It blocks the whole event loop. Use `await asyncio.sleep`, `httpx.AsyncClient`, the async SDK client, or `await asyncio.to_thread(blocking_fn)`.

**Q48. How do you stream an async generator (LLM tokens)?**

```python
async def token_stream():
    for tok in ["Hel", "lo", "!"]:
        await asyncio.sleep(0.1)
        yield tok

async def main():
    async for tok in token_stream():
        print(tok, end="", flush=True)
```

**Q49. How do you run CPU-bound work in parallel?**

```python
from concurrent.futures import ProcessPoolExecutor

with ProcessPoolExecutor() as ex:
    results = list(ex.map(heavy_fn, items))
```
