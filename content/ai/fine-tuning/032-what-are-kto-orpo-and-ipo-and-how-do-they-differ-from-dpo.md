---
id: qqw3g4u3ti
title: "What are KTO, ORPO and IPO, and how do they differ from DPO?"
---

- KTO learns from unpaired good-or-bad labels (thumbs up and down) instead of pairs, which is easier to collect from products.
- ORPO folds a preference penalty into the SFT objective, so alignment and SFT happen in one stage without a reference model.
- IPO modifies the DPO objective with a regularized form to reduce overfitting to the preference data.
- The choice depends on data format (pairs versus binary labels), whether you want a single stage, and how noisy your labels are; compare them empirically on your evaluation set.
