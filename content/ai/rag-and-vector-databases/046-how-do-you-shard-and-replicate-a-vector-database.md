---
id: qkimt9hrqq
title: "How do you shard and replicate a vector database?"
---

- Sharding splits vectors across nodes (by hash, tenant or collection) so each shard searches a portion and a coordinator merges the top-k results (scatter-gather); it scales memory and write throughput but adds query fan-out latency.
- Replication keeps multiple copies for availability and read throughput; reads can be spread across replicas, with eventual consistency between them.
- Practical concerns: shard count versus fan-out cost, rebalancing when adding nodes, per-shard recall (each shard must return enough candidates), and multi-region replication for latency and disaster recovery.
