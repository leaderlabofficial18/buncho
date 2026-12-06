---
id: qujfhhnvmt
title: "What is the difference between SGD with momentum, RMSprop and Adam?"
---

- SGD with momentum accumulates a velocity of past gradients, smoothing noisy updates and speeding up along consistent directions.
- RMSprop divides the step by a running average of squared gradients, adapting the step size per parameter.
- Adam combines both ideas.
- Adaptive methods converge fast with little tuning; SGD with momentum needs more learning-rate tuning but is still common for CNNs.
