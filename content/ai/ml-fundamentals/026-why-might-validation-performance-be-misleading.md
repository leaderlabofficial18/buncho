---
id: qpf9qr8rpx
title: "Why might validation performance be misleading?"
---

- Data leakage between train and validation, or duplicates across splits.
- Validation set not representative of production (distribution shift, different time period or users).
- Repeated tuning on the same validation set overfits to it; keep an untouched final test set.
- A metric that does not match the real objective, or a validation set too small for a stable estimate.
- Fix with proper splits (time- or group-based), a holdout test set, confidence intervals, and online monitoring after launch.
