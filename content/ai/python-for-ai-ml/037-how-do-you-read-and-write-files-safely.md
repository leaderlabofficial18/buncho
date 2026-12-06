---
id: qk2sthd9pp
title: "How do you read and write files safely?"
---

- To read and write files safely in Python, always use the **`with`** statement alongside the built-in **`open()`** function and explicitly specify the **`encoding="utf-8"`** parameter.
- Using `with` automatically closes the file even if an error interrupts your program, preventing memory leaks and file corruption.
- Use `"r"` for reading, `"w"` to overwrite or create a new file, `"a"` to append to the end without erasing existing data, and `"x"` to create a file only if it does not already exist.

```python
# Writing safely to a file
with open("example.txt", mode="w", encoding="utf-8") as file:
    file.write("First line of text.\n")
    file.write("Second line of text.\n")

# Reading safely from a file
try:
    with open("example.txt", mode="r", encoding="utf-8") as file:
        content = file.read()
        print(content)
except FileNotFoundError:
    print("The file does not exist.")
```
