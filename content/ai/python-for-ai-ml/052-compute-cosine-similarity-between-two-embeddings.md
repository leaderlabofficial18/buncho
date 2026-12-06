---
id: q7ffw46v49
title: "Compute cosine similarity between two embeddings."
---

```python
import numpy as np

def cosine(a, b):
    a, b = np.asarray(a), np.asarray(b)
    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))
```
