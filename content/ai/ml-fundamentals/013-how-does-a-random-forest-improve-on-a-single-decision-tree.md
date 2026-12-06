---
id: qtfq99q9j8
title: "How does a random forest improve on a single decision tree?"
---

- It trains many trees independently, each on a bootstrap sample of rows and a random subset of features at every split, then averages predictions (or takes a majority vote).
- Averaging decorrelated trees sharply reduces variance while keeping low bias.
- Out-of-bag samples give a free validation estimate; feature importance comes as a by-product.
- Trade-offs: less interpretable than one tree and slower at prediction time with many trees.
