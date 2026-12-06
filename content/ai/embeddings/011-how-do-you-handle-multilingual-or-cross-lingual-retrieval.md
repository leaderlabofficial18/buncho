---
id: qdtyb5jkak
title: "How do you handle multilingual or cross-lingual retrieval?"
---

- Use a multilingual embedding model that maps different languages into one shared space, so a query in one language can retrieve documents in another.
- Evaluate per language with native-speaker labeled sets, because quality varies widely, especially for low-resource languages.
- Watch tokenization (some languages use many more tokens per word), and consider language detection with metadata filters or translation as a fallback.
