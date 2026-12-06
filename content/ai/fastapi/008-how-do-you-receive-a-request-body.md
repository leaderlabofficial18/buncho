---
id: qyrbwmfmpk
title: "How do you receive a request body?"
difficulty: MEDIUM
---

- We can read the incoming data stream from a `POST`, `PUT` or `PATCH` request and parse it using middleware or built-in framework tools based on its `Content-Type` header.
- Define a data schema using a Pydantic `BaseModel` and pass it as a type-hinted parameter in route function.
- FastAPI reads, validates and converts the JSON body into that model automatically.

```python
from fastapi import FastAPI
from pydantic import BaseModel
app = FastAPI()

class Item(BaseModel):
    name: str
    price: float

@app.post("/items/")
async def create_item(item: Item):
    return item
```
