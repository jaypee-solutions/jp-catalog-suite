---
type: decision
title: Inquiry checkout fields
description: Configurable inquiry checkout details in classic and Blocks checkout.
tags: [checkout, inquiry]
timestamp: "2026-11-06T00:00:00Z"
sources:
  - id: adr-0014
    resource: "https://github.com/jaypee-solutions/jp-catalog-suite/blob/63b85024134241ff06c2052012420db48a0ca090/docs/adr/0014-inquiry-checkout-fields.md"
    title: "ADR 0014: Inquiry checkout fields"
---

# Inquiry checkout fields

## Context
Inquiry checkout needs configurable customer details across WooCommerce's classic and Blocks checkouts without changing the required identity fields.[^adr-0014]

## Decision
Store Company, Phone, Address, and Message preferences as WooCommerce options. Use checkout field filters for classic checkout and country-locale field metadata for both checkout implementations. Keep name and email required. Blocks order notes remain controlled by the Checkout block configuration.[^adr-0014]

## Consequences
Admins can select optional, required, or hidden for Company and Phone, and hidden, optional, or required for Address. Blocks cannot hide Country and cannot require order notes. Classic checkout removes hidden address fields.[^adr-0014]

[^adr-0014]: ADR 0014: `docs/adr/0014-inquiry-checkout-fields.md`.
