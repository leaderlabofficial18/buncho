---
id: qgcrxj99mi
title: "How do you write custom validators?"
---

- Use field_validator for one field and model_validator for rules across fields; raise ValueError (or PydanticCustomError) to reject a value, and FastAPI turns it into a 422 response.

```python
from pydantic import BaseModel, field_validator, model_validator

class Signup(BaseModel):
    password: str
    confirm: str

    @field_validator("password")
    @classmethod
    def strong_enough(cls, v: str) -> str:
        if len(v) < 8:
            raise ValueError("password must be at least 8 characters")
        return v

    @model_validator(mode="after")
    def passwords_match(self):
        if self.password != self.confirm:
            raise ValueError("passwords do not match")
        return self
```
