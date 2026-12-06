---
id: qbisgjyj6b
title: "How do you choose an embedding model?"
---

- Define requirements: language coverage, domain (legal, code, medical), maximum input length, dimension, latency and cost, and whether it must run on your own infrastructure (license and hosting).
- Shortlist from public leaderboards such as MTEB, but decide by evaluating candidates on your own labeled queries and documents (recall@k, MRR), since leaderboard tasks may not match your data.
- Consider the operational cost: switching models later means re-embedding everything, so test with realistic scale and keep the choice versioned.
