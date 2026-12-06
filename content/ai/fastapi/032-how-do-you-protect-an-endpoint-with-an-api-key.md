---
id: q3w8zb63u5
title: "How do you protect an endpoint with an API key?"
---

- Use APIKeyHeader as a dependency and compare with a constant-time function; this suits service-to-service calls and simple internal tools.

```python
import os, secrets
from fastapi import Depends, HTTPException, Security
from fastapi.security import APIKeyHeader

api_key_header = APIKeyHeader(name="X-API-Key")

def verify_api_key(key: str = Security(api_key_header)):
    if not secrets.compare_digest(key, os.environ["API_KEY"]):
        raise HTTPException(status_code=403, detail="Invalid API key")

@app.get("/private", dependencies=[Depends(verify_api_key)])
def private():
    return {"ok": True}
```
