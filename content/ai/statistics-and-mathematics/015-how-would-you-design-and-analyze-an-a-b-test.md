---
id: qxttchfznj
title: "How would you design and analyze an A/B test?"
---

- Define one primary metric (such as conversion rate), guardrail metrics, and a clear hypothesis; randomize users into control and treatment.
- Pick the minimum detectable effect, significance level and power, then compute the required sample size and run duration before starting.
- Run for full business cycles (for example whole weeks), do not stop early when the p-value dips below 0.05 (peeking inflates false positives), and check for sample ratio mismatch.
- Analyze with a two-proportion z-test or t-test, report the effect size with a confidence interval, and consider practical significance, not just statistical significance.
- Watch for novelty effects, interference between users, and multiple variants.
