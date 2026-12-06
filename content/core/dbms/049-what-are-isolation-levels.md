---
id: q4bwuqfmqj
title: "What are isolation levels?"
difficulty: EASY
pro: true
---

- Transaction isolation levels are database settings that control how and when changes made by one transaction become visible to other concurrent transactions.

| Isolation level | General protection |
| --- | --- |
| Read Uncommitted | Lowest isolation; dirty reads possible |
| Read Committed | Prevents dirty reads |
| Repeatable Read | Prevents dirty and non-repeatable reads |
| Serializable | Strongest standard isolation level |
