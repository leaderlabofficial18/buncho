---
id: qjz9bzv2ms
title: "How do you balance relevance and diversity in retrieved chunks?"
---

- Plain top-k often returns near-duplicates of the same passage, wasting context.
- Maximal marginal relevance (MMR) selects results iteratively, balancing similarity to the query against dissimilarity to the chunks already selected, controlled by a lambda parameter.
- Other options: deduplicate parents when using small-to-big retrieval, cluster results, and cap chunks per source document.
