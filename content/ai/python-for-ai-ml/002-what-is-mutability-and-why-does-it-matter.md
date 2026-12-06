---
id: qrxfeeua52
title: "What is mutability and why does it matter?"
---

- Mutability determines whether an object's value can be changed in memory after it is created. If an object is **mutable**, it can be updated in place. If it is **immutable,** it can't be updated in place.
- This distinction matters because it impacts how your code runs, how much memory it uses, and whether it introduces hard-to-find bugs.

1. Preventing Accidental Data Corruption (Shared References): In Python, multiple variables can point to the exact same object in memory. If that object is mutable, changing it via one variable silently alters it for the other.

```python
# The Danger with Mutable Objects
original_prices = [10, 20, 30]
sale_prices = original_prices     # Both point to the same list

sale_prices[0] = 5                # Modifying the copy...
print(original_prices)            # Output: [5, 20, 30] -> The original data is ruined!
```

2. **The Danger of Default Arguments in Functions:** A classic Python trap occurs when you use a mutable object (like an empty list) as a default argument in a function definition. Python evaluates that default list **only once** when the function is defined, not every time it runs.

```python
def add_to_team(name, team=[]):   # 'team' is created once and reused
    team.append(name)
    return team

print(add_to_team("Alice"))       # Output: ['Alice']
print(add_to_team("Bob"))         # Output: ['Alice', 'Bob'] -> Unexpected! Bob hijacked Alice's team.
```

3. **Memory and Performance Trade-offs:** Because immutable objects cannot change, Python optimizes them behind the scenes.
4. **Immutable benefits:** Reusing small integers or short strings saves memory. They are also faster to copy since Python only needs to copy the memory address reference, not the whole object data.
5. **Mutable benefits:** Updating a massive list with millions of items is incredibly fast because Python updates it in place. If that list were immutable, adding a single item would force Python to copy all millions of items into a brand-new memory location, slowing your program to a crawl.
