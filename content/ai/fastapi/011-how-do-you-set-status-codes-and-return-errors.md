---
id: q5mwbxnnhh
title: "How do you set status codes and return errors?"
difficulty: EASY
---

- In FastAPI, we set default success status codes using the `status_code` parameter in our route decorator and return client or server errors by raising an `HTTPException`.

```python
from fastapi import HTTPException, status

@app.get("/items/{item_id}")
def read_item(item_id: int):
    item = db.get(item_id)
    if item is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Item not found")
    return item

# OR 
from fastapi import FastAPI, status
from pydantic import BaseModel
app = FastAPI()

class Item(BaseModel):
    name: str

@app.post("/items/", status_code=status.HTTP_201_CREATED)
def create_item(item: Item):
    return {"id": 1, "name": item.name}
```
