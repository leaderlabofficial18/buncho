---
id: qivws33h4b
title: "What is the OSI model? Explain all 7 layers and their functions."
difficulty: MEDIUM
pro: true
companies: ["Cisco","Juniper Networks","Arista Networks","Amazon","Google","Microsoft","Oracle","TCS","Infosys","Wipro"]
asked: 63
---

- The OSI (Open Systems Interconnection) model is a conceptual model developed by the International Organization for Standardization (ISO) that splits network communication into 7 distinct layers.
- It explains how data moves from an application on one device to an application on another device.
- When we send data, it starts at **Layer 7** and moves down to **Layer 1.**
- On the receiving end, the data moves up from **Layer 1** to **Layer 7**

![](./images/image-76a5574a.png)

- **Layer 7 - Application Layer.** This is the closest layer to the end user and provides network services directly to software applications. It handles tasks like web browsing, file transfers and email using protocols such as HTTP/HTTPS, FTP, SMTP and DNS.
- **Layer 6 - Presentation Layer.** It acts as the data translator between the Application Layer and the Session Layer. It formats, encrypts and compresses data so different systems can understand each other securely and efficiently.
- **Layer 5 - Session Layer.** This is responsible for opening, managing and closing communication sessions between applications on different devices.
- **Layer 4 - Transport Layer.** This layer ensures end to end delivery of complete messages between applications. It breaks large data into segments, manages flow control and error recovery.
- **Layer 3 - Network Layer.** This layer is responsible for logical addressing and routing data packets across different networks from source to destination. 
  - Key Functions: 
    - **Logical addressing** Assigns unique IP addresses (IPv4 or IPv6) to devices so they can be identified across separate, interconnected networks.
    - **Routing.** Determines the best physical or logical path for data to travel from the source network to the destination network.

<!-- -->

- **Layer 2 - Data Link Layer.** This layer manages node to node data transfer on the same local network. 
  - Key Functions
    - **Physical addressing (MAC addresses).** Uses permanent 48-bit MAC addresses to deliver data to the exact device on a local network.
    - **Framing.** Wraps Layer 3 packets into Layer 2 frames by adding a header (with source and destination MAC addresses) and a trailer.
    - **Error detection.**

<!-- -->

- **Layer 1 - Physical Layer.** The Physical Layer (Layer 1) is the first and lowest layer of the OSI model, responsible for transmitting raw binary data (1s and 0s) across a communication medium.
  - **Key Functions**
    - **Bit transmission.** Converts digital frames from Layer 2 into electrical impulses, light pulses, or radio waves for travel. It converts them back into raw bits at the receiving end.
    - **Physical topology.** Determines how devices are physically arranged and wired together, such as star, mesh, bus, or ring layouts.
    - **Transmission mode.** Establishes whether signals flow one way (simplex), both ways one at a time (half-duplex), or both ways simultaneously (full-duplex).
