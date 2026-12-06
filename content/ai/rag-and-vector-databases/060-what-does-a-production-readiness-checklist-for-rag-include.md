---
id: qign2crit7
title: "What does a production-readiness checklist for RAG include?"
---

- Quality: a labeled evaluation set, retrieval and generation metrics, abstention behavior for unanswerable questions, and human review of samples.
- Reliability: timeouts, retries and fallbacks for each dependency, graceful degradation, rate limits and load tests.
- Operations: index freshness monitoring, ingestion alerting, versioned prompts and models, cost dashboards, tracing of every request with retrieved chunk IDs.
- Governance: access control, audit logs, data retention, and a feedback loop that turns user complaints into new evaluation cases.
