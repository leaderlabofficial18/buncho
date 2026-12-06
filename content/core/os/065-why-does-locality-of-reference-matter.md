---
id: qcxb7ae8x4
title: "Why does locality of reference matter?"
---

- Temporal locality (recently used data is used again) and spatial locality (nearby data is used soon) are why caches, TLBs and paging work.
- Writing code that follows memory layout matters: traversing a 2D array row by row (row-major order in C) is much faster than column by column because it uses each cache line fully.

```python
// Fast: sequential access, good spatial locality
for (int i = 0; i < N; i++)
    for (int j = 0; j < N; j++)
        sum += a[i][j];

// Slow: strided access, frequent cache and TLB misses
for (int j = 0; j < N; j++)
    for (int i = 0; i < N; i++)
        sum += a[i][j];
```
