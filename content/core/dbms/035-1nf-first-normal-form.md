---
id: qz46kmiygf
title: "1NF (First Normal Form)"
difficulty: MEDIUM
asked: 81
---

- A table is in 1NF if:
  - Each cell contains a single atomic value.
  - There are no repeating groups or multi-valued attributes.

Example of violation:

| Student_ID | Subjects |
| --- | --- |
| 1 | Java, Python |
| 2 | SQL, C++ |

Correct representation:

| Student_ID | Subject |
| --- | --- |
| 1 | Java |
| 1 | Python |
| 2 | SQL |
| 2 | C++ |
