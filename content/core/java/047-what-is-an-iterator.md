---
id: q3cv9mbai3
title: "What is an Iterator?"
---

- An Iterator is used to traverse elements in a collection.

```python
ArrayList<Integer> list = new ArrayList<>();
list.add(10);
list.add(20);

Iterator<Integer> it = list.iterator();

while (it.hasNext()) {
    System.out.println(it.next());
}
```

**What is Comparable vs Comparator?**

- Comparable defines the natural ordering of objects using `compareTo()`.
- Comparator defines custom ordering using `compare()`.
