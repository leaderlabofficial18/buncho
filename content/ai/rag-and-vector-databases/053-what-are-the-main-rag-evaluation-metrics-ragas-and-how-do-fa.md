---
id: qve6h3w68s
title: "What are the main RAG evaluation metrics (RAGAS), and how do faithfulness and relevance differ?"
---

- Faithfulness (groundedness): are the claims in the answer supported by the retrieved context? It detects hallucination, even when the answer sounds right.
- Answer relevancy: does the answer actually address the question asked? A faithful answer can still be off-topic or incomplete.
- Context precision: how much of the retrieved context is useful, and are the useful chunks ranked high.
- Context recall: does the retrieved context contain everything needed to answer (measured against a reference answer or labeled evidence).
- Together they separate retrieval problems (precision and recall) from generation problems (faithfulness and relevancy); tools like RAGAS compute these with LLM judges, which you should calibrate against human labels.
