---
type: decision
title: Variable-length variation overrides
description: Optional variation limits inherit from the variable product and are validated on the server.
tags: [variable-length, variations]
timestamp: "2026-11-06T00:00:00Z"
sources:
  - id: adr-0013
    resource: "https://github.com/jaypee-solutions/jp-catalog-suite/blob/63b85024134241ff06c2052012420db48a0ca090/docs/adr/0013-variable-length-variation-overrides.md"
    title: "ADR 0013: Variable-length variation overrides"
---

# Variable-length variation overrides

## Context

Variable products enable Variable length on the parent, while each variation can narrow minimum, maximum, step, and default length.[^adr-0013]

## Decision

Store only explicit variation overrides; empty values inherit from the parent configuration. Expose resolved variation limits through WooCommerce's available-variation payload, update/reset the product input as variation selection changes, and validate the submitted length using the chosen variation on the server.[^adr-0013]

## Consequences

Units and enablement continue to come from the parent. Store API add-to-cart and price-per-length behavior remain outside this change.[^adr-0013]

## Related

- [Variable length decision](0009-variable-length-as-product-option.md)

[^adr-0013]: ADR 0013: `docs/adr/0013-variable-length-variation-overrides.md`.
