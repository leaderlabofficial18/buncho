---
id: q6azb8erut
title: "What metadata should you store with each chunk?"
---

- Source document ID and URL, title, section path, page number, chunk position, language, and created and updated timestamps.
- Access-control information (tenant, team, permission groups), document type, product or version, and a content hash.
- Metadata powers filtering (by product, date or permission), citations, freshness handling, debugging and de-duplication, so decide the schema before indexing at scale.
