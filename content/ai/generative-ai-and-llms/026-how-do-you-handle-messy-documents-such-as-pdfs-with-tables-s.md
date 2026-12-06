---
id: q4dbe7d7ws
title: "How do you handle messy documents such as PDFs with tables, scans and images in RAG?"
---

- Use layout-aware parsing and OCR for scans, keep tables intact (convert to Markdown or structured text rather than splitting rows), and attach captions and headings as metadata.
- For charts and figures, use a vision model to generate descriptions that are indexed alongside the text.
- Validate parsing quality with spot checks and automatic checks (empty pages, garbled text), because bad parsing silently ruins retrieval.
