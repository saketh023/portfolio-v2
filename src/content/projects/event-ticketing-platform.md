---
title: Event Ticketing Platform
summary: An event management and ticket booking application with role-based workflows and QR ticket validation.
categories: [Full stack]
stack: [Java, Spring Boot, React, PostgreSQL]
repositoryUrl: https://github.com/saketh023/event-ticket-platform
order: 3
screenshot:
  src: ../../assets/ticketing-organizer.webp
  alt: Organizer landing page with Create an Event and Browse Events buttons
  caption: Organizer landing page excerpt from the locally running frontend.
---

## Problem

Event publishing, ticket booking and admission each require different permissions. The application brings those workflows together and makes ticket inventory and validation rules explicit.

## Architecture and trade-offs

Organizers publish events and configure ticket types. Attendees browse published events and access QR tickets after booking. Staff validate a QR code or enter the ticket ID. React communicates with a Spring Boot API, Keycloak manages identity and PostgreSQL stores event and ticket data.

The repository applies a pessimistic database lock to the ticket type during purchase. This serializes competing writes to the same inventory row, so the availability check and ticket creation can run in one transaction. Bookings for a popular ticket type can also spend time waiting for that lock. The validation service checks prior successful scans before recording a new result.

## Verification and limits

The [repository setup](https://github.com/saketh023/event-ticket-platform#local-development) provides local PostgreSQL and Keycloak services and instructions for the three roles. The checked-in backend smoke test loads the Spring application context. That scope leaves concurrent purchases and simultaneous scans as separate scenarios to exercise. The booking flow models allocation and validation. Payment processing is outside the scope described here.
