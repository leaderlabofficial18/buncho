---
id: q3vt5sydyn
title: "How do outliers, skewness and the choice of mean versus median affect analysis?"
---

- The mean is pulled by outliers; the median is robust. For incomes such as 25, 28, 30, 32, 35 and 5,000 (thousands), the mean is dominated by the outlier while the median stays representative.
- Right-skewed data has mean above median; consider log transforms, winsorizing, or robust statistics.
- Detect outliers with the interquartile range rule (beyond 1.5 times the IQR), z-scores, or visualization; decide whether they are errors or real signal before removing them.
- Kurtosis describes tail heaviness: heavy tails mean more extreme values than a normal distribution.
