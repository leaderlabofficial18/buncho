---
id: qrcu7ytkmg
title: "ArrayList vs LinkedList?"
difficulty: EASY
---

| ArrayList | LinkedList |
| --- | --- |
| **`ArrayList`** uses a resizable array to store elements in a single continuous block of memory. | **`LinkedList`** uses a doubly linked list of scattered nodes connected by pointers. |
| Fast random access | Slow random access |
| Insertions in the middle can require shifting | Insertion in the middle is efficient. |
| Access by Index: Fast - O(1) | Access by Index: Slow - O(n) |
