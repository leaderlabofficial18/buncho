---
id: qwdk82ycyt
title: "What is the difference between a hard link and a soft (symbolic) link?"
---

- A hard link is another directory entry pointing to the same inode: it is indistinguishable from the original, the data persists until all links are removed (the link count reaches zero), and it cannot cross file systems or (normally) link directories.
- A soft link is a separate small file containing a path to the target; it can cross file systems and point to directories, but it breaks (dangles) if the target is removed or moved.

```python
ln original.txt hard.txt        # hard link (same inode)
ln -s original.txt soft.txt     # symbolic link (stores a path)
ls -li original.txt hard.txt    # show inode numbers
```
