---
id: qpede9e6fa
title: "How do you back up, migrate and recover a vector database?"
---

- Back up vectors and metadata (snapshots or exports), but also keep the source documents and the pipeline that produced the embeddings: if the index is lost you can rebuild it, though re-embedding millions of chunks costs time and money.
- Migrating between databases: export vectors and metadata, transform to the target format, bulk import, recreate indexes with tuned parameters, then validate by running the same query set on both systems and comparing recall and results before switching traffic.
- Record the embedding model, version and chunking configuration with the index so you know what any backup contains.
