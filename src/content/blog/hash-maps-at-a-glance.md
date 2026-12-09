---
title: 'Hash maps at a glance'
description: 'Average O(1) lookups sound magical until collisions, load factor, and resizing enter the chat.'
pubDate: 'Nov 28 2025'
heroImage: '../../assets/blog-placeholder-2.jpg'
tags: ['computer science']
---

A hash map (hash table) gives you **key → value** lookups in *average* constant time by feeding the key through a **hash function**, using the result to pick a **bucket**, and storing an entry there. Most languages expose this as `Map`, `dict`, `HashMap`, or similar — but the same ideas show up in caches, routing tables, and deduplication.

## The core loop

1. **Hash** the key to an integer in a fixed range (often `hash % bucket_count`).
2. **Store** the entry in that bucket. Many implementations chain collisions in a linked list or probe forward in an open-addressed table.
3. **Lookup** repeats step 1 and scans only the entries that share that bucket.

Collisions are normal. What matters is keeping them **rare enough** that buckets stay short.

## Load factor and resizing

As you insert more keys, **load factor** (entries ÷ buckets) climbs. Past a threshold (often around 0.7–0.75), implementations **grow the bucket array** and **rehash** everything. That rehash is O(n) but amortized across many inserts — still worth knowing about if you bulk-load millions of keys in one go.

## Trade-offs I want to explore later

- **String keys** pay hashing cost every lookup; **integer keys** can be cheaper depending on the runtime.
- **Ordered** maps (e.g. tree-based) trade a log factor for sorted iteration — hash maps do not give you key order for free.
- **Concurrency**: resizing and probing strategies matter a lot for thread-safe structures.

This is a placeholder deep-dive stub. My plan is to implement a tiny open-addressing map in a systems language and compare it to the stdlib version in my day job.