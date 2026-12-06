---
id: q5b9cpphuz
title: "How do you reduce embedding and retrieval cost?"
---

- Batch embedding calls, cache embeddings by content hash so unchanged text is never re-embedded, and skip boilerplate and duplicates before embedding.
- Use smaller or truncated embeddings and quantization to lower storage and memory, and cheaper first-stage retrieval with reranking only the top candidates.
- Retrieve fewer, better chunks to cut LLM tokens, cache frequent queries, and compare the cost of an open-source embedding model you host with a paid API at your volume.
