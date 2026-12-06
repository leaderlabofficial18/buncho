---
id: q5z5xdc2fy
title: "What is singular value decomposition (SVD), and how does it differ from eigendecomposition?"
---

- SVD factors any matrix (any shape) as U times Sigma times V transposed, where U and V are orthogonal and Sigma holds non-negative singular values in decreasing order.
- Eigendecomposition applies only to square matrices (and diagonalizable ones); SVD always exists.
- Singular values are the square roots of the eigenvalues of A transposed times A.
- Uses: low-rank approximation (keep the top k singular values for the best rank-k approximation), PCA, recommender systems, noise reduction, and computing pseudo-inverses.
