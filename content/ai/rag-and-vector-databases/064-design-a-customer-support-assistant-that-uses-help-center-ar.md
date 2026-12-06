---
id: q7i23k5xab
title: "Design a customer support assistant that uses help-center articles and past tickets."
---

- Sources: published help articles (authoritative) and resolved tickets (rich but noisy); keep them in separate indexes or tag them, and prefer articles for policy answers.
- Pipeline: classify intent, retrieve from both sources with hybrid search, rerank, answer with citations to articles, and use ticket examples only as supporting context after removing personal data.
- Safeguards: refuse when confidence is low and hand off to a human with the conversation and retrieved context attached; never invent policies or prices; check account-specific questions through authenticated tool calls instead of retrieval.
- Measure deflection rate, resolution and escalation rates, customer satisfaction, faithfulness, and cost per resolved ticket, and continuously add failures to the evaluation set.
