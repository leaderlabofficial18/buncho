---
id: q3tf85g4u5
title: "What is a thread?"
difficulty: EASY
---

- A thread is a lightweight unit of execution within a process, allowing an application to perform multiple tasks concurrently while sharing the same memory space.
- Every Java application starts with at least one thread - the `main` thread which executes the `main()` method.
- Key Characteristics
  - Lightweight & Shared Memory.
  - Independent Execution.
  - Lifecycle States<strong>:</strong> A thread moves through distinct stages managed by the JVM: `NEW`, `RUNNABLE`, `BLOCKED`, `WAITING`, `TIMED_WAITING` and `TERMINATED.`
