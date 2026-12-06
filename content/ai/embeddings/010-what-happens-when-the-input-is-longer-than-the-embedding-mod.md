---
id: qfgpmtwgea
title: "What happens when the input is longer than the embedding model's maximum length?"
---

- Most models truncate silently beyond their limit (often 512 to 8,192 tokens), so the tail of a long chunk is ignored by the embedding.
- Keep chunks within the limit, and note that very long inputs also dilute meaning into one vector.
- For long documents, chunk first, or use long-context embedding models, or techniques such as late chunking.
