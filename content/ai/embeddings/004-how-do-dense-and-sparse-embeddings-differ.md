---
id: q6vkuyq227
title: "How do dense and sparse embeddings differ?"
---

- Dense embeddings are short vectors where every dimension carries some meaning; they capture semantics and paraphrases but are opaque and can blur exact terms like IDs and rare names.
- Sparse representations (BM25, TF-IDF, learned sparse models such as SPLADE) have one dimension per vocabulary term with mostly zeros; they match exact words, are interpretable, and work well for rare keywords.
- Dense helps with meaning and sparse with precision on terms, which is why hybrid search combining both usually beats either alone.
