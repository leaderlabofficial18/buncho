---
id: qdx6fyqwha
title: "What is the this keyword?"
difficulty: MEDIUM
---

- `this` refers to the current object.
- **Main Uses of `this`**
  1. **Resolve Variable Shadowing.** When a constructor or setter parameter has the exact same name as an instance variable, `this.variable` tells Java you mean the object's field rather than the local parameter.
  2. **Constructor Chaining (`this()`).** You can call one overloaded constructor from another inside the same class using `this(...)` to avoid duplicating initialization code.
  3. Pass the Current Object as an Argument.

```python
class Student {
    int id;
    String name;

    Student(int id, String name) {
        this.id = id;
        this.name = name;
    }

    void display() {
        System.out.println("ID: " + this.id);
        System.out.println("Name: " + this.name);
    }

    public static void main(String[] args) {
        Student s = new Student(101, "Geeks");
        s.display();
    }
}
```
