---
id: qe426knpxk
title: "What is Self-RAG, and how does it differ from standard RAG?"
---

- Standard RAG always retrieves, always uses what it gets, and never verifies the answer.
- Self-RAG trains the model to emit special reflection tokens that decide whether retrieval is needed, whether each retrieved passage is relevant, and whether the generated text is supported and useful; the model can then retrieve on demand, filter passages and critique its output.
- Trade-off: it requires fine-tuning the generator, so it cannot be applied directly to closed API models; CRAG-style external checks give similar benefits without modifying the LLM.
