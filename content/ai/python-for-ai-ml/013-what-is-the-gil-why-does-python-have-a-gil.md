---
id: qv6vuqyx9q
title: "What is the GIL? Why does Python have a GIL?"
---

- The GIL (Global Interpreter Lock) is a mechanism in the standard Python interpreter (CPython) that ensures only one thread executes Python bytecode at a time, even if your computer has a modern CPU with 4, 8 or 16 cores.
- The GIL exists because of how CPython manages memory.
- CPython uses a system called reference **counting** to keep track of objects. When you create a variable, its reference count goes up, when you delete it, the count goes down. If the count hits zero, Python safely frees that memory.
- If multiple threads were allowed to run simultaneously, they could modify these reference counts at the exact same time. This would lead to a catastrophic race condition, resulting in **memory leaks** or **corrupting data** and crashing your application.
- To prevent this, the creators of Python chose a simple solution: lock the entire interpreter so that only one thread can run at a fraction of a second.

**How to Bypass the GIL**

- If you need true, multi-core parallel processing in Python for heavy tasks, you have below primary workarounds:

<!-- -->

- **Use the `multiprocessing` module:** Create entirely separate Python *processes*. Each process gets its own distinct Python interpreter and its own GIL, allowing your code to scale across all CPU cores.
- **Leverage C-extensions (NumPy/Pandas):** Heavy data libraries like NumPy do their calculations in underlying C code. They release the GIL before starting massive matrix math, allowing true parallel operations outside of Python's main loop.
