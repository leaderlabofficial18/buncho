---
id: qhkvn79qj8
title: "What does if __name__ == \"__main__\": do?"
---

- **`name`**`== "__main__":` statement in Python is a conditional check used to determine whether the script is being run directly as the main program or imported as a module into another script.
- It allows a single Python file to serve two purposes: it can act as a standalone, runnable script and it can also be a reusable library of functions for other files without causing side effects.
- **How it Works Behind the Scenes**
  1. Every time Python runs a file, it automatically defines a collection of special variables behind the scenes. One of these variables is **`name`**.
  2. The value assigned to **`name`** changes based on **how** you run the file.
  3. **If you run the file directly** (e.g., typing `python script.py` in your terminal), Python sets **`name`** to the string **`"__main__"`**.
  4. **If you import the file** inside another script (e.g., typing `import script` inside `main.py`), Python sets **`name`** to the **actual filename** (e.g., `"script"`)

```python
# math_helper.py

def calculate_square(x):
    return x * x

# This code block only triggers if math_helper.py is run DIRECTLY
if __name__ == "__main__":
    print("Testing math_helper directly...")
    result = calculate_square(4)
    print(f"The square of 4 is {result}")


# Scenario A: Running the file directly
# If you execute python math_helper.py in your terminal, Python sets __name__ = "__main__". The if statement evaluates to True, and your console outputs:
# Testing math_helper directly...
# The square of 4 is 16


# Scenario B: Importing the file into another script
# Now, imagine you create a second file called app.py and import your helper:
# app.py
import math_helper

print("App is running!")
print(math_helper.calculate_square(5))

# When you run python app.py, Python loads math_helper.py. However, because it is an import, Python sets __name__ = "math_helper" inside that file. The if block evaluates to False and is completely ignored.
# Your console outputs only what matters to app.py:
App is running!
25

# If the if __name__ == "__main__": guard wasn't there, importing the module would have accidentally printed out the "Testing math_helper..." block right in the middle of your main application!
```
