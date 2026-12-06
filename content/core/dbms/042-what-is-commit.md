---
id: qcm94mcvmt
title: "What is COMMIT?"
difficulty: EASY
asked: 28
---

- COMMIT permanently saves the changes made by a transaction.

```python
BEGIN;

UPDATE Accounts
SET balance = balance - 1000
WHERE account_id = 1;

COMMIT;
```
