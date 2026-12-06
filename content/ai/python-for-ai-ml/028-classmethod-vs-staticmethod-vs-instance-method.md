---
id: q4pcpzqutf
title: "@classmethod vs @staticmethod vs instance method?"
---

- <span style="color: #f59e0b">An instance method</span> is the default method type in a Python class. It takes **`self`** as its first parameter, giving it full access to all attributes and other methods belonging to that specific object instance.

```python
class CoffeeCup:
    def __init__(self, size):
        self.size = size      # Instance attribute
    def drink(self):          # Instance Method
        return f"Drinking a delicious {self.size} coffee!"

# Usage
my_cup = CoffeeCup("Large")
print(my_cup.drink())  # Output: Drinking a delicious Large coffee!
```

- <span style="color: #f59e0b">A class method</span> is marked with the `@classmethod` decorator. It takes **`cls`** as its first parameter, pointing directly to the class structure itself. It can modify class-level state that applies to all instances.

```python
class CoffeeCup:
    def __init__(self, ounces):
        self.ounces = ounces

    @classmethod
    def from_size_name(cls, size_name):  # Class Method (Factory)
        if size_name == "Large":
            return cls(16)  # Creates an instance: CoffeeCup(16)
        return cls(8)       # Default to Small

# Usage: Create an object without calling __init__ directly
large_cup = CoffeeCup.from_size_name("Large")
print(large_cup.ounces)  # Output: 16
```

- <span style="color: #f59e0b">A static method</span> is marked with the `@staticmethod` decorator. It does not take a `self` or a `cls` parameter. It behaves exactly like a regular, isolated function, but it is placed inside the class because it belongs there logically.
- When to use: For utility or helper functions that perform a calculation but don't need to read or change any class or instance data.

```python
class CoffeeCup:
    @staticmethod
    def celsius_to_fahrenheit(celsius):  # Static Method
        return (celsius * 9/5) + 32

# Usage: Call directly on the class without creating an object
print(CoffeeCup.celsius_to_fahrenheit(90))  # Output: 194.0
```

| Feature | Instance Method | Class Method (`@classmethod`) | Static Method (`@staticmethod`) |
| --- | --- | --- | --- |
| **First Parameter** | `self` (the specific object) | `cls` (the overall class) | None |
| **Access Level** | Can access/modify instance & class data. | Can access/modify class data only. Cannot touch instance data. | Isolated. Cannot access instance or class data. |
