---
id: qx3ieq6xkz
title: "Design a RAG system for customer support over product documentation"
pro: true
---

- Clarify first: document types (PDF, HTML, tickets), update frequency, languages, expected QPS, latency target (for example under 3 s), and whether answers must cite sources.
- Ingestion: parse and clean documents, split into structure-aware chunks (about 300-800 tokens, small overlap), attach metadata (product, version, language, access level, updated_at), embed, and store in a vector DB plus a keyword index.
- Query path: rewrite the question using chat history, run hybrid search (BM25 + vectors), rerank the top 20-50 with a cross-encoder, and pass the best 4-8 chunks to the LLM.
- Generation: the system prompt says answer only from the context, cite chunk IDs, and say "I don't know" when the context is insufficient; use low temperature.
- Safety and fallback: filter by user permissions before retrieval, and hand off to a human agent when confidence is low or the user is unhappy.
- Evaluate and monitor: recall@k and MRR for retrieval, faithfulness and relevance for answers on a labeled set, plus thumbs up/down, deflection rate and cost per resolved ticket.
- Trade-offs to mention: chunk size vs context, reranker latency vs precision, freshness (incremental re-indexing) vs cost.
