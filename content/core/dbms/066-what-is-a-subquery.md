---
id: qnnxwmziqs
title: "What is a subquery?"
difficulty: EASY
---

- A query nested inside another SQL query.

```python
SELECT *
FROM Employees
WHERE Salary > (
    SELECT AVG(Salary)
    FROM Employees
);
```
