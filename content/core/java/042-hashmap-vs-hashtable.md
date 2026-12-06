---
id: qx6va2jxkn
title: "HashMap vs Hashtable?"
difficulty: EASY
---

| HashMap | Hashtable |
| --- | --- |
| **`HashMap`** is the fast, modern, non-synchronized implementation of Java's **`Map`** interface. | **`Hashtable`** is a slower, legacy, thread-safe class from Java 1.0 |
| Allows one `null` key and multiple `null` values. | Does not allows **`null`** keys or values |
| Not synchronized | Synchronized (thread-safe; locks the entire map on every method call). |
| Generally faster | Generally slower |
