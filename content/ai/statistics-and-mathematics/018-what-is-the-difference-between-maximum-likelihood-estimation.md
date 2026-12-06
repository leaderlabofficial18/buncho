---
id: qr2aq7evja
title: "What is the difference between maximum likelihood estimation (MLE) and maximum a posteriori (MAP)?"
---

- MLE picks the parameters that make the observed data most likely: maximize P(data \| theta).
- MAP also includes a prior: maximize P(data \| theta) x P(theta), which is the posterior up to a constant.
- MAP with a Gaussian prior equals L2 regularization, and with a Laplace prior equals L1 regularization.
- With lots of data the likelihood dominates and the two estimates converge.
