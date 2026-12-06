---
id: qihq3xba8b
title: "What security controls should a vector database deployment have?"
---

- Authentication and role-based access control, network isolation (private networking, no public endpoints), encryption in transit and at rest, and audit logging.
- Application-level authorization: store ACL or tenant metadata with each record and filter in the query, because embeddings themselves can leak information about the source text.
- Treat the corpus as an attack surface (poisoned or malicious documents), control who can write, and plan data-retention, deletion and residency requirements.
