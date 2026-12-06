---
id: qjc9zg7bu4
title: "What is a View?"
difficulty: MEDIUM
pro: true
---

- A view is a virtual table based on the result of a SQL query.
- **Advantages:**
  - Simplifies complex queries.
  - Can restrict access to selected columns or rows.
  - Provides an abstraction over underlying tables.

```python
CREATE VIEW IT_Employees AS
SELECT *
FROM Employees
WHERE Dept_ID = 10;
```
