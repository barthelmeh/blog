---
title: 'Notes on the TCP three-way handshake'
description: 'A short recap of SYN, SYN-ACK, and ACK — and why connection setup matters before any HTTP request.'
pubDate: 'Nov 12 2025'
heroImage: '../../assets/blog-placeholder-1.jpg'
tags: ['networking']
---

Before your browser can send an HTTP request, the client and server usually need a reliable byte stream. On the internet, that often means **TCP**. Setup starts with a three-way handshake so both sides agree on initial sequence numbers and are ready to send data.

## The three messages

1. **SYN** — The client proposes a starting sequence number and advertises its capabilities (window size, options like timestamps).
2. **SYN-ACK** — The server acknowledges the client’s sequence number, picks its own, and confirms it is listening on the port.
3. **ACK** — The client acknowledges the server’s sequence number. After this, both sides consider the connection established.

Each step costs at least one network round trip. That is one reason **TLS** (another round trip or more) and **geographic distance** to the server show up so clearly in latency metrics.

## What I keep forgetting

- The handshake is **not** the HTTP request. Application data typically flows only after it completes (and after TLS if you use HTTPS).
- **Half-open** or stalled handshakes can happen under packet loss or aggressive firewalls; symptoms look like “hangs” before the first byte of the response.
- **Connection reuse** (HTTP keep-alive, connection pools) exists partly so you do not pay setup on every single resource fetch.

## Next steps for me

Trace a real connection with `tcpdump` or your browser’s network panel and map each phase to what you see on the wire. Placeholder post for now — I will replace this with a fuller write-up once I have captures and timings from my own experiments.