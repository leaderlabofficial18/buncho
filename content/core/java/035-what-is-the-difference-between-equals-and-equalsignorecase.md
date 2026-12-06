---
id: q6ufhb2vpb
title: "What is the difference between equals() and equalsIgnoreCase()?"
difficulty: EASY
---

- **`equals()`** performs a case-sensitive comparison of two strings.
- **`equalsIgnoreCase()`** compares their text without caring about uppercase or lowercase letters.

```python
String s1 = "Hello";
String s2 = "hello";
String s3 = "Hello "; # Has a trailing space

System.out.println(s1.equals(s2));           # false (H vs. h)
System.out.println(s1.equalsIgnoreCase(s2)); # true  (ignores capitalization)
System.out.println(s1.equalsIgnoreCase(s3)); # false (extra space still counts)
```
