---
id: q9d7x9vcqv
title: "What is load average, and how do you debug a slow server?"
---

- Load average (shown by uptime and top) is the average number of tasks that are running, runnable, or in uninterruptible sleep (usually waiting on disk) over 1, 5 and 15 minutes; compare it with the number of CPU cores (a load of 8 on 4 cores means tasks are queuing).
- Method: check CPU (top: user, system and iowait percentages), memory (free -h, swap in and out in vmstat), disk (iostat, df), network (ss, sar) and the busiest processes; use strace or perf to see what a hot process is doing, and check logs and dmesg for errors.
- High load with low CPU use usually means processes are blocked on I/O; high system time suggests heavy system calls or context switching.
