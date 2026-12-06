---
id: q6zfgypp39
title: "How do you add constraints to fields with Field()?"
---

- Field() adds rules and metadata: numeric bounds (gt, ge, lt, le), string length and patterns, defaults, descriptions and examples that appear in the docs.

```python
from pydantic import BaseModel, EmailStr, Field   # EmailStr needs: pip install email-validator

class UserCreate(BaseModel):
    username: str = Field(min_length=3, max_length=20, pattern=r"^[a-z0-9_]+$")
    email: EmailStr
    age: int = Field(ge=13, le=120, description="Age in years", examples=[25])
```
