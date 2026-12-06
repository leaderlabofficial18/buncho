---
id: qqf4mmnz2i
title: "What are the file allocation methods?"
---

- Contiguous: each file occupies consecutive blocks; fast sequential and direct access, but external fragmentation and difficulty growing files.
- Linked: each block points to the next (FAT keeps the links in a table); no external fragmentation, but slow random access and fragile if a pointer is lost.
- Indexed: an index block (or inode) lists all data block addresses; supports direct access and no external fragmentation, with overhead for the index (Unix inodes use multilevel indexing).
