---
id: qs8u62ztg5
title: "What is the difference between WHERE and HAVING?"
difficulty: EASY
---

- WHERE filters individual rows before grouping.
- HAVING filters groups after GROUP BY.

```python
SELECT department, COUNT(*)
FROM employees
WHERE salary > 30000
GROUP BY department
HAVING COUNT(*) > 5;
```
