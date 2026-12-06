---
id: qz8uj49dyb
title: "How do you govern training data for fine-tuning (licensing, PII, toxicity, consent)?"
---

- Track provenance and licensing for every source, and exclude data you have no right to use for training.
- Detect and remove or mask personal and confidential data, secrets and credentials, since models can memorize and regurgitate rare strings.
- Filter toxic or biased content as appropriate, respect consent and retention policies, and keep audit logs of which dataset version produced which model.
