---
id: qf5iebwp6c
title: "How does dropout work, and why does it help?"
---

- During training, each neuron is randomly zeroed with probability p, so the network cannot rely on specific neurons; it acts like training an ensemble of thinned networks.
- It reduces overfitting; at inference dropout is turned off and activations are scaled appropriately (inverted dropout handles this during training).
- Other regularizers: weight decay, early stopping, data augmentation.
