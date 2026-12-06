---
id: q555wxp3uw
title: "How do you evaluate whether a chunking strategy is better?"
---

- I evaluate chunking strategies by comparing their retrieval quality, answer quality and computational cost on the same evaluation dataset.
- I prepare questions with expected answers and relevant source documents.
- I experiment with different configurations while keeping other components consistent.
- These metrics tell me whether the correct information is being retrieved.

| Metric | What it measures |
| --- | --- |
| Context Precision | How much of the retrieved context is relevant |
| Context Recall | Whether the retrieved context contains the required information |
| Hit Rate | Whether at least one relevant chunk is retrieved |
| Context Relevancy | How relevant the retrieved context is to the query |

- Good retrieval does not automatically guarantee good answers.
- I also evaluate:

| Metric | What it measures |
| --- | --- |
| Faithfulness | Whether the answer is supported by retrieved context |
| Answer Relevancy | Whether the answer addresses the question |
| Answer Correctness | Whether the generated answer matches the expected answer |
