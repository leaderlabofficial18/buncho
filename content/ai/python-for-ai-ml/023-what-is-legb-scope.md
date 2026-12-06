---
id: q9hezssjsb
title: "What is LEGB scope?"
pro: true
---

- **LEGB** represents the exact order of priority Python uses to search for variables. When you reference a variable name inside your code, Python scans through four distinct lookup scopes one by one.
- If Python finds the variable, it stops looking and uses it. If it scans all four scopes without finding the variable, it throws a `NameError`.
- The Four Scopes of LEGB: **L**ocal -> **E**nclosing -> **G**lobal -> **B**uilt-in.
- **Local Scope:** Variables defined inside the current function. These are created when the function starts and disappear as soon as the function returns.

```python
def my_func():
    x = "Local Variable"  # Local to my_func
    print(x)
```

- **Enclosing Scope:** Variables inside the outer function of a nested hierarchy. The inner function can look up into the outer function's scope, but not vice-versa.

```python
def outer_func():
    x = "Enclosing Variable"
    
    def inner_func():
        print(x)  # Python finds 'x' in the Enclosing scope
    inner_func()
```

- **Global Scope:** Variables defined at the absolute top level of your script or module, outside of any functions. These are accessible anywhere inside that specific module.

```python
x = "Global Variable"  # Top level

def my_func():
    print(x)  # Python skips L, finds 'x' in G
```

- **Built-in Scope:** The innermost core of Python itself. This scope contains pre-loaded keywords, functions, and exception types (like `print()`, `len()`, `range()`, or `ValueError`). It is always available without imports.
- **Modifying Scopes: `global` vs `nonlocal`**\
  By default, you can *read* outer variables, but trying to *assign* a new value to them just creates a brand new local variable instead. To force Python to modify variables in higher scopes, you use specific keywords:
  - **`global x`**: Tells a local scope to directly modify a variable living at the top level (**Global**).
