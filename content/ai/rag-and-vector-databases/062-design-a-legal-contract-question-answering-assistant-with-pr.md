---
id: q26xdrkt49
title: "Design a legal contract question-answering assistant with precise citations."
---

- Parse contracts with layout awareness; chunk by clause and section, keep headings and clause numbers as metadata, and preserve defined terms and cross-references (parent-child retrieval returns the surrounding section).
- Retrieve with hybrid search because exact terms and clause numbers matter, rerank, and require answers to quote or cite specific clauses with page references.
- Add verification: check that each claim is supported by a cited clause, flag conflicts across documents, and show an uncertainty message or human-review path for low confidence.
- Evaluate with lawyer-labeled questions, track faithfulness strictly, and keep documents and answers confidential with strong access control and auditing.
