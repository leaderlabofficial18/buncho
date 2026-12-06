---
id: qk6te3iefb
title: "What is a positive definite matrix, and why does it matter in ML?"
---

- A symmetric matrix is positive definite if x transposed A x > 0 for every non-zero x, equivalently all eigenvalues are positive (positive semi-definite allows zero).
- Covariance matrices are positive semi-definite; kernel (Gram) matrices must be too.
- If the Hessian of a loss is positive definite at a point, that point is a local minimum; a convex quadratic has a positive semi-definite Hessian everywhere.
- Cholesky decomposition is a fast, stable way to solve systems with positive definite matrices.
