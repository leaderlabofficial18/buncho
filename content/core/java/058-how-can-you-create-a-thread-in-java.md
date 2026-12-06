---
id: qth6yrvh6e
title: "How can you create a thread in Java?"
difficulty: MEDIUM
---

- Two common approaches:
  1. Implement the Runnable interface: This is the standard best practice because it separates the task logic from the thread runner and leaves your class free to extend another parent class.

```python
class MyTask implements Runnable {
    @Override
    public void run() {
        System.out.println("Running via Runnable interface.");
    }
}

public class Main {
    public static void main(String[] args) {
        Thread thread = new Thread(new MyTask());
        thread.start(); # Always call start(), not run()
    }
}
```

2. Using a Lambda Expression

```python
public class Main {
    public static void main(String[] args) {
        Thread thread = new Thread(() -> {
            System.out.println("Running via Lambda expression.");
        });
        thread.start();
    }
}
```
