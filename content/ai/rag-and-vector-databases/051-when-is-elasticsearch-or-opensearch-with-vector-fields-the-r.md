---
id: qb7bhzsub5
title: "When is Elasticsearch or OpenSearch with vector fields the right choice?"
---

- When you already run a search stack and need strong keyword search, filtering, aggregations and operational tooling together with vector search, so hybrid retrieval stays in one system.
- Trade-offs: vector performance and index options may lag specialized vector databases at very large scale, and tuning shards, memory and refresh behavior takes expertise.
- Evaluate recall, latency and cost on your data before standardizing on it.
