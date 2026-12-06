---
id: q8bnpt4rwx
title: "What is an index?"
difficulty: EASY
---

- A database index is a data structure that speeds up data retrieval in a database table by letting the database jump directly to matching rows instead of scanning every row.
- It works similarly to an index in a book.

```python
CREATE INDEX idx_employee_name
ON Employees(Name);
```
