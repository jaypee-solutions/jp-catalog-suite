---
type: Decision
title: Download log privacy
description: Minimal protected-file download records with configurable retention and WordPress privacy tools.
tags: [privacy, protected-files, retention]
timestamp: "2026-11-06"
sources:
  - id: adr-0019
    resource: "https://github.com/jaypee-solutions/jp-catalog-suite/blob/63b85024134241ff06c2052012420db48a0ca090/docs/adr/0019-download-log-privacy.md"
    title: "ADR 0019: Download log privacy"
---

# Overview

The Download log stores user, file, untrusted product ID and UTC timestamp only. It is opt-in, supports configurable daily retention, and exposes WordPress personal-data export/erasure plus account-deletion cleanup. The table is dropped only when uninstall deletion is enabled.[^adr-0019]

[^adr-0019]: ADR 0019: `docs/adr/0019-download-log-privacy.md`.
