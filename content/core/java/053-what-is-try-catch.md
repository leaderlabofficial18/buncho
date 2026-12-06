---
id: qas6xy5eku
title: "What is try-catch?"
difficulty: EASY
---

- `try`, `catch` and `finally` are three code blocks used together to handle runtime exceptions safely so your program does not crash unexpectedly.
- **`try` (The risky code):** You wrap code that might cause an exception inside this block. If an error occurs, execution stops immediately and jumps to the `catch` block.
- **`catch` (The safety net):** This block runs only if a specific exception occurs in the `try` block. It lets you log the error, show a user-friendly message, or recover smoothly.
- **`finally` (The cleanup crew):** This block always runs after the `try` and `catch` blocks finish whether an exception was thrown or not. Developers use it to release resources like closing open files or database connections.

```python
try {
    int a = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero");
}
```
