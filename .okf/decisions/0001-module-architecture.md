---
type: Decision
title: Module architecture
description: The plugin uses a central registry and WooCommerce-owned settings for toggleable modules.
tags: [architecture, modules, woocommerce]
timestamp: "2026-11-06T00:00:00Z"
sources:
  - id: adr-0001
    resource: "https://github.com/jaypee-solutions/jp-catalog-suite/blob/63b85024134241ff06c2052012420db48a0ca090/docs/adr/0001-module-architecture.md"
    title: "ADR 0001: Module architecture"
---

# Overview

The foundation keeps module classes in flat explicitly required includes, centralizes module activation and canonical IDs, and delegates settings persistence to WooCommerce. The text domain matches the plugin slug, front-end assets require no build, and the inherited Updates class retains its own token option.[^adr-0001]

[^adr-0001]: ADR 0001: `docs/adr/0001-module-architecture.md`.
