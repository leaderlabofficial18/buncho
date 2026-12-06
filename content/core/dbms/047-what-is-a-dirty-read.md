---
id: q5w52s2brh
title: "What is a dirty read?"
difficulty: MEDIUM
---

- A dirty read happens when a transaction reads data that has been modified by another running transaction, but those changes have not been committed yet.
- If the second transaction fails and rolls back, the first transaction is left holding invalid, "dirty" data that technically never existed in the database.
