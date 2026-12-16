---
type: Decision
title: Inquiry, not quote
description: Customer inquiries are distinct from the seller's Quote.
tags: [inquiry, quote-mode]
timestamp: "2026-11-06T14:30:00Z"
sources:
  - id: adr-0002
    resource: "https://github.com/jaypee-solutions/jp-catalog-suite/blob/63b85024134241ff06c2052012420db48a0ca090/docs/adr/0002-inquiry-not-quote.md"
    title: "ADR 0002: Inquiry, not quote"
---

# Overview

The customer submits an Inquiry; the seller's priced offer is a Quote. The status, metadata, and hooks use Inquiry terminology, which remains meaningful with Quote mode disabled. ADR 0022 amended the scope: the Quote is now in scope and sent from the Inquiry.[^adr-0002]

[^adr-0002]: ADR 0002: `docs/adr/0002-inquiry-not-quote.md`.
