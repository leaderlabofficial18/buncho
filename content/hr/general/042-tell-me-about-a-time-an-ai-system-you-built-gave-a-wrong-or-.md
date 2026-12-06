---
id: qdtrsfizwz
title: "Tell me about a time an AI system you built gave a wrong or unsafe output. What did you do?"
---

- AI-specific stories are valued: describe the failure, how you found the cause, and how you prevented it.
- Sample answer (adapt): "In a RAG pipeline I tested, an answer sounded confident but was not supported by the documents. I traced the pipeline step by step and found the right passage was not being retrieved, so I changed the chunking and retrieval and measured again on the same question set. Faithfulness and recall improved, and I added the failing question to my test set so it can't regress silently."
- Mention the habit that matters: reproduce, locate the failing stage, fix, add a regression test.
