---
id: qqr7hrap96
title: "How do path, query and body parameters work together in one endpoint?"
difficulty: EASY
---

- In FastAPI, you can enforce validation across path, query and body parameters simultaneously by using `Path`, `Query` and Pydantic `Field` annotations.
- Pydantic Field() annotations let you attach validation rules, default values and API documentation metadata directly to individual attributes inside a BaseModel.

```python
from fastapi import FastAPI
from pydantic import BaseModel
app = FastAPI()

class Item(BaseModel):
    name: str
    price: float

@app.put("/items/{item_id}")
def update_item(item_id: int, item: Item, notify: bool = False):
    return {
        "item_id": item_id,       # Extracted from path (/items/42)
        "notify": notify,         # Extracted from query (?notify=true)
        **item.model_dump()       # Extracted from JSON body
    }
```
