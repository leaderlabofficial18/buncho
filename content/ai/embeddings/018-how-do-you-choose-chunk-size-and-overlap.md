---
id: q6sb8ge3yg
title: "How do you choose chunk size and overlap?"
---

- Match the content and the questions: FAQ-style answers suit small chunks (roughly 200 to 400 tokens); manuals, contracts and technical documentation often need larger ones (roughly 500 to 1,000 tokens) or section-level chunks.
- Overlap (often 10% to 20%) prevents an idea at a boundary from being cut apart, at the cost of more storage, duplicate results and slightly higher indexing cost.
- Do not guess: run a small grid of sizes and overlaps against your labeled queries and compare recall@k, MRR and end-to-end answer quality.
- Stay within the embedding model's maximum input length.
