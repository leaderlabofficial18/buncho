---
id: qqdddmcmsp
title: "What are the privacy risks of fine-tuning on private data, and how do you reduce them?"
---

- Models can memorize and later reproduce rare strings from training data (personal data, secrets, proprietary text), especially with many epochs or small datasets.
- Reduce by removing or masking sensitive data before training, deduplicating, limiting epochs, testing for memorization with extraction probes, and restricting who can query the model.
- Where required, use differential privacy training (with some quality cost), isolate tenants' data and adapters, and keep a clear retention and deletion process.
