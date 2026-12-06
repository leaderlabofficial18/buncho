---
id: qas3q54a8x
title: "When does pgvector beat a dedicated vector database, and when does it not?"
---

- It wins when your data already lives in PostgreSQL: transactions across relational and vector data, one backup and security story, joins and rich SQL filters, and no new infrastructure; often enough for up to a few million vectors.
- It struggles when the index no longer fits in memory on one machine, when you need very high query throughput, advanced filtered or hybrid search at scale, or independent scaling of vector workloads from your transactional database.
- A practical approach: start with pgvector, measure, and migrate to a dedicated store if recall, latency or cost stop working.
