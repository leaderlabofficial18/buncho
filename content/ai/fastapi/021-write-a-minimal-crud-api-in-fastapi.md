---
id: qib94yzy9i
title: "Write a minimal CRUD API in FastAPI."
---

- An in-memory version shows the structure interviewers expect: a model, endpoints for each operation, and correct status codes.

```python
from fastapi import FastAPI, HTTPException, status
from pydantic import BaseModel

app = FastAPI()

class Item(BaseModel):
    name: str
    price: float

items: dict[int, Item] = {}
next_id = 1

@app.post("/items", status_code=status.HTTP_201_CREATED)
def create(item: Item):
    global next_id
    items[next_id] = item
    next_id += 1
    return {"id": next_id - 1, **item.model_dump()}

@app.get("/items/{item_id}")
def read(item_id: int):
    if item_id not in items:
        raise HTTPException(status_code=404, detail="Item not found")
    return items[item_id]

@app.put("/items/{item_id}")
def update(item_id: int, item: Item):
    if item_id not in items:
        raise HTTPException(status_code=404, detail="Item not found")
    items[item_id] = item
    return item

@app.delete("/items/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete(item_id: int):
    if items.pop(item_id, None) is None:
        raise HTTPException(status_code=404, detail="Item not found")
```

- In a real service, replace the dictionary with a database session provided by a dependency.
