---
id: qeabuvp243
title: "How do you reverse a String in Java?"
difficulty: MEDIUM
---

- The cleanest and fastest way to reverse a `String` in Java is to use the built-in `reverse()` method from the `StringBuilder` class.
- Because `String` objects are immutable, Java does not include a `.reverse()` method directly on `String`

```python
String s = "hello";
String reversed = new StringBuilder(s).reverse().toString();

System.out.println(reversed); # olleh
```
