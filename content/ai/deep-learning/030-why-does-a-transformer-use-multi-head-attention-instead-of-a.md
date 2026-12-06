---
id: qnfdq7n83b
title: "Why does a transformer use multi-head attention instead of a single head?"
---

- Several heads run attention in parallel on different learned projections of the same input, so each can specialize (for example syntax, coreference, nearby versus distant tokens).
- Their outputs are concatenated and projected back to the model dimension.
- The total cost stays about the same because each head works in a smaller subspace (model dimension divided by number of heads).
