---
id: qydj3khvca
title: "Why can't we just use supervised fine-tuning for alignment?"
---

- SFT teaches the model to imitate demonstrations, but it only sees good examples; it never learns what to avoid or which of two plausible answers is better.
- Writing ideal answers for every situation is expensive, while ranking two answers is easier and more reliable for humans.
- Preference methods use comparisons to push the model toward better responses and away from worse ones, shaping helpfulness, honesty, safety and tone beyond what imitation captures.
