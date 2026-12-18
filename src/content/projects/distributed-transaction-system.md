---
title: Distributed Transaction Processing System
summary: A sharded transaction processing system with Multi-Paxos replication within shards and two-phase commit across shards.
categories: [Distributed systems]
stack: [Go, gRPC, Multi-Paxos, Two-phase commit]
repositoryUrl: https://github.com/saketh023/multi-cluster-2pc-paxos
order: 1
flagship: true
figure: transaction
---

## Problem

A transfer between accounts on different shards needs a single outcome even though each shard keeps its own replicated state. This graduate distributed systems project explores the difference between agreeing on operations within a shard and coordinating one operation across shards.

## Architecture and trade-offs

The Go implementation exchanges requests over gRPC. Each shard uses Multi-Paxos to agree on operations. For a cross-shard transfer, the coordinator prepares the transaction with the participating shard and then sends the commit or abort decision. The implementation records prepare and commit operations through the shard’s consensus path.

Sharding lets independent account groups process local transfers without cross-shard coordination. A transfer that spans shards adds messages and can hold account locks while the decision is pending. The repository also includes a resharding component that changes account placement to reduce cross-shard work.

## Verification and limits

The [cross-shard test cases](https://github.com/saketh023/multi-cluster-2pc-paxos/blob/main/test_cross_shard.csv) and [replication cases](https://github.com/saketh023/multi-cluster-2pc-paxos/blob/main/test_2pc_replication.csv) provide concrete inputs for inspecting the transaction flow. The [SmallBank workload driver](https://github.com/saketh023/multi-cluster-2pc-paxos/blob/main/smallbank_benchmark.go) is available for exercising the system. Availability and data loss depend on the failure scenario and the recovery behavior of the participating shards.
