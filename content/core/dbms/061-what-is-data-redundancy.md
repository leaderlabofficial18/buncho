---
id: qivqe853gc
title: "What is data redundancy?"
difficulty: EASY
---

- Data redundancy is the condition where the same piece of data is stored in two or more places within a database or across multiple storage systems which can cause inconsistency and waste storage.
- Problems Caused by data Redundancy
  - **Data Inconsistency.** If a customer changes their phone number and the database updates three rows but misses a fourth, the system now holds conflicting versions of the truth.
  - **Update Anomalies.** Changing a single fact requires finding and rewriting every duplicate copy across the database, which slows down performance and increases the risk of partial updates.
- **How Databases Manage Redundancy**
  - Normalization: Eliminate unintentional redundancy
  - Denormalization: Add controlled redundancy
  - Data Replication: Automatically syncs identical copies of a database across multiple servers for backup and disaster recovery.
