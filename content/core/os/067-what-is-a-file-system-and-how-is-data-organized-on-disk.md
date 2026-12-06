---
id: qwsjamyzvm
title: "What is a file system, and how is data organized on disk?"
---

- A file system organizes how files and directories are stored, named, located and protected on a storage device, and provides operations such as create, open, read, write, seek, delete and set permissions.
- Typical layout: a boot block, a superblock (file system metadata: size, block size, free counts), free-space management structures, an inode table (file metadata), and data blocks; directories map names to inodes.
- Common file systems: ext4, XFS and Btrfs (Linux), NTFS (Windows), APFS (macOS), FAT32 and exFAT (removable media).
