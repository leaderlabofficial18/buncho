---
id: qr6cqg5y5q
title: "Difference between connection-oriented and connectionless services?"
difficulty: EASY
companies: ["Amazon","Google","Cisco","Cloudflare","Akamai","VMware","TCS","Infosys","Accenture"]
asked: 58
---

- **Connection-Oriented Service**
  - A connection-oriented service establishes a connection between the sender and receiver before transferring data.
  - It generally ensures reliable and ordered delivery.
  - Example: TCP (Transmission Control Protocol).
  - **How does it work?**
    1. Connection establishment – Sender and receiver establish a connection.
    2. Data transfer – Data is transmitted between them.
    3. Connection termination – The connection is closed after communication.
  - TCP uses a process called the Three-Way Handshake to establish a connection.
  - <span style="color: #4ade80">Step 1 - SYN (Client → Server):</span> The client requests a connection and sends its initial sequence number.
  - <span style="color: #4ade80">Step 2 - SYN-ACK (Server → Client):</span> The server acknowledges the client's request and sends its own sequence number.
  - <span style="color: #4ade80">Step 3 - ACK (Client → Server):</span> The client acknowledges the server's sequence number.
- **Characteristics:**
  - Reliable data transmission.
  - Acknowledgment of received data.
  - Maintains data order.
  - Error detection and retransmission.

> SYN - Synchronize
>
> SYN-ACK - Synchronize + Acknowledgment

**Connectionless Service**

- A connectionless service sends data directly without establishing a connection between the sender and receiver.
- Each packet is transmitted independently.
- Example: UDP (User Datagram Protocol).
- **How does it work?**
  1. Sender prepares the data.
  2. Data is sent directly to the destination.
  3. Receiver receives packets independently, if they arrive.
  4. There is no connection establishment or termination process.
- **Characteristics:**
  - No connection establishment required.
  - Faster with less overhead.
  - No guaranteed delivery.
  - No guaranteed packet ordering.
  - No built-in retransmission.
  - Each packet is handled independently.
