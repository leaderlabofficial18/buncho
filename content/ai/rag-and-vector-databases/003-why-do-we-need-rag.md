---
id: qqtmemktth
title: "Why do we need RAG?"
---

A normal LLM (like GPT) has major limitations. 

1. **Knowledge Cutoff:** The model only knows what it learned during training. The model may not know recent information. RAG retrieves updated information from external sources.

<!-- -->

2. **Private Data:** The model has never seen the company's private documents. RAG connects LLMs to private knowledge bases, databases, and documentation. RAG provides relevant context that the LLM can use to generate grounded answers. However, RAG reduces hallucinations; it does not eliminate them.

<!-- -->

3. **Hallucination**: Hallucination is when an AI model generates information that sounds confident and convincing but is false or fabricated.
4. **Avoids frequent model retraining:** Without RAG, incorporating new knowledge into a model may require additional training or fine-tuning. With RAG, we can update the external knowledge base without retraining the LLM.
