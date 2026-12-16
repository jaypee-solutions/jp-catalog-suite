# Decisions

* [Module architecture](0001-module-architecture.md) - The plugin uses a central registry and WooCommerce-owned settings for toggleable modules.
* [Inquiry, not quote](0002-inquiry-not-quote.md) - Customer inquiries are distinct from the seller's Quote.
* [Inquiries without gateway](0003-inquiries-without-gateway.md) - Inquiry checkout and status transitions require no payment gateway.
* [Price hiding and Blocks compatibility](0004-price-hiding-and-blocks-compatibility.md) - Customer-facing price suppression spans WooCommerce templates and Blocks while inquiry price views remain toggle-independent.
* [Germanized integration](0005-germanized-integration.md) - Suppress Germanized legal notices and checkout checkboxes only during Quote mode.
* [Tabs as block-editor CPT with access block](0006-tabs-as-block-editor-cpt.md) - Global product tabs use a block-editor custom post type with category scope and priority.
* [Protected files](0007-protected-files.md) - Protected uploads are delivered through an authorized plugin endpoint.
* [Access content caching](0008-caching.md) - Logged-in access variants bypass page caches; guests receive one public variant.
* [Variable length as product option](0009-variable-length-as-product-option.md) - Decision to model customer-entered length as simple product cart item data.
* [Price-free Inquiry emails](0010-price-free-inquiry-emails.md) - Two WooCommerce notifications deliver price-free details when an Inquiry is received.
* [Quote-mode customer labels](0011-quote-mode-labels.md) - Configurable translated inquiry labels for customer-facing WooCommerce surfaces.
* [Product-specific tabs replace and hide global tabs](0012-product-tab-overrides.md) - Product tabs can replace global tabs or hide global tabs on individual products.
* [Variable-length variation overrides](0013-variable-length-variation-overrides.md) - Optional variation limits inherit from the variable product and are validated on the server.
* [Inquiry checkout fields](0014-inquiry-checkout-fields.md) - Configurable inquiry checkout details in classic and Blocks checkout.
* [Shop-wide Core tab settings](0015-core-tab-settings.md) - WooCommerce settings control the titles, order, and visibility of built-in product tabs.
* [Variable length through the Store API](0016-variable-length-store-api.md) - Store API add-item requests carry validated customer-entered lengths into cart item data.
* [Price per length unit](0018-price-per-length-unit.md) - Opt-in pricing based on each cart item's customer-entered length.
* [Download log privacy](0019-download-log-privacy.md) - Minimal protected-file download records with configurable retention and WordPress privacy tools.
* [Protected-file lifecycle and API hardening](0020-security-hardening.md) - Hardens protected-file storage and delivery, access hooks, privacy logging, and length validation.
* [Persisted names and Quote mode ownership](0021-persisted-names-and-quote-mode-gating.md) - Canonical persisted names, hidden-tab metadata, and Quote module lifecycle ownership.
* [Quotes from Inquiries](0022-quotes-from-inquiries.md) - Shop manager sends a priced Quote from an Inquiry; the customer accepts it in My Account.
* [Tabs managed on their owners](0023-tabs-managed-on-owners.md) - Single-owner tabs managed on product, category and settings screens through a block-editor dialog.
* [Variation tabs](0024-variation-tabs.md) - Variations own tabs, managed in the variation panel and shown (or replacing a parent tab) while the variation is selected.
* [Length field in the variations table](0025-length-field-in-variations-table.md) - Length input becomes a row of the variations table on variable products, styled like the variation select, with live inline validation.
* [STL uploads and the core type check](0026-stl-and-core-type-check.md) - STL and other common 3D formats join the default CAD types, and the upload type override now applies when core passes no MIME list.
* [Protected files stay in the Media Library](0027-protected-files-stay-in-the-media-library.md) - Protected CAD files remain attachments; a custom file manager is rejected at this scale, with revisit triggers and hardening options.
* [Quote mode renames the cart noun](0028-quote-mode-renames-the-cart-noun.md) - Quote mode replaces the cart noun in all storefront WooCommerce strings, PHP and block JavaScript, and relabels the variable product button.
* [Length loop button keeps WooCommerce markup](0029-length-loop-button-keeps-woocommerce-markup.md) - Listing buttons of length-enabled products keep WooCommerce markup; simple products read Choose length, variable products keep Select options.
* [Quote mode address setting is billing-only](0030-quote-mode-address-setting-is-billing-only.md) - The Quote mode Address setting applies to billing fields only; the second address line is never required and shipping addresses stay untouched.
