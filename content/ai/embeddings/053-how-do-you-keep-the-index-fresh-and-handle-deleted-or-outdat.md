---
id: qyedeqmbpa
title: "How do you keep the index fresh and handle deleted or outdated documents?"
---

- Detect changes with content hashes, modified timestamps or event hooks from the source system, and re-chunk and re-embed only what changed.
- Delete chunks for removed documents promptly (soft-delete with a filter first if the index handles deletes poorly, then compact), and store updated-at fields so retrieval can prefer recent versions.
- Decide freshness targets per source (minutes for tickets, daily for wikis), monitor index lag, and handle superseded policies by versioning or filtering on effective dates.
