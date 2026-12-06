---
id: q5skjfewbc
title: "Explain priority scheduling, starvation and aging."
---

- Each process has a priority and the highest-priority ready process runs (preemptive or not); priorities can be set internally (by resource needs) or externally (by importance).
- Starvation: low-priority processes may wait indefinitely if higher-priority ones keep arriving. Aging gradually raises the priority of waiting processes so they eventually run.
