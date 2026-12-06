---
id: qpyhbkxj3b
title: "How does a convolutional neural network work? Explain padding, stride and pooling."
---

- A convolution slides small learned filters over the input, computing dot products to detect local patterns; early layers find edges and textures, deeper layers find parts and objects.
- Weight sharing (the same filter everywhere) and local connectivity give far fewer parameters than fully connected layers and translation-tolerant features.
- Stride is the filter's step size (larger stride shrinks the output); padding adds border values to preserve size and keep edge information.
- Pooling (max or average) downsamples feature maps, reducing computation and adding small-shift invariance. Output size = (input - kernel + 2 x padding) / stride + 1.
- Dilated convolutions widen the receptive field without extra parameters.
