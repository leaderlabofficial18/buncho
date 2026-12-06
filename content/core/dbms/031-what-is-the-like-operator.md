---
id: qmxxgjxqmr
title: "What is the LIKE operator?"
---

- LIKE is used for pattern matching.
- Common wildcards:
  - `%` = zero or more characters.
  - `_` = exactly one character.

```python
SELECT *
FROM employees
WHERE name LIKE 'A%';
```
