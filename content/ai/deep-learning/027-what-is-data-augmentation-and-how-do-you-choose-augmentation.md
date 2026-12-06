---
id: qwkewck7t4
title: "What is data augmentation, and how do you choose augmentations?"
---

- It applies label-preserving random transformations to training data to increase variety and reduce overfitting.
- Images: flips, crops, rotations, color jitter, cutout or mixup. Text: synonym replacement, back-translation. Audio: noise, time and pitch shifts.
- Pick transformations that match real-world variation (do not flip digits or medical images where orientation matters), apply them to training data only, and check that validation performance improves.
