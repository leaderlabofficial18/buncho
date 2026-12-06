---
id: qspgffg2hf
title: "What is the purpose of overlap between chunks?"
---

- It preserves context across boundaries: a sentence or concept near the end of one chunk also appears at the start of the next, so a query about it can still match.
- Too much overlap inflates the index and returns near-duplicate chunks; too little risks losing boundary information.
- Structure-aware splitting reduces the need for overlap because boundaries fall on natural breaks.
