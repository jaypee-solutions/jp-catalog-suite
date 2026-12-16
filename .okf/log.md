# Catalog Suite knowledge log

## 2026-12-16
* **OKF 0.3**: Updated bundle metadata and indexes, recorded sources and converted citation lists to named footnotes.

## 2026-12-08
* **Admin email recipient**: New inquiry and Quote accepted emails load the saved Recipient(s) in the constructor, so the email settings overview shows it.

## 2026-11-25
* **Address setting**: Recorded ADR 0030: Quote mode Address setting applies to billing fields only; the second address line is never required; Blocks checkout needs no shipping handling because quote mode disables shipping.

## 2026-11-24
* **Length loop button**: Recorded ADR 0029: listing button keeps WooCommerce markup; only simple length products relabelled to Choose length, variable ones keep Select options.

## 2026-11-16
* **Mini-cart label**: WooCommerce 11.3 renamed the mini-cart button to "Checkout"; Quote mode now sets the button block label through `render_block_data`.
* **STL uploads**: Recorded ADR 0026: STL and other common 3D formats join the default CAD types and the upload type override now runs when core passes no MIME list.
* **Protected file storage**: Recorded ADR 0027: protected files stay in the Media Library; a custom file manager is deferred until per-file permissions, versioning or resumable uploads are needed.
* **Quote mode wording**: Recorded ADR 0028: the cart noun is replaced in all storefront WooCommerce strings, and variable products get the Add to inquiry button.
* **Upload routing**: Protected-file routing now lasts until the upload finishes; real Media Library uploads of STL and STEP failed with a fatal before. Recorded the WordPress upload facts.
* **3D types on existing sites**: A one-time upgrade appends the added 3D types to saved file type settings; documented in ADR 0026.
* **Editor upload**: Protected attachment URLs now end in `index.php`, because the block editor File block crashed on a bare home URL and the upload never finished.
* **File block guard**: The core File block of a protected file now hides its link and button from visitors without access (`render_block_core/file`).

## 2026-11-13
* **Length field**: Recorded ADR 0025: length input as a variations-table row, select-matching style, live native validation with server-formatted messages.

## 2026-11-06
* **Creation**: Established the OKF bundle with the module architecture decision and WooCommerce source reference.
* **Variable length**: Recorded ADR 0009 for simple-product length configuration and cart/order data.
* **Inquiry intake**: Added quote-mode inquiry processing, the core Inquiry status, and Analytics exclusion.
* **Global product tabs**: Added the block-editor tab post type, category-scoped resolution, and restricted REST access.
* **E2E isolation**: Documented Germanized onboarding, cart-line assertions, and persistent order isolation.
* **Variable-length variations**: Recorded ADR 0013 for inheritable variation-specific limits and server validation.
* **Product tab overrides**: Added product-scoped tabs, replacement, per-product hiding, and canonical-ID comparisons.
* **Quote-mode labels**: Added configurable translated inquiry wording across PHP and WooCommerce Blocks.
* **Inquiry emails**: Added configurable price-free New inquiry and Inquiry confirmation emails.
* **Inquiry checkout fields**: Added configurable Company, Phone, Address, and Message settings for inquiry checkout.
* **Core tab settings**: Added shop-wide Core tab title, priority, and visibility controls.
* **Price hiding**: Added quote-mode product-price suppression and Inquiry price-free customer views with the Store API limitation.
* **Variable length**: Added Store API request capture, validation and cart-line preservation.
* **Germanized integration**: Recorded ADR 0005; suppress Germanized shopmarks and non-kept legal checkboxes only during Quote mode.
* **Germanized privacy checkbox**: The built-in privacy checkbox is registration-only by default and requires account creation when rendered at checkout.
* **Access block**: Added audience-specific tab content, registration notices, and logged-in cache bypass guidance.
* **Price per length unit**: Added opt-in product pricing based on cart-item length, preserving Quote mode price hiding.
* **Protected files**: Added ADR 0007 for denied uploads storage, access-controlled delivery, and host configuration requirements.
* **Download log privacy**: Added opt-in file-download records with retention, personal-data tools, and account-deletion cleanup.
* **Security hardening**: Recorded ADR 0020 for module-independent protected-file and privacy behavior, MIME controls, non-overwriting moves, REST redaction, and corrected access/length APIs.
* **Release documentation**: Added the cross-module test matrix, hosting requirements, complete decision index, and release checklist.
* **Persisted names and Quote mode ownership**: Recorded ADR 0021 for canonical persisted names, hidden-tab IDs, and Quote-mode-owned intake behavior.
* **Tabs managed on owners**: Recorded ADR 0023: single owner per tab, management on product/category/settings screens via a block-editor dialog, split migration, owner-bound deletion.
* **Variation tabs**: Recorded ADR 0024: `variations` scope, management in the variation panel, client-side show/replace on variation selection.
