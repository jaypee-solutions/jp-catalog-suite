---
type: reference
title: Tab editor dialog integration facts
description: Verified WordPress and WooCommerce behaviors the tab management dialog relies on.
tags: [product-tabs, admin-ui, woocommerce]
timestamp: "2026-11-10T00:00:00Z"
sources:
  - id: tabs
    resource: "https://github.com/jaypee-solutions/jp-catalog-suite/blob/63b85024134241ff06c2052012420db48a0ca090/includes/class-product-tabs.php"
    title: "includes/class-product-tabs.php"
  - id: dialog
    resource: "https://github.com/jaypee-solutions/jp-catalog-suite/blob/63b85024134241ff06c2052012420db48a0ca090/assets/js/tab-editor-embed.js"
    title: "assets/js/tab-editor-embed.js"
  - id: admin
    resource: "https://github.com/jaypee-solutions/jp-catalog-suite/blob/63b85024134241ff06c2052012420db48a0ca090/includes/class-tab-admin.php"
    title: "includes/class-tab-admin.php"
  - id: tests
    resource: "https://github.com/jaypee-solutions/jp-catalog-suite/blob/63b85024134241ff06c2052012420db48a0ca090/tests/integration/test-product-tabs.php"
    title: "tests/integration/test-product-tabs.php"
  - id: migration
    resource: "https://github.com/jaypee-solutions/jp-catalog-suite/blob/63b85024134241ff06c2052012420db48a0ca090/includes/class-tab-migration.php"
    title: "includes/class-tab-migration.php"
  - id: settings
    resource: "WooCommerce WC_Admin_Settings rendering and saving of settings fields"
    title: "WooCommerce admin settings"
---

# Tab editor dialog integration facts

- `WC_Admin_Settings::save_fields` skips settings entries with `'is_option' => false`; the shop-wide tab list field (`jps_cs_tab_list`) uses that so saving the page creates no option.[^settings][^tabs]
- A custom settings `type` renders through `do_action( 'woocommerce_admin_field_' . $type, $value )`.[^settings][^admin]
- The block editor runs `editor.savePost` actions (via `doActionAsync`) after the edit-post metabox save at priority 10; the embed script hooks priority 20 and posts `jps-cs-tab-saved` to the parent window.[^dialog]
- `jps_cs_tab` keeps `show_ui => true` with `show_in_menu => false`: `post.php`/`post-new.php` must stay reachable for the iframe.[^tabs]
- `default_title`/`default_content` receive the created auto-draft; the "Replace" link prefills from the replaced tab through them.[^admin]
- Firing `admin_init` in integration tests also runs core's `wp_admin_headers` and privacy-policy registration; tests detach the former and expect the incorrect-usage notice of the latter.[^tests]
- Inserting copies in the migration must bypass kses (`kses_remove_filters()` / `kses_init()`), otherwise copies made without an `unfiltered_html` user lose block markup.[^migration]

Decision: [ADR 0023](../decisions/0023-tabs-managed-on-owners.md).

[^tabs]: includes/class-product-tabs.php
[^dialog]: assets/js/tab-editor-embed.js
[^admin]: includes/class-tab-admin.php
[^tests]: tests/integration/test-product-tabs.php
[^migration]: includes/class-tab-migration.php
[^settings]: WooCommerce admin settings
