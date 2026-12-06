---
id: qafhekupjq
title: "What is a deadlock?"
difficulty: EASY
---

- A deadlock occurs when two or more threads wait indefinitely for resources held by one another.

- **How a Deadlock Happens**

  Deadlocks typically occur when multiple threads try to get the same set of locks in different orders.

  1. Thread 1 acquires Lock A, then tries to acquire Lock B.
  2. At the same time, Thread 2 acquires Lock B, then tries to acquire Lock A.
  3. Neither can move forward, freezing both threads permanently.
