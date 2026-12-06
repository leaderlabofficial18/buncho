---
id: qpkrkvun39
title: "is vs ==?"
---

- `==` compares values; `is` compares identity (same object in memory). Use `is` only for `None`, `True`, `False`.

```python
x = [1, 2]; y = [1, 2]
x == y   # True
x is y   # False
```
