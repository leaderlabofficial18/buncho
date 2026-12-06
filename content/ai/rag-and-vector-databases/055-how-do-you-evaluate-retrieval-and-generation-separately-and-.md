---
id: qa8t89z8y2
title: "How do you evaluate retrieval and generation separately, and why does it matter?"
---

- Retrieval: recall@k, precision@k, MRR or NDCG against labeled relevant chunks; generation: faithfulness, relevance and correctness given a fixed, known-good context.
- Separating them tells you where to invest: low recall means fix ingestion, chunking, embeddings or search; good retrieval with bad answers means fix prompts, context assembly or the model.
- Also evaluate end to end (answer correctness on real questions), since component metrics can look fine while the experience is poor.
