---
id: qcjeubainc
title: "How do you model nested objects, lists and optional fields?"
---

- Models can contain other models and typed collections; use `| None` with a default of None for optional fields and default_factory for mutable defaults.

```python
from pydantic import BaseModel, Field

class Address(BaseModel):
    city: str
    pincode: str

class Customer(BaseModel):
    name: str
    addresses: list[Address] = Field(default_factory=list)
    nickname: str | None = None
```
