---
id: qmxqzxhaz9
title: "What are the disk scheduling algorithms?"
---

- FCFS: serve requests in arrival order (fair, long head movement). SSTF: serve the request closest to the head (low seek time, but can starve distant requests).
- SCAN (elevator): the head sweeps in one direction serving requests, then reverses; C-SCAN sweeps one way and returns to the start without serving, for more uniform waiting; LOOK and C-LOOK turn around at the last request instead of the disk end.
- These matter for spinning disks with seek time; SSDs have no mechanical seek, so modern kernels use simple schedulers (such as none or mq-deadline) for them.
