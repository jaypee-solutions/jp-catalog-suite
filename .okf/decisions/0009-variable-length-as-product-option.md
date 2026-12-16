---
type: decision
title: Variable length as product option
description: Decision to model customer-entered length as simple product cart item data.
tags:
  - variable-length
  - decision
timestamp: "2026-11-06"
author: JayPee Solutions
sources:
  - id: adr-0009
    resource: "https://github.com/jaypee-solutions/jp-catalog-suite/blob/63b85024134241ff06c2052012420db48a0ca090/docs/adr/0009-variable-length-as-product-option.md"
    title: "ADR 0009: Variable length as product option"
---

# Variable length as product option

Variable length is implemented for simple products. WooCommerce quantity counts pieces; each piece's submitted length is validated against the resolved product configuration and retained on its cart line and order item. Store defaults are configurable, and `jps_cs_length_config` exposes the resolved values. Variation products, Store API add-to-cart, and price-per-unit calculation are excluded from this phase.[^adr-0009]

The corresponding ADR is `docs/adr/0009-variable-length-as-product-option.md`.

[^adr-0009]: ADR 0009: `docs/adr/0009-variable-length-as-product-option.md`.
