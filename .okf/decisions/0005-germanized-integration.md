---
type: decision
title: Germanized integration
description: Suppress Germanized legal notices and checkout checkboxes only during Quote mode.
timestamp: "2026-11-06T00:00:00Z"
tags:
  - germanized
  - quote-mode
sources:
  - id: adr-0005
    resource: "https://github.com/jaypee-solutions/jp-catalog-suite/blob/63b85024134241ff06c2052012420db48a0ca090/docs/adr/0005-germanized-integration.md"
    title: "ADR 0005: Germanized integration"
  - id: germanized
    resource: "Installed Germanized 4.1.6 source"
    title: "Germanized 4.1.6"
  - id: fixture
    resource: "https://github.com/jaypee-solutions/jp-catalog-suite/blob/63b85024134241ff06c2052012420db48a0ca090/tests/e2e/germanized.spec.ts"
    title: "Germanized checkout fixture"
---

# Germanized integration

## Context

Germanized renders legal shopmarks across shopping and order views and registers checkout legal checkboxes. Quote mode must suppress those notices without disabling Germanized outside the Inquiry flow or removing the privacy checkbox by default.[^adr-0005]

## Decision

Initialize compatibility only when `WooCommerce_Germanized` exists. When Quote mode is active, remove checkboxes registered through `woocommerce_gzd_registered_legal_checkboxes` except IDs in `jps_cs_germanized_kept_checkboxes` (default `privacy`). At `wp` priority `PHP_INT_MAX`, remove shopmarks from the eight verified Germanized location accessors. No display-option or button-text fallback is used unless end-to-end checks show that the primary integration fails.[^adr-0005][^germanized]

German Market is unsupported. Integrations should use `jps_cs_inquiry_created` and `jps_cs_quote_mode_active`.[^adr-0005]

## Consequences

Germanized changes to its class, action, accessors, or `Shopmark::remove()` may require updating this adapter. Suppression is limited to active Germanized and Quote mode.[^adr-0005]

The built-in privacy checkbox is registration-only by default and is hidden from checkout unless account creation is active; the E2E fixture enables its checkout location and registration. This does not add a Catalog Suite option.[^germanized][^fixture]

[^adr-0005]: ADR 0005: `docs/adr/0005-germanized-integration.md`.
[^germanized]: Installed Germanized 4.1.6 source: `includes/class-wc-gzd-legal-checkbox-manager.php`, `includes/wc-gzd-core-functions.php`, and `src/Shopmark.php`.
[^fixture]: Germanized checkout fixture
