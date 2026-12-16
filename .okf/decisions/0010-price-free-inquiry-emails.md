---
type: Decision
title: Price-free Inquiry emails
description: Two WooCommerce notifications deliver price-free details when an Inquiry is received.
tags: [email, inquiry]
timestamp: "2026-11-06T00:00:00Z"
sources:
  - id: adr-0010
    resource: "https://github.com/jaypee-solutions/jp-catalog-suite/blob/63b85024134241ff06c2052012420db48a0ca090/docs/adr/0010-price-free-inquiry-emails.md"
    title: "ADR 0010: Price-free Inquiry emails"
---

# Overview

The New inquiry and Inquiry confirmation emails trigger on the pending-to-Inquiry transition. Dedicated HTML and plain templates show products, SKU, quantity, item details, the customer message and customer details without prices. WooCommerce settings control recipients and enabled state; uninstall removes both settings.[^adr-0010]

[^adr-0010]: ADR 0010: `docs/adr/0010-price-free-inquiry-emails.md`.
