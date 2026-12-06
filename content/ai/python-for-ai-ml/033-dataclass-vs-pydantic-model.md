---
id: qrrgcsvrr9
title: "Dataclass vs Pydantic model?"
---

- A **`dataclass`** is a decorator from the built-in `dataclasses` module that automatically generates boilerplate methods like **`init`**, **`repr`** and **`eq`** for classes that primarily store data. It accepts wrong types silently until later code breaks.
- Pydantic model is a third-party library class that parses and validates data types at runtime. It raises a detailed `ValidationError` immediately.
- Choose a `dataclass` when you are passing data between functions inside your own codebase, want zero external dependencies or need maximum speed for internal data structures.
- Choose a Pydantic `BaseModel` when you are ingesting JSON payloads from web APIs (such as FastAPI), reading environment variables or parsing user-submitted forms where data types cannot be guaranteed.

```python
# A dataclass trusts whatever data you pass into it, even if it contradicts the type hints.
from dataclasses import dataclass
@dataclass
class UserDC:
    id: int
    name: str

# Succeeds without error, even though 'id' is not an int
user = UserDC(id="not-a-number", name="Alice")
print(user.id)  # Output: 'not-a-number'

# Pydantic converts compatible types (like "123" to 123) and rejects invalid data immediately.
from pydantic import BaseModel, ValidationError
class UserPydantic(BaseModel):
    id: int
    name: str

valid_user = UserPydantic(id="123", name="Alice")
print(valid_user.id)  # Output: 123 (int)

# Rejects invalid data with a clear error
try:
    UserPydantic(id="not-a-number", name="Alice")
except ValidationError as e:
    print(e)
```
