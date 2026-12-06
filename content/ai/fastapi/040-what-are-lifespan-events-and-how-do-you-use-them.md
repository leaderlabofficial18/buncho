---
id: qa32tjqiny
title: "What are lifespan events, and how do you use them?"
---

- Lifespan is startup and shutdown logic written as an async context manager: code before yield runs once when the app starts (load an ML model, open database and Redis pools, create HTTP clients) and code after yield runs on shutdown (close connections).
- It replaces the older on_event("startup") and on_event("shutdown") hooks, which are deprecated; store shared resources on app.state.

```python
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request

@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.model = load_model()        # startup: expensive work done once
    yield
    app.state.model = None                # shutdown: release resources

app = FastAPI(lifespan=lifespan)

@app.get("/predict")
def predict(request: Request, x: float):
    return {"y": request.app.state.model.predict(x)}
```
