---
id: qd779kcyrj
title: "How do you debug poor retrieval in a RAG system?"
---

- Take a failing query and inspect each stage: was the document ingested and parsed correctly, was the right chunk created (not split or missing context), did the query embedding and rewrite make sense, and where did the relevant chunk rank in raw results?
- If it is absent from the top 100, suspect parsing, chunking, filters or the embedding model; if it ranks 30th, add hybrid search or a reranker; if it ranks well but the answer is wrong, look at prompt assembly and generation instead.
- Fix the class of problem, add the query to the evaluation set as a regression test, and change one thing at a time.
