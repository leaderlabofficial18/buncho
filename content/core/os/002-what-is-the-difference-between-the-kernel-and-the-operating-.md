---
id: q98zp7thf5
title: "What is the difference between the kernel and the operating system? What are monolithic, microkernel and hybrid kernels?"
---

- The kernel is the core part of the OS that runs in privileged mode and controls the CPU, memory and devices; the OS also includes system libraries, utilities, the shell and other software.
- Monolithic kernel (Linux): most services (scheduler, file systems, drivers, networking) run in kernel space as one large program; fast, but a faulty driver can crash the system.
- Microkernel (Minix, QNX): only minimal functions (scheduling, memory, IPC) in the kernel, with other services as user-space servers; more modular and robust, but more message passing overhead.
- Hybrid (Windows NT, macOS): a mix of both, keeping some services in the kernel for speed.
