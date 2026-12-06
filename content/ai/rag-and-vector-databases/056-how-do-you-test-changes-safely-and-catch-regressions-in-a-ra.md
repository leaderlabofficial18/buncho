---
id: qysf3dquta
title: "How do you test changes safely and catch regressions in a RAG system?"
---

- Maintain a versioned evaluation suite and run it automatically on every change to chunking, embeddings, index settings, rerankers, prompts or the LLM; block releases that drop key metrics beyond noise.
- Compare against the previous production configuration with confidence intervals, and keep a set of previously fixed failures as regression tests.
- After offline checks, use shadow traffic, canary rollouts or A/B tests with online signals such as thumbs up and down, re-asked questions and escalations.
