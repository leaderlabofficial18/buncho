---
id: q7bwmnewv5
title: "Why use cross-entropy instead of mean squared error for classification?"
---

- With a sigmoid or softmax output, MSE makes the loss non-convex in the weights and its gradient shrinks when the output saturates, so a confidently wrong prediction learns slowly.
- Cross-entropy comes from maximum likelihood for a Bernoulli or categorical model; its gradient with respect to the logits is simply the predicted probability minus the label, so it stays large when the model is wrong.
- Logistic regression with cross-entropy is convex, so training is well-behaved.
