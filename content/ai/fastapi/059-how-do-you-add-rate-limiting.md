---
id: qmksrgjt7j
title: "How do you add rate limiting?"
---

- Limit per client (IP, API key or user) to protect against abuse and overload: use a library such as slowapi backed by Redis for multi-instance consistency, or enforce limits at the API gateway or reverse proxy; return 429 with a Retry-After header.

```python
from fastapi import Request
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

@app.get("/search")
@limiter.limit("10/minute")
async def search(request: Request, q: str):
    return {"q": q}
```
