---
type: Decision
title: Inquiries without gateway
description: Inquiry checkout and status transitions require no payment gateway.
tags: [inquiry, checkout]
timestamp: "2026-11-06T14:30:00Z"
sources:
  - id: adr-0003
    resource: "https://github.com/jaypee-solutions/jp-catalog-suite/blob/63b85024134241ff06c2052012420db48a0ca090/docs/adr/0003-inquiries-without-gateway.md"
    title: "ADR 0003: Inquiries without gateway"
---

# Overview

Quote mode removes payment requirements. A pending, marked order transitions to `jps-inquiry` before payment-completion processing, leaving paid date and stock unchanged. Core Inquiry status registration and Analytics exclusion are independent of the module toggle. ADR 0022 adds the `jps-quote` status with the same independence.[^adr-0003]

[^adr-0003]: ADR 0003: `docs/adr/0003-inquiries-without-gateway.md`.
