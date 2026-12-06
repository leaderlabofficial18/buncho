---
id: qjmswaw7c7
title: "How do you stream a response in FastAPI?"
---

```python
from fastapi.responses import StreamingResponse

@app.get("/stream")
async def stream(q: str):
    return StreamingResponse(token_stream(), media_type="text/event-stream")
```
