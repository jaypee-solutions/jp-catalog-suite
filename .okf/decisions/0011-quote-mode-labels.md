---
type: decision
title: Quote-mode customer labels
description: Configurable translated inquiry labels for customer-facing WooCommerce surfaces.
tags: [quote-mode, labels, checkout]
timestamp: "2026-11-06T14:40:00Z"
sources:
  - id: adr-0011
    resource: "https://github.com/jaypee-solutions/jp-catalog-suite/blob/63b85024134241ff06c2052012420db48a0ca090/docs/adr/0011-quote-mode-labels.md"
    title: "ADR 0011: Quote-mode customer labels"
---

# Decision

Quote mode uses translated defaults for Inquiry basket, Add to inquiry, Continue to inquiry, and Send inquiry. WooCommerce settings override each label when non-empty. The `jps_cs_quote_labels` filter adjusts the resulting map. Cart and checkout page titles remain administrator-managed WordPress page titles.[^adr-0011]

[^adr-0011]: ADR 0011: `docs/adr/0011-quote-mode-labels.md`.
