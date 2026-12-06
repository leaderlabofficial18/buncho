---
id: q5rw6ng7nu
title: "What are multilevel queue and multilevel feedback queue scheduling?"
---

- Multilevel queue: the ready queue is split into separate queues (system, interactive, batch), each with its own algorithm, and CPU time is divided among the queues; a process stays in its queue.
- Multilevel feedback queue (MLFQ): processes move between queues based on behavior: new jobs start at high priority with a short quantum, those that use their whole quantum drop to lower queues, and I/O-bound or interactive processes stay high; aging moves long-waiting jobs up. It approximates SJF without knowing burst times and is the basis of many real schedulers.
