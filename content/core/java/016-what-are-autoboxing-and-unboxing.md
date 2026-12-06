---
id: qbkxygsrnt
title: "What are autoboxing and unboxing?"
difficulty: EASY
---

- Autoboxing and unboxing are automatic conversions performed by the Java compiler between primitive data types and their corresponding wrapper classes.
- Introduced in Java 5, these features eliminate manual conversion boilerplate so primitives can seamlessly interact with object-based APIs and collections.

| **Feature** | **Autoboxing** | **Unboxing** |
| --- | --- | --- |
| **Direction** | Primitive → Wrapper Object (e.g., `int` to `Integer`) | Wrapper Object → Primitive (e.g., `Integer` to `int`) |

```python
int a = 10;
Integer obj = a; // Autoboxing

Integer x = 20;
int b = x; // Unboxing
```
