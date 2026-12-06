---
id: qwyuc8e4by
title: "How do you serve a RAG pipeline with FastAPI?"
---

```python
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI()

class AskRequest(BaseModel):
    question: str
    top_k: int = 5

class AskResponse(BaseModel):
    answer: str
    sources: list[str]

@app.post("/ask", response_model=AskResponse)
async def ask(req: AskRequest):
    try:
        answer, sources = await rag_answer(req.question, req.top_k)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    return AskResponse(answer=answer, sources=sources)

# run: uvicorn main:app --reload
```
