---
id: qtdj4jvqef
title: "How do you decide chunk size in RAG?"
difficulty: EASY
---

I decide chunk size based on the type of documents and retrieval requirements.

- **Small chunks:** Useful for retrieving specific facts or short answers. They improve retrieval precision but may lose context.
- **Large chunks:** Useful for detailed explanations and documents where surrounding context is important. However, they may introduce irrelevant information and increase token usage.
- **Overlap:** I use overlap to preserve context between consecutive chunks and avoid losing information at chunk boundaries.

I don't choose chunk size randomly. I experiment with different sizes and evaluate retrieval performance using metrics like context precision, context recall and context relevancy.
