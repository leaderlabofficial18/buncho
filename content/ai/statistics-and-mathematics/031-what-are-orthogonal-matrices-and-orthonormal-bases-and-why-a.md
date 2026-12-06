---
id: quv2mtcd9q
title: "What are orthogonal matrices and orthonormal bases, and why are they useful?"
---

- An orthogonal matrix Q has orthonormal columns, so Q transposed times Q = I and its inverse is simply its transpose.
- It preserves lengths and angles (a rotation or reflection), so it does not change norms, which is numerically very stable.
- Orthonormal bases make coordinates easy to compute (just dot products); PCA and SVD produce them, and orthogonal initialization helps keep gradients stable in deep networks.
