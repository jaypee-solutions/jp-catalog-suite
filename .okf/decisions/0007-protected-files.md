---
type: Decision
title: Protected files
description: Protected uploads are delivered through an authorized plugin endpoint.
tags:
  - files
  - security
timestamp: "2026-11-06T00:00:00Z"
sources:
  - id: adr-0007
    resource: "https://github.com/jaypee-solutions/jp-catalog-suite/blob/63b85024134241ff06c2052012420db48a0ca090/docs/adr/0007-protected-files.md"
    title: "ADR 0007: Protected files"
---

# Overview

CAD attachments are stored beneath uploads in a denied subdirectory and their URLs resolve to the plugin endpoint. The endpoint uses user-and-file access decisions, supports X-Sendfile or PHP streaming up to 256 MB, and redirects attachments after they are unprotected.[^adr-0007]

[^adr-0007]: ADR 0007: `docs/adr/0007-protected-files.md`.
