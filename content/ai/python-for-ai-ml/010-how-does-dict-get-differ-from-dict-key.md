---
id: qb4us4tijq
title: "How does dict.get() differ from dict[key]?"
---

- The core difference between **`dict.get(key)`** and **`dict[key]`** lies in **how they handle missing keys**.
- When a key does not exist in a dictionary, `dict[key]` will immediately crash your program by raising a `KeyError`, whereas `dict.get(key)` will gracefully return a fallback value (by default, `None)` without giving an error.
