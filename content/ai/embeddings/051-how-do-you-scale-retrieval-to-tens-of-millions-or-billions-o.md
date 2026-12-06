---
id: qtypunbhp4
title: "How do you scale retrieval to tens of millions or billions of vectors?"
---

- Capacity math first: 50 million chunks of 768-dimension float32 vectors is about 154 GB raw (about 38 GB with INT8 quantization), before index overhead.
- Techniques: scalar, binary or product quantization; Matryoshka truncation; sharding vectors across nodes with scatter-gather queries and replication for throughput and availability; tiered retrieval (fast coarse search then precise reranking with full vectors); and disk-based indexes when RAM is limited.
- Add result and embedding caches, pre-filtering to shrink the search space, and monitor recall as parameters change.
