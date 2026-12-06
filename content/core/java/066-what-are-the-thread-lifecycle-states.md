---
id: qbeysbzirx
title: "What are the thread lifecycle states?"
---

- A Java thread moves through six distinct lifecycle states
- NEW: The `Thread` object has been instantiated (`new Thread()`), but `start()` has not been called yet. Calling `start()` moves it to `RUNNABLE`
- RUNNABLE: The thread is either actively executing on the CPU or ready in the queue waiting for the OS thread scheduler to assign CPU time.
- BLOCKED: The thread is paused because it is trying to enter a `synchronized` block or method, and another thread currently holds that monitor lock. Returns to `RUNNABLE` once the other thread releases the lock and this thread acquires it
- WAITING: The thread is paused indefinitely, waiting for another thread to perform a specific action or send a signal. Returns to `RUNNABLE` when notified

<!-- -->

- TIMED_WAITING: The thread is paused for a specific duration. Returns to `RUNNABLE` once the timer expires or it receives an early notification/interrupt.
- TERMINATED: The thread has finished executing its `run()` method or crashed due to an uncaught exception. None. A terminated thread is dead and cannot be restarted.
