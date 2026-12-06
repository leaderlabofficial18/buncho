---
id: q24eigqwa9
title: "What is multimodal RAG, and how do you build it?"
---

- Multimodal RAG retrieves and reasons over images, tables, charts and slides as well as text.
- Approaches: convert non-text content to text (OCR, captions or vision-model descriptions, table linearization) and index it with normal text embeddings; or embed images directly with a multimodal embedding model; or use page-image retrievers that embed whole page screenshots, and pass retrieved images to a vision-capable LLM.
- Costs and risks: heavier storage and inference, errors in extracted figures, and evaluation that must include visual questions.
