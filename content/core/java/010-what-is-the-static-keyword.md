---
id: qy9shtuf3d
title: "What is the static keyword?"
difficulty: EASY
---

- `static `keyword is a modifier used to specify that a member belongs to the class rather than to a specific object instance.
- Memory for static members is allocated only once when the class is loaded, and you can access them directly using the class name without creating an instance.
- Where **`static`** Can Be Used
  - Static Variables (Class Variables)
  - Static Methods.
  - Static Blocks.

```python
class Student {
    static String college = "KIET";
}
```
