---
id: qbc3qsmrt5
title: "What is the multiple comparisons problem, and how do you handle it?"
---

- Testing many hypotheses at alpha 0.05 makes false positives likely: with 20 independent tests, the chance of at least one false positive is about 64%.
- Bonferroni correction divides alpha by the number of tests (simple but conservative); Holm is a less conservative step-down version.
- Benjamini-Hochberg controls the false discovery rate, which is more suitable when testing many features or metrics.
- Pre-register the primary hypothesis and limit the number of comparisons.
