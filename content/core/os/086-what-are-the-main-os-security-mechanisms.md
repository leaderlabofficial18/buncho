---
id: q5ehmct8qi
title: "What are the main OS security mechanisms?"
---

- Authentication (who you are: passwords, keys, multi-factor) and authorization (what you may do: permissions, ACLs, roles), least privilege, and process isolation through address spaces and user and kernel modes.
- Hardening features: address space layout randomization (ASLR), no-execute memory (NX), stack canaries, sandboxing (seccomp, namespaces, mandatory access control such as SELinux and AppArmor), and auditing and logging.
- Common threats: buffer overflows, privilege escalation, malware and misconfigured permissions.
