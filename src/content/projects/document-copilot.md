---
title: Document Copilot
summary: An assistant for SEC filings that combines keyword and vector retrieval to answer questions with source citations.
categories: [Applied AI, Full stack]
stack: [Python, FastAPI, React, pgvector]
repositoryUrl: https://github.com/saketh023/document-copilot
order: 2
flagship: true
figure: retrieval
---

## Problem

Company filings contain the evidence for many research questions, but locating the right passages across annual and quarterly reports can take time. Document Copilot lets users ask questions about SEC filings and inspect the passages cited in an answer.

## Retrieval and citations

A React interface uses a FastAPI backend. The retrieval layer searches PostgreSQL with full-text and vector queries. It combines their rankings with reciprocal rank fusion and fetches surrounding chunks to give the model more context. Keyword search helps with exact phrases and names, while vector search can surface passages that use different wording.

The chat layer checks whether cited quotations match passages returned by search. If the evidence is insufficient, it can return an answer that reflects that limitation. Matching a quotation confirms its provenance. Evaluating whether it supports the whole answer requires a separate check.

## Verification and limits

The repository includes [retrieval tests](https://github.com/saketh023/document-copilot/tree/main/backend/tests/retrieval) for ranking and retrieval and [grounding tests](https://github.com/saketh023/document-copilot/blob/main/backend/tests/chat/test_grounding.py) for altered quotations, missing evidence and citation numbering. The app is a project prototype. These tests cover specific behaviors, and answer quality depends on the available filings and retrieved evidence.
