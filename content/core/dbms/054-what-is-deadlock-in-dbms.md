---
id: q8qbkhgith
title: "What is deadlock in DBMS?"
difficulty: MEDIUM
asked: 67
---

- A deadlock occurs when two or more transactions wait indefinitely for resources locked by one another.
- Example:
  - Transaction T1 locks resource A and waits for B.
  - Transaction T2 locks resource B and waits for A.
  - Neither can proceed.
