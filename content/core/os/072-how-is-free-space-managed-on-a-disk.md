---
id: qy5twfjhcu
title: "How is free space managed on a disk?"
---

- Bit vector (bitmap): one bit per block, simple and fast to find contiguous free space, but needs memory for large disks.
- Linked list of free blocks, grouping or counting (store runs of free blocks), and extent- or tree-based structures in modern file systems.
