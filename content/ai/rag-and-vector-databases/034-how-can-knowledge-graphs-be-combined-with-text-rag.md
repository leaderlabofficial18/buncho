---
id: qexs39i6x5
title: "How can knowledge graphs be combined with text RAG?"
---

- Graph-enhanced retrieval: use entity linking and relationship reasoning to expand or filter the query before text retrieval.
- Structured RAG: retrieve triples or subgraphs directly and add them to the prompt as facts.
- Hybrid reasoning: give the model both text passages and graph facts, with text for detail and the graph for relationships and consistency.
- Maintaining the graph (extraction quality, entity resolution, updates) is the main cost, so adopt it only for domains where relationships drive the questions.
