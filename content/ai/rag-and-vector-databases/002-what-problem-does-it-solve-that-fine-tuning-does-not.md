---
id: qzaua3c8qv
title: "What problem does it solve that fine-tuning does not?"
difficulty: EASY
---

- RAG solves the problem of giving an LLM access to external, frequently changing or private knowledge without retraining the model.
- Fine-tuning mainly changes the model's behavior, response style or ability to perform specific tasks. It does not provide a reliable mechanism for accessing up-to-date external information.
- **Using fine-tuning:**
  - You would need to train the model on examples containing company knowledge.
  - Updating information would potentially require another training process.

<!-- -->

- **Using RAG:**
  - Store company documents in a vector database.
  - Generate an answer based on the latest available information.
  - Retrieve relevant documents.
  - Pass the retrieved context to the LLM.
