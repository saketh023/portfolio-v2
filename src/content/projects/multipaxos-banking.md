---
title: Multi-Paxos Banking System
summary: A replicated banking application built around stable-leader consensus and ordered state-machine operations.
categories: [Distributed systems]
stack: [Go, Multi-Paxos, Protocol Buffers]
repositoryUrl: https://github.com/saketh023/multipaxos-banking
order: 6
---

## Overview

Basic Paxos requires two full network round-trips (`PREPARE`/`PROMISE` followed by `ACCEPT`/`ACCEPTED`) for every single value, which creates unnecessary latency and proposer contention in high-throughput systems.

This project implements a **Stable-Leader Multi-Paxos replicated banking system** in Go, gRPC, and Protocol Buffers. Running across a 5-node cluster ($2f + 1$, tolerating up to $f = 2$ crash failures), the system elects a single leader to order transfers across 10 client accounts (`A`–`J`) and commits transactions in a single consensus round during steady-state operation.

> **Core Invariant:** Every committed transaction is backed by a quorum of at least $f + 1 = 3$ nodes, guaranteeing that any newly elected leader's promise quorum overlaps with every previously committed sequence number.

---

## Architecture

Each node runs as an independent gRPC server (`localhost:8001`–`8005`) with no shared memory, cleanly separating RPC transport, consensus logs, and the banking state machine:

- **Consensus Engine (`server.go`):** Tracks ballot numbers `(number, node_id)`, `AcceptLog`, `CommittedLog`, `NewViewHistory`, and `LastExecutedSeq`, protected by read-write mutexes for concurrent RPC handling.
- **Banking State Machine:** Maintains replicated balances for accounts `A` through `J` (initialized to 10 units each) and enforces balance validation and exactly-once execution via per-client timestamp tracking (`ExecutedRequests`).
- **Banking Client & Test Harness (`client.go`):** Routes transactions to the current leader, handles timeouts with leader discovery (`GetLeader`) and broadcast fallback, and runs a 3-worker background `RetryQueue` for transient quorum failures.
- **Cluster Inspection & Control:** Exposes gRPC endpoints (`SetNodeStatus`, `GetBalance`, `GetLogs`, `GetNewViewHistory`, `GetStatus`) to simulate node crashes/recoveries and inspect state across all replicas after each test set.

| Parameter | Value | Purpose |
| :--- | :--- | :--- |
| **Cluster Size** | $2f + 1 = 5$ nodes | Tolerates up to $f = 2$ crash failures |
| **Quorum Size** | $f + 1 = 3$ nodes | Required for `ACK` promises and `ACCEPTED` commits |
| **Leader Timeout** | `2s` (idle grace: `300ms`) | Request-based failure detection without idle churn |
| **Prepare Cooldown** | `500ms` | Prevents simultaneous election storms |
| **Client Timeout** | `3s` | Triggers leader rediscovery and broadcast fallback |

![Multi-Paxos message flow between a client and five nodes (n1–n5), showing normal operations (Request, Accept, Accepted, Commit, Exec., Reply) and leader election (Prepare, Promise/ACK, New view)](../../assets/paxos-project1.png)

---

## Protocol Flow

### Normal Operations (Stable Leader)
1. **Client Request:** A client sends a timestamped transfer `(sender, receiver, amount)` to the leader. If a backup receives the request, it relays it to the current leader.
2. **Accept Phase:** The leader assigns the next monotonically increasing sequence number $s$ and broadcasts `ACCEPT(ballot, s, request)` to all 5 nodes.
3. **Quorum & Execution:** Once the leader collects $f + 1 = 3$ `ACCEPTED` responses, it records the entry in its `CommittedLog`, executes the transfer if not already executed, and returns a `REPLY` with the current ballot and result (`success` or `failed` for insufficient funds).
4. **Commit Broadcast:** The leader broadcasts `COMMIT(ballot, s, request)` so all active backups apply the transaction in identical sequence order.

### Leader Election & View Changes
1. **Failure Detection:** Backups run a request-based failure detection timer (`2s` timeout) and also trigger elections immediately if a client relay to the leader fails. A `500ms` `PrepareTimeout` cooldown prevents election storms.
2. **Prepare & Promise:** A candidate increments its ballot number and broadcasts `PREPARE`. Nodes with a lower `PromisedBallot` respond with `ACK` containing their entire `AcceptLog`.
3. **New-View Consolidation:** Upon receiving a majority of promises, the new leader selects the highest-ballot entry for every sequence number from $1$ to $\text{maxSeq}$, inserts `NO-OP` operations to fill any sequence gaps, and broadcasts a `NEW-VIEW` message before driving all entries through `ACCEPT` and `COMMIT`.

---

## Key Engineering Decisions

### 1. Request-Based Failure Detection
Rather than constantly pinging peers during idle periods, backups start their failure detection timer when traffic arrives and pause it after a `300ms` idle grace period. This prevents unnecessary leader churn between test sets while still detecting real leader crashes within 2 seconds during active workloads.

### 2. Active Catch-Up on Node Recovery
When a crashed or partitioned node is brought back online via `SetNodeStatus`, it automatically queries the cluster to locate the current leader, pulls the `CommittedLog` via `GetCommittedLog`, and replays any missed transactions in sequence order before participating in new consensus rounds.

### 3. Exactly-Once Execution Under Retries
Because clients retry on timeouts and new leaders re-propose entries during `NEW-VIEW` reconciliation, every node tracks the highest executed timestamp per client (`ExecutedRequests`). Duplicate or stale requests are safely skipped without double-charging accounts, while `NO-OP` entries advance `LastExecutedSeq` without mutating balances.

---

## Fault Injection & Verification

The system is verified using a CSV-driven test harness (`client.go test`) that dynamically toggles active node subsets and injects `LF` (Leader Failure) events mid-stream:

- **Backup Failures:** Disconnecting up to $f = 2$ nodes while verifying uninterrupted commits across the remaining 3-node quorum.
- **Leader Crashes:** Forcing the active leader offline mid-set to verify timeout detection, new-leader election, `NEW-VIEW` gap filling with `NO-OP`s, and client leader rediscovery.
- **Quorum Loss & Background Retries:** Dropping below 3 active nodes to confirm consensus halts safely, while the client's `RetryQueue` buffers and retries failed transactions once a quorum recovers.
- **State Verification:** Interactive `PrintDB`, `PrintLog`, `PrintView`, and `PrintStatus` (`A` / `C` / `E` / `X`) checks after every test set to confirm all live replicas converge to identical account balances.

---

## Takeaways

Building Multi-Paxos from scratch made the practical boundaries of crash fault-tolerant consensus concrete:

- **View Changes Carry the Complexity:** Normal-case replication is a straightforward two-phase broadcast, but guaranteeing safety across leader crashes requires careful `AcceptLog` merging, `NO-OP` gap filling, and idempotent re-execution.
- **Client-Side Resilience Matters:** Consensus alone isn't enough—leader discovery, request relaying, and backoff-based retry queues are what keep the system usable from the client's perspective during leader transitions.