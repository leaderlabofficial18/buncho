---
id: q8aktxup94
title: "What are the common RAID levels?"
---

- RAID 0: striping across disks for speed, no redundancy (one failure loses everything). RAID 1: mirroring, full redundancy, half the usable capacity.
- RAID 5: striping with distributed single parity (survives one disk failure, at least three disks, slower writes). RAID 6: double parity (survives two failures, at least four disks).
- RAID 10: striped mirrors, good speed and redundancy at higher cost. RAID is not a backup: it does not protect against deletion or corruption.
