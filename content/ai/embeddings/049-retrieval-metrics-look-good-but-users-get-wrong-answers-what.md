---
id: qmkptgd4kh
title: "Retrieval metrics look good but users get wrong answers. What do you check?"
---

- Whether the relevant chunk is actually in the prompt (context budget truncation, ordering and the lost-in-the-middle effect) and whether conflicting or outdated chunks are also included.
- Generation: grounding instructions, faithfulness of the answer to the context (measure with a judge or claim-checking), and whether the evaluation set resembles real queries.
- Metric mismatch: document-level relevance may be marked correct while the specific passage needed is missing, so evaluate at chunk level and by end-to-end answer correctness.
