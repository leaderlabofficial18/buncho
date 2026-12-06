---
id: qrmmrv65dw
title: "What are multilevel, hashed and inverted page tables?"
---

- Multilevel (hierarchical): the page table is itself paged. A 32-bit address with 4 KB pages can use 10 bits for the outer table, 10 bits for the inner table and 12 bits of offset, so each table has 1,024 entries of 4 bytes (4 KB, exactly one page) and unused regions need no inner tables. x86-64 uses four levels (five with the extension) for 48-bit addresses.
- Hashed page table: the page number is hashed to find entries, useful for sparse large address spaces.
- Inverted page table: one entry per physical frame (not per virtual page), saving space but making lookups slower (usually with a hash), and harder to share pages.
