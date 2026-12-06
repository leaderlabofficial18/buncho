---
id: q8r97wsum2
title: "How does HashMap work internally?"
difficulty: MEDIUM
---

HashMap stores data in key-value pairs.

1. It calculates the hash code of the key.
2. It uses the hash to identify a bucket.
3. It stores the entry in that bucket.
4. If collisions occur, multiple entries share the bucket.

In modern Java implementations, heavily collided buckets can be converted into balanced trees under suitable conditions.
