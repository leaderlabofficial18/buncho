---
id: qs9typ3kaf
title: "Write a decorator that takes arguments."
---

- To write a decorator that takes arguments in Python, you need to add an extra outer layer function. This creates a **three-level nested function structure** (a decorator factory) where:

1. The **outermost function** accepts the custom decorator arguments.
2. The **middle function** receives the actual function to be decorated.
3. The **innermost function** handles the arguments passed to the decorated function itself.

```python
import time
from functools import wraps

def retry(times=3, delay=1.0):
    def deco(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            for attempt in range(1, times + 1):
                try:
                    return fn(*args, **kwargs)
                except Exception:
                    if attempt == times:
                        raise
                    time.sleep(delay * attempt)
        return wrapper
    return deco
```
