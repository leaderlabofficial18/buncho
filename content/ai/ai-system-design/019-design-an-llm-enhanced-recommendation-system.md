---
id: quxpqcs22t
title: "Design an LLM-enhanced recommendation system"
---

- Keep the classic funnel: candidate generation (cheap, from embeddings and collaborative filtering), then a ranking model, then re-ranking with business rules.
- Where LLMs help: generating item descriptions and tags, cold-start items and users, explaining recommendations in natural language, and handling conversational requests.
- Where they do not: scoring millions of items per request is too slow and costly, so use LLMs offline or only on a short candidate list.
- Precompute embeddings and LLM-generated features in batch, and cache generated explanations.
- Evaluate with offline ranking metrics (NDCG, recall), then A/B test for engagement, diversity, and cost.
