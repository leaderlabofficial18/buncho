---
id: qt6bdfwm77
title: "How does paging work?"
---

- Physical memory is divided into fixed-size frames and the logical address space into pages of the same size (commonly 4 KB); the page table maps each page number to a frame number.
- A logical address is split into a page number (used to index the page table) and an offset (the position within the page); the physical address is the frame number followed by the same offset.
- Benefits: no external fragmentation, easy sharing and protection (permission bits per page), and the basis of virtual memory; costs: page table memory and an extra memory access per translation (reduced by the TLB).
