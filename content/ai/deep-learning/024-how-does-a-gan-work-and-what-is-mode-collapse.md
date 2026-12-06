---
id: q7yucuwfcb
title: "How does a GAN work, and what is mode collapse?"
---

- A generator creates fake samples from noise while a discriminator tries to tell real from fake; they train against each other in a minimax game until the fakes look real.
- Training is unstable: the two networks can fall out of balance, and gradients may vanish.
- Mode collapse is when the generator produces only a few kinds of outputs that fool the discriminator, ignoring the diversity of the data.
- Mitigations: Wasserstein loss with gradient penalty, minibatch discrimination, spectral normalization, and careful learning-rate balance.
