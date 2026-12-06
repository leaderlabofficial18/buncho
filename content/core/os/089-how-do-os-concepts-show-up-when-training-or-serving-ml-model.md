---
id: qpvtsaqnwa
title: "How do OS concepts show up when training or serving ML models?"
---

- Processes and threads: data loader workers are separate processes (PyTorch's DataLoader with num_workers), and pinned (page-locked) host memory allows faster asynchronous copies to the GPU.
- Memory: out-of-memory errors can be on the GPU or on the host (OOM killer), and swapping or page cache pressure slows data loading; use available-memory metrics for both.
- Containers: GPU containers share the host kernel and driver, with cgroup limits on CPU and memory, so a memory limit set too low kills the training job.
- Scheduling and locality: CPU affinity and NUMA placement matter for high-throughput inference servers, and too many threads per core cause context-switch overhead.
