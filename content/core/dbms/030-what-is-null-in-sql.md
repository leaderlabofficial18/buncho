---
id: qpjk6cjbjf
title: "What is NULL in SQL?"
difficulty: EASY
asked: 18
---

- NULL represents missing, unknown or unavailable information.
- It is not equivalent to zero or an empty string.

```python
# To check NULL
SELECT *
FROM employees
WHERE salary IS NULL;
# Do not use salary = NULL.
```
