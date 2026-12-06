---
id: qirxjt5i2y
title: "Is KL divergence a distance metric?"
---

- No: it is asymmetric (KL(p \|\| q) differs from KL(q \|\| p)) and does not satisfy the triangle inequality.
- Forward KL (p to q) is mode-covering: q is pushed to cover all regions where p has mass. Reverse KL (q to p) is mode-seeking: q concentrates on a single mode.
- If a symmetric measure is needed, use Jensen-Shannon divergence (a symmetrized, bounded form) or the Wasserstein distance.
