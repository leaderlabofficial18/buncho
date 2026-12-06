---
id: qpfcm5n6ag
title: "What is MRO?"
pro: true
---

- MRO stands for Method Resolution Order.
- It is the exact sequence or path that Python follows to search for an attribute or method in a class hierarchy, especially when dealing with multiple inheritance.
- When you call a method on an object, Python looks at the object's class first. If the method isn't found, it climbs up the parent classes in the specific order defined by the MRO.
- Python uses an algorithm called **C3 Linearization** to calculate the MRO.
- It ensures that no parent class is checked before its child class, and it preserves the left-to-right order specified in your class definition.
- You can view any class's search path by calling **`Class.__mro__`** or **`Class.mro()`**.
- The "Diamond Problem" (Multiple Inheritance): MRO and `super()` become critical when a class inherits from multiple parents. Consider a classic Diamond Inheritance structure where classes `B` and `C` inherit from `A`, and class `D` inherits from both `B` and `C`.

```python
    A
   / \
  B   C
   \ /
    D
# Here is how Python handles this cleanly using super() and MRO:
class A:
    def process(self):
        print("Class A process")
class B(A):
    def process(self):
        print("Class B process")
class C(A):
    def process(self):
        print("Class C process")
class D(B, C):
    pass
# Create an instance of D
d = D()
d.process()

# Output of obj.process():
D's process
B's process
C's process
A's process
```
