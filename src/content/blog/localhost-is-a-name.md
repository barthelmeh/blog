---
title: 'Localhost is a name'
description: 'Why localhost and 127.0.0.1 can take you to different places.'
pubDate: 'Dec 06 2026'
tags: ['Networking']
---

Until this week I treated `localhost` as another way to write `127.0.0.1`. It is a *name*. Something has to resolve that name before a packet exists, and the answer is allowed to be more than one address.

On this machine the resolver returns an entry for each *address family*:

```text
localhost has address 127.0.0.1
localhost has IPv6 address ::1
```

A server bound only to `127.0.0.1` will refuse a client that arrived on `::1`. The process is listening. It is listening on the other *loopback* interface. `curl localhost` and `curl 127.0.0.1` are allowed to disagree, and the disagreement happens in the resolver, not in the handler.

The check is to ask what the name resolves to, then bind to that address on purpose.

```python
import socket

for family, _, _, _, address in socket.getaddrinfo("localhost", 80):
    print(family, address)
```

`getaddrinfo` returns a list. Most clients try the first entry and stop if it connects. If that entry is `::1` and the program only bound IPv4, the connection fails before the *request* is ever sent.
