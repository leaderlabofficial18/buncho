---
id: qutihbdi7i
title: "How do you benchmark a vector database for your workload?"
---

- Use your own vectors, query distribution, metadata filters and update pattern; public benchmarks such as ANN-Benchmarks help for algorithms, but vendor tables rarely match your filters or hardware.
- Measure recall@k against exact search, queries per second, p50, p95 and p99 latency under concurrent load, indexing and build time, memory and disk, behavior during writes and compaction, and cost.
- Test failure and growth scenarios (node loss, rebalancing, 10 times the data), and compare at equal recall rather than at default settings.
