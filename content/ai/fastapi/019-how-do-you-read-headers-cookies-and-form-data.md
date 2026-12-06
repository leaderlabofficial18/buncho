---
id: qjgcjzif53
title: "How do you read headers, cookies and form data?"
---

- Use Header(), Cookie() and Form() parameters; FastAPI converts underscores in parameter names to hyphens for headers (user_agent maps to User-Agent).
- Form data needs the python-multipart package, and a request cannot contain both a JSON body and form fields.

```python
from typing import Annotated
from fastapi import Header, Form

@app.post("/login")
def login(username: Annotated[str, Form()], password: Annotated[str, Form()],
          user_agent: Annotated[str | None, Header()] = None):
    return {"username": username, "agent": user_agent}
```
