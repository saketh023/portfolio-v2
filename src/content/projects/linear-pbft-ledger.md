---
title: Linear PBFT Distributed Ledger
summary: A replicated ledger that explores Byzantine fault tolerance with collector-based voting.
categories: [Distributed systems]
stack: [Go, gRPC, Byzantine Faults, Linear PBFT]
repositoryUrl: https://github.com/saketh023/linear-pbft-distributed-ledger
order: 4
---

## Overview

Classic Practical Byzantine Fault Tolerance (PBFT) guarantees safety and liveness in the presence of up to `f` malicious or faulty replicas out of `3f + 1` total nodes, but it relies on all-to-all broadcasts during the prepare and commit phases. That O(n²) message complexity quickly becomes a bottleneck as the cluster grows.

This project implements a **Linear PBFT replicated ledger** in Go and gRPC that replaces all-to-all voting with a **collector-based aggregation model**, reducing normal-case communication complexity from O(n²) to O(n) while preserving Byzantine fault tolerance.

---

## Architecture

Each node runs as an independent gRPC server with a clear separation between network transport, consensus state, and the deterministic ledger state machine:

* **Client Layer:** Signs transaction requests, attaches timestamps/nonces for idempotency, and waits for `f + 1` matching replies to confirm execution.
* **Consensus Engine:** Manages sequence numbers, view numbers, message logs, and quorum certificates across the `Pre-Prepare`, `Prepare`, and `Commit` phases.
* **Collector Role:** Aggregates signed replica votes into a single quorum certificate and broadcasts the combined proof back to the cluster instead of having every replica broadcast to every other replica.
* **State Machine (Ledger):** Deterministically applies committed transactions in strict sequence order once a commit certificate is verified.

![Linear PBFT message flow between a client and four replicas, showing request, pre-prepare, prepare, commit, execution, reply, and view change](../../assets/linear-pbft-diagram.png)

---

## Protocol Flow

1. **Request:** A client sends a signed transaction to the current primary.
2. **Pre-Prepare:** The primary assigns a sequence number `s` in view `v` and broadcasts a signed `Pre-Prepare` message to all backup replicas.
3. **Prepare & Collection:** Backups validate the primary's signature, digest, and sequence bounds, then send their signed `Prepare` vote directly to the collector rather than to all peers.
4. **Prepare Certificate:** Once the collector gathers `2f + 1` valid `Prepare` votes, it bundles them into a **Prepare Certificate** and broadcasts it to all replicas.
5. **Commit & Collection:** Replicas verify the Prepare Certificate and send signed `Commit` votes back to the collector.
6. **Commit Certificate & Execution:** Upon collecting `2f + 1` valid `Commit` votes, the collector broadcasts the **Commit Certificate**. Replicas execute the transaction in sequence order and return signed replies to the client.

---

## Key Engineering Decisions

### 1. Collector-Based Voting (O(n) Normal Case)
Instead of `n` replicas each broadcasting to `n - 1` peers, all votes funnel through a designated collector (typically the primary in the steady state). This cuts per-transaction network overhead from quadratic to linear, making the protocol significantly easier to scale while keeping every quorum independently verifiable through cryptographic signatures.

### 2. View Changes & Byzantine Resilience
Linearizing the normal case shifts more responsibility onto the primary/collector. To prevent a faulty or malicious primary from stalling the cluster or equivocating:
* Replicas monitor progress with **view-change timers** triggered when pending requests are not committed within a bounded window.
* If a primary drops messages, sends conflicting `Pre-Prepare` digests for the same sequence number, or goes silent, replicas broadcast `View-Change` messages containing their highest valid Prepare Certificates.
* The next deterministic primary constructs a `New-View` message to safely carry forward any transactions that may have been prepared in the previous view, preserving safety across transitions.

### 3. Concurrency & gRPC Transport
Built in Go with gRPC and Protocol Buffers, each replica handles incoming RPCs concurrently while guarding consensus logs and ledger state with clean synchronization boundaries. Separating network I/O from protocol state transitions made it straightforward to inject faults and test edge cases deterministically.

---

## Fault Injection & Verification

To validate both **safety** (no two honest replicas commit different transactions at the same sequence number) and **liveness** (honest clients eventually receive replies), the ledger was tested under simulated Byzantine conditions:

* **Crash & Omission Faults:** Unresponsive replicas and dropped/delayed messages to verify quorum progress with up to `f` nodes offline.
* **Equivocation:** A malicious primary attempting to send conflicting proposals for the same sequence number.
* **Invalid Signatures & Tampering:** Corrupted digests and forged votes rejected at the verification boundary before mutating consensus logs.
* **Primary Failure:** Forced primary stalls to verify view-change initiation, state reconciliation, and recovery under a new leader.

---

## Takeaways

Implementing Linear PBFT from scratch highlighted the real-world trade-offs in Byzantine consensus:
* **Bandwidth vs. CPU:** Moving from O(n²) to O(n) messages dramatically lowers network fan-out, shifting the bottleneck toward signature generation and verification on the collector.
* **Steady-State Simplicity vs. Recovery Complexity:** The happy path is clean and fast, but the majority of subtle edge cases live in view changes—specifically ensuring that uncommitted-but-prepared entries are never lost or reordered when a primary fails.
