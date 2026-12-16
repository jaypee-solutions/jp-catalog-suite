---
type: decision
title: Access content caching
description: Logged-in access variants bypass page caches; guests receive one public variant.
timestamp: "2026-11-06T00:00:00Z"
tags:
  - access
  - caching
sources:
  - id: adr-0008
    resource: "https://github.com/jaypee-solutions/jp-catalog-suite/blob/63b85024134241ff06c2052012420db48a0ca090/docs/adr/0008-caching.md"
    title: "ADR 0008: Access content caching"
---

# Overview

The Access block can render a different product-tab variant for authorized visitors. Logged-in requests that render protected content receive `DONOTCACHEPAGE` and WordPress no-cache headers. Guests always receive the same public variant. Reverse proxies must pass WordPress-authenticated requests to avoid sharing cached variants.[^adr-0008]

[^adr-0008]: ADR 0008: `docs/adr/0008-caching.md`.
