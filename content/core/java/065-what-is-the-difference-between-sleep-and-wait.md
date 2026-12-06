---
id: qnm3894ew8
title: "What is the difference between sleep() and wait()?"
---

- The primary difference is that `Thread.sleep()` pauses a thread for a fixed time without releasing any locks, whereas `Object.wait()` releases the object's lock and pauses the thread until another thread notifies it.
