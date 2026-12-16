---
type: Reference
title: E2E environment isolation
description: CI-specific fixture behavior and reliable E2E assertions for wp-env.
tags: [testing, e2e, wp-env]
timestamp: "2026-11-06T00:00:00Z"
sources:
  - id: seed
    resource: "https://github.com/jaypee-solutions/jp-catalog-suite/blob/63b85024134241ff06c2052012420db48a0ca090/tests/seed.php"
    title: "E2E site fixtures"
  - id: length
    resource: "https://github.com/jaypee-solutions/jp-catalog-suite/blob/63b85024134241ff06c2052012420db48a0ca090/tests/e2e/length.spec.ts"
    title: "Length cart and order assertions"
  - id: options
    resource: "https://github.com/jaypee-solutions/jp-catalog-suite/blob/63b85024134241ff06c2052012420db48a0ca090/tests/e2e/support/options.ts"
    title: "WooCommerce option restoration"
---

# wp-env CI fixtures

- Germanized's activation-time `_wc_gzd_setup_wizard_redirect` transient sends admin requests to its setup wizard; clear that transient for E2E so admin assertions work while preserving its checkout-specific terms and cancellation-policy behavior.[^seed]
- Variable-length cart data is rendered on the cart line item, not on the product page after add-to-cart. Assert the consumer-visible value on the cart.[^length]
- E2E orders persist across suite runs. Use a per-run customer identifier and assert against that order instead of assuming the newest order is the first row.[^length]
- E2E specs that change WooCommerce options should restore the previous values even when assertions fail.[^options]

[^seed]: E2E site fixtures
[^length]: Length cart and order assertions
[^options]: WooCommerce option restoration
