---
id: qjjze2d7pf
title: "How do you estimate capacity for a vector database?"
---

- Raw storage is vectors times dimensions times bytes per value: 10 million vectors of 1,536 dimensions in float32 is about 61 GB; HNSW graph overhead often takes this to roughly 90 to 185 GB (1.5 to 3 times) of RAM if the index is memory-resident.
- Add payload and metadata storage, replicas for availability, and headroom for growth, rebuilds and compaction.
- Shrink it with scalar (INT8) or binary quantization, product quantization, lower or Matryoshka-truncated dimensions, and disk-based indexes; then check recall again, since each saving costs some accuracy.
