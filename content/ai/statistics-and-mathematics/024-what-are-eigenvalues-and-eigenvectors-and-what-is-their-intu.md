---
id: q669usxtzw
title: "What are eigenvalues and eigenvectors, and what is their intuition?"
---

- An eigenvector v of a matrix A satisfies A v = lambda v: applying A only stretches or flips it by the factor lambda (the eigenvalue), without changing its direction.
- Find eigenvalues by solving det(A - lambda I) = 0, then solve (A - lambda I) v = 0 for each eigenvector.
- Example: for the triangular matrix \[\[3, 1\], \[0, 2\]\], the eigenvalues are the diagonal entries, 3 and 2.
- Intuition: eigenvectors are the principal directions of a transformation, and eigenvalues are the scaling along each direction. Eigenvalues of a Hessian describe curvature of a loss surface; those of a covariance matrix describe variance along principal directions.
