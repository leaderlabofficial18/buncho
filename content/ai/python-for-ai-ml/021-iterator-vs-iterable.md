---
id: q974z7dxe6
title: "Iterator vs iterable?"
---

- **An iterable** is something you can loop over, while an **iterator** is the actual agent that performs the looping and remembers its position.
- An iterable has `__iter__` ( Lists, Tuples, Strings, Dictionaries, Sets )
- An iterator has `__next__` and keeps position.
- Generators are iterators.
- When you write a standard `for item in my_list:` loop, Python automatically converts your **iterable** into an **iterator** behind the scenes.
- You **cannot** call `next()` directly on a list or string, because an iterable is not an iterator. To fix this, you must always pass it to `iter()` first to get a stateful tracker.

```python
numbers = [1, 2, 3]
next(numbers)  # TypeError: 'list' object is not an iterator


# 1. This is an ITERABLE (a standard list)
my_iterable = [10, 20, 30]

# 2. Convert it to an ITERATOR using iter() 
# This triggers the __iter__() method under the hood
my_iterator = iter(my_iterable)

# 3. Fetch items one by one using next(). This triggers the __next__() method under the hood
print(next(my_iterator))  # Output: 10
print(next(my_iterator))  # Output: 20
print(next(my_iterator))  # Output: 30

# 4. Once empty, it raises a StopIteration exception
# This tells a 'for' loop to stop gracefully
# print(next(my_iterator)) -> Raises StopIteration
```
