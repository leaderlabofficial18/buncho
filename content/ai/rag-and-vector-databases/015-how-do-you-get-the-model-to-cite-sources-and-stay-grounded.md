---
id: q3vwd8ez55
title: "How do you get the model to cite sources and stay grounded?"
---

- Number the chunks in the prompt and require inline citations that refer to those IDs; ask for exact quotes for key claims where precision matters.
- Validate afterward: check that every cited ID exists and that cited passages support the claim (a verifier model or entailment check), and drop or flag unsupported sentences.
- Show users the sources so they can verify, and use low temperature and instructions to refuse when evidence is missing.
