---
id: q8qnpe7egh
title: "What is ROLLBACK?"
difficulty: EASY
asked: 17
---

- ROLLBACK reverses uncommitted changes in the current transaction.

```python
BEGIN;

UPDATE Accounts
SET balance = balance - 1000
WHERE account_id = 1;

ROLLBACK;
```
