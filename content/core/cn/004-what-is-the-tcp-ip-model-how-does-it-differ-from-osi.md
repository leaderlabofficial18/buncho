---
id: q4qcpt7d5n
title: "What is the TCP/IP model? How does it differ from OSI?"
difficulty: EASY
pro: true
companies: ["Cisco","Palo Alto Networks","Juniper Networks","Amazon","Microsoft","VMware","Qualcomm","Infosys","Cognizant"]
asked: 77
---

- The TCP/IP model (Transmission Control Protocol/Internet Protocol) is a networking model that explains how data travels from one device to another over the internet.
- **Four layers of the TCP/IP model**

![](./images/image-7e91b48e.png){size=56}

**Application Layer**

- It handles tasks like web browsing, file transfers and email using protocols such as HTTP, HTTPS, FTP, SMTP and DNS.
- Example: When you open a website, your browser uses HTTP or HTTPS.

**Transport Layer**

- This layer ensures end to end delivery of complete messages between applications.
- It breaks large data into segments, manages flow control and error recovery.
- Main protocols:
  - TCP: Reliable communication.
  - UDP: Faster communication without guaranteed delivery.

**Internet/ Network Layer** 

- This layer is responsible for logical addressing and routing data packets across different networks from source to destination.
- Uses IP addresses.
- Example: IPv4 and IPv6.

**Network Access Layer**

- It combines the roles of the Physical Layer (Layer 1) and Data Link Layer (Layer 2) from the OSI model
- Responsible for transferring data through the physical network.
- Uses MAC addressing
- Examples: Ethernet and Wi-Fi.

| Basis | TCP/IP Model | OSI Model |
| --- | --- | --- |
| Full form | Transmission Control Protocol / Internet Protocol | Open Systems Interconnection |
| Number of layers | 4 | 7 |
| Developed by | DARPA | ISO |
| Nature | Practical model | Reference model |
| Usage | Used in real-world networking | Mainly used for learning and understanding networking |
| Session layer | Part of Application | Separate layer |
| Presentation layer | Part of Application | Separate layer |
| Physical & Data Link | Combined | Separate laye |

![](./images/image-eb86aa26.png){size=68}
