---
id: q68pthjzvg
title: "What is the difference between deadlock, livelock and starvation?"
---

- Deadlock: processes are blocked forever waiting for each other.
- Livelock: processes keep changing state in response to each other (for example repeatedly backing off and retrying) but make no progress, like two people stepping aside in a corridor.
- Starvation: a process waits indefinitely because others are always favored (an unfair scheduler or lock), even though the system as a whole keeps working; aging and fair queues fix it.
