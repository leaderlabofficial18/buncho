---
id: qkykmmcda2
title: "Solve the readers-writers problem."
---

- Many readers may read at once, but a writer needs exclusive access. A simple semaphore solution lets the first reader lock out writers and the last reader let them back in.
- This version favors readers, so writers can starve; a writer-preference or fair (queue-based) version prevents that at some cost in concurrency.

```python
semaphore rw_mutex = 1, mutex = 1;
int read_count = 0;

void writer() {
    wait(rw_mutex);
    write();
    signal(rw_mutex);
}

void reader() {
    wait(mutex);
    if (++read_count == 1) wait(rw_mutex);   // first reader blocks writers
    signal(mutex);
    read();
    wait(mutex);
    if (--read_count == 0) signal(rw_mutex); // last reader releases writers
    signal(mutex);
}
```
