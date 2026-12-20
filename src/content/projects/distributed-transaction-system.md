---
title: Distributed Transaction Processing System
summary: A 9-node, 3-shard distributed database in Go and gRPC combining Multi-Paxos intra-shard replication with Two-Phase Commit cross-shard atomicity and hypergraph resharding.
categories: [Distributed systems]
stack: [Go, gRPC, Multi-Paxos, Two-Phase Commit, WAL]
repositoryUrl: https://github.com/saketh023/multi-cluster-2pc-paxos
order: 1
flagship: true
figure: transaction
---

## Problem

Partitioning data across independent clusters lets a transactional store scale horizontally, but any transfer spanning two shards still requires a single atomic outcome—even when leaders crash or replicas disconnect mid-flight. This system explores the boundary between intra-shard state machine replication and cross-shard atomic commitment across 9 independent Go processes organized into 3 clusters managing 9,000 accounts.

## Architecture and protocol flow

Each cluster replicates a distinct range-partitioned shard (`C1: 1–3000`, `C2: 3001–6000`, `C3: 6001–9000`) with local persistence (`database.go`) and no shared memory. All inter-node and client RPCs run over gRPC (`proto/paxos.proto`).

* **Read-only queries:** Balance checks are served directly by the shard leader without consensus, falling back to client retries on timeout.
* **Intra-shard transfers:** Implemented in `server.go`, the shard leader checks and acquires locks on both accounts, replicates the operation via Multi-Paxos, applies the transfer, and releases the locks.
* **Cross-shard transfers (2PC over Multi-Paxos):** Implemented in `server_2pc.go`, the sender's shard acts as the 2PC coordinator and the receiver's shard as the participant. Each cross-shard transfer runs two consensus rounds per shard under the same sequence number:
  1. **Prepare (`P`):** Both shards lock their respective accounts, replicate a `P`-tagged Multi-Paxos entry, apply tentative updates, and write undo records to a Write-Ahead Log (WAL).
  2. **Commit or Abort (`C` / `A`):** Once the participant replies `PREPARED` and the coordinator commits `P`, the coordinator replicates `C`, sends `COMMIT`, and notifies the client. On a lock conflict or timeout, both shards replicate `A`, roll back tentative updates using the WAL, and release locks.

## Trade-offs and resharding

Static range partitioning keeps local transfers fast (one intra-shard Multi-Paxos round), while cross-shard transfers add inter-cluster RPCs, a second consensus round, and extended lock hold times while decisions are pending.

To counter skewed access patterns, `resharding.go` implements a centralized offline resharding pass (`PrintReshard`). It models recent transaction history as a hypergraph—accounts as vertices, transactions as hyperedges—and repartitions records across the 3 clusters to minimize cross-shard edges while maintaining balanced shard sizes.

## Verification and limits

The client driver (`client.go`) executes multi-set CSV workloads—including [cross-shard cases](https://github.com/saketh023/multi-cluster-2pc-paxos/blob/main/test_cross_shard.csv) and [2PC replication cases](https://github.com/saketh023/multi-cluster-2pc-paxos/blob/main/test_2pc_replication.csv)—flushing cluster state between sets and injecting dynamic node failures (`F(n_i)`) and recoveries (`R(n_i)`). Built-in CLI hooks (`PrintBalance`, `PrintDB`, `PrintView`, `Performance`) verify replica consistency, leader elections, and WAL rollbacks.

A configurable [SmallBank benchmark driver](https://github.com/saketh023/multi-cluster-2pc-paxos/blob/main/smallbank_benchmark.go) measures client-observed throughput and latency across tunable read/write ratios, cross-shard percentages, and hotspot skew. Availability depends on maintaining a live majority within each participating shard; losing quorum mid-2PC keeps affected account locks held until recovery completes.