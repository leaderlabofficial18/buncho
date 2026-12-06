---
id: qbzgq4uput
title: "What is the difference between new String() and String literals?"
difficulty: MEDIUM
---

| Feature | `String` Literal | `new String()` |
| --- | --- | --- |
| **Memory Location** | Stored in the String Constant Pool. | Stored directly in Heap memory, outside the pool. |
| **Object Creation** | Reuses an existing object if the exact text is already in the pool. | Always forces Java to create a brand-new object in memory. |
| **Performance** | Faster and saves memory by avoiding duplicate objects. | Slower and uses extra memory. |
| **`==` Comparison** | Two identical literals return `true` because they share the same memory address. | Returns `false` because their memory addresses differ. |

```python
String a = "Java";
String b = new String("Java");

System.out.println(a == b);      # false
System.out.println(a.equals(b)); # true
```
