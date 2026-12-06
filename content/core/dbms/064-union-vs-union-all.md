---
id: qv45wvud8z
title: "UNION vs UNION ALL?"
difficulty: EASY
---

```python
SELECT Name FROM Employees
UNION
SELECT Name FROM Managers;
```

- Both UNION and UNION ALL combine the result of two or more `SELECT` queries into a single list, but UNION removes duplicate rows, whereas UNION ALL keeps all rows including duplicates.
- Because `UNION` must sort or hash the data to find and remove duplicates, `UNION ALL` is significantly faster and uses less memory.
