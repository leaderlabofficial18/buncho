---
id: quj9uj8zi6
title: "What is GROUP BY?"
difficulty: EASY
---

- GROUP BY groups rows having the same values in specified columns, often used with aggregate functions.

```python
SELECT department, COUNT(*)
FROM employees
GROUP BY department;
```
