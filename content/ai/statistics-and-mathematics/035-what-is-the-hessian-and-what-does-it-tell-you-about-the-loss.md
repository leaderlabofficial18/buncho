---
id: qrxjvnuk4e
title: "What is the Hessian, and what does it tell you about the loss surface?"
---

- The Hessian is the matrix of second derivatives, H\[i\]\[j\] = second partial derivative of f with respect to x_i and x_j; it describes curvature.
- At a critical point (zero gradient): all positive eigenvalues mean a local minimum, all negative mean a local maximum, mixed signs mean a saddle point.
- Newton's method uses the Hessian to take better steps, but computing and inverting it costs order n squared memory and n cubed time, which is impractical for networks with millions of parameters; Adam and quasi-Newton methods approximate curvature cheaply.
- In high-dimensional deep learning losses, saddle points are far more common than bad local minima.
