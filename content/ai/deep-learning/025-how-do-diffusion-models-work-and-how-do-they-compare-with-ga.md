---
id: qcb2d7x65r
title: "How do diffusion models work, and how do they compare with GANs?"
---

- Forward process: gradually add Gaussian noise to a training image over many steps until it is pure noise. The model learns to reverse this by predicting the noise at each step; generation starts from random noise and denoises step by step (often guided by a text prompt).
- Compared with GANs: training is stable and covers the data distribution well (more diverse), but sampling is slower because of many denoising steps (reduced with faster samplers and distillation).
- GANs are fast at inference but harder to train and prone to mode collapse.
