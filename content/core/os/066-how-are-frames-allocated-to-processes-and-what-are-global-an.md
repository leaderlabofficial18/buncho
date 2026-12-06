---
id: qd6rxeg3ep
title: "How are frames allocated to processes, and what are global and local replacement?"
---

- Allocation policies: equal (the same number of frames per process) or proportional (according to process size or priority), always with a minimum number of frames needed to run an instruction.
- Global replacement lets a process evict a frame belonging to any process (better utilization, but one process can hurt another's fault rate); local replacement picks a victim only among the process's own frames (more predictable, but may waste memory).
