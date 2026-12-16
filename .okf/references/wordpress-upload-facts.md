---
type: reference
title: WordPress upload behavior facts
description: Verified WordPress behaviors that protected-file upload routing and type checks rely on.
tags: [protected-files, wordpress]
timestamp: "2026-11-23T00:00:00Z"
sources:
  - id: core
    resource: "WordPress 7 core upload and filesystem code"
    title: "WordPress 7 core"
  - id: file-block
    resource: "WordPress 7 @wordpress/block-library File block"
    title: "WordPress File block"
---

# WordPress upload behavior facts

- `wp_upload_dir()` applies the `upload_dir` filter on every call, not only when it rebuilds its cache (`wp-includes/functions.php`, WordPress 7). State that routes one upload must therefore live until `wp_handle_upload`/`wp_handle_sideload` finishes. Resetting it in the first `upload_dir` call, including the plugin's own cache refresh, sends the file to the public directory.[^core]
- `wp_handle_upload_prefilter` runs at the start of `_wp_handle_upload`, before its `wp_upload_dir()` call; the Media Library uploader (`async-upload.php`), REST and `media_handle_upload` all pass through it. `media_handle_sideload` uses `wp_handle_sideload_prefilter`.[^core]
- `wp_check_filetype_and_ext` receives `false` as `$mimes` for ordinary uploads. Core compares the detected content type with the extension's type and drops type and extension for mismatches such as `application/octet-stream` with `model/*` or `text/plain` with `application/*` (`wp-includes/functions.php`).[^core]
- `wp-admin/includes/class-wp-filesystem-direct.php` extends `WP_Filesystem_Base` without loading it; load `class-wp-filesystem-base.php` first when using the class outside `WP_Filesystem()`.[^core]
- An upload that ends in a PHP fatal shows in the Media Library as "The web server cannot process this file" (German: "Der Webserver kann diese Datei nicht verarbeiten"), because `async-upload.php` answers HTTP 500.[^core]
- The block editor's File block calls `getFilename( media.url ).toLowerCase()` after a REST upload (`@wordpress/block-library`, WordPress 7). `getFilename()` returns `undefined` for a URL whose path has no file name, such as `/?jps_cs_file=1`; the TypeError leaves the upload snackbar on "Uploading" forever although `POST /wp/v2/media` answered 201. The URL of a protected attachment therefore needs a path that ends in a file name (`/index.php?jps_cs_file=1`).[^file-block]

[^core]: WordPress 7 core
[^file-block]: WordPress File block
