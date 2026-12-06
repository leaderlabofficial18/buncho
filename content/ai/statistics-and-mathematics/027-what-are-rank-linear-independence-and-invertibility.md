---
id: q8g4ezqcsh
title: "What are rank, linear independence and invertibility?"
---

- Vectors are linearly independent if none can be written as a combination of the others; the rank of a matrix is the number of independent columns (or rows).
- A square matrix is invertible only if it has full rank, its determinant is non-zero, and none of its eigenvalues is zero; otherwise it is singular.
- Multicollinear features make X transposed times X nearly singular, causing unstable regression coefficients; fix by removing features or using regularization.
- Low-rank structure is exploited in compression and in LoRA, which adds a low-rank update to a weight matrix.
