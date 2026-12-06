---
id: qhdf28mv7m
title: "Why can't we initialize all weights to zero, and what are Xavier and He initialization?"
---

- With identical weights every neuron in a layer computes the same output and receives the same gradient, so they never become different (the symmetry is never broken).
- Xavier (Glorot) initialization scales weights by the number of inputs and outputs to keep activation variance stable; it suits tanh and sigmoid.
- He initialization uses a larger variance (scaled by inputs) to account for ReLU zeroing half the activations.
- Good initialization keeps signals and gradients from shrinking or exploding at the start of training.
