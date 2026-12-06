---
id: q3uuhrxcsb
title: "How do you collect and improve preference data?"
---

- Sources: human annotators ranking pairs, product feedback (thumbs up or down, edits, regenerations), and AI feedback (RLAIF), where a strong model judges responses against written principles.
- Quality controls: clear guidelines, annotator calibration and agreement checks, removing ties and noisy pairs, balancing response length so length is not the deciding signal, and varying prompts and difficulty.
- Prefer on-policy pairs (sampled from the model being trained) because they reflect its real mistakes, and verify any AI-judge labels on a human-checked sample.
