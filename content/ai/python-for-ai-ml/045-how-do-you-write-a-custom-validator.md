---
id: qbvhjd742d
title: "How do you write a custom validator?"
---

```python
from pydantic import BaseModel, field_validator

class Query(BaseModel):
    text: str

    @field_validator("text")
    @classmethod
    def not_empty(cls, v):
        if not v.strip():
            raise ValueError("empty query")
        return v.strip()
```
