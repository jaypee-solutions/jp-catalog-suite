---
type: decision
title: Shop-wide Core tab settings
description: WooCommerce settings control the titles, order, and visibility of built-in product tabs.
timestamp: "2026-11-06T00:00:00Z"
tags:
  - woocommerce
  - product-tabs
sources:
  - id: adr-0015
    resource: "https://github.com/jaypee-solutions/jp-catalog-suite/blob/63b85024134241ff06c2052012420db48a0ca090/docs/adr/0015-core-tab-settings.md"
    title: "ADR 0015: Shop-wide Core tab settings"
---

# Overview

The settings options `jps_cs_core_tab_{description,additional_information,reviews}_{title,priority,hidden}` control WooCommerce's built-in Core tabs shop-wide. Settings are applied after Product tabs are added and preserve WooCommerce defaults when the title and priority are empty. Product tabs cannot replace Core tabs.[^adr-0015]

[^adr-0015]: ADR 0015: `docs/adr/0015-core-tab-settings.md`.
