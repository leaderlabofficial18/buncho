---
id: q426jtausv
title: "How do page faults affect effective access time?"
---

- EAT = (1 - p) x memory access time + p x page fault service time, where p is the page fault rate.
- Example: memory access 200 ns, fault service time 8 ms (8,000,000 ns), p = 1 in 1,000: EAT = 0.999 x 200 + 0.001 x 8,000,000, about 8,200 ns, a slowdown of about 41 times. To keep slowdown under 10%, p must be below about 1 in 400,000.
- This is why keeping the fault rate extremely low matters.
