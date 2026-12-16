---
type: Reference
title: WooCommerce 11.2.2 source facts
description: Verified WooCommerce source locations used by the Catalog Suite design.
tags: [woocommerce, source]
timestamp: "2026-11-06T00:00:00Z"
sources:
  - id: wc-1122
    resource: "WooCommerce 11.2.2 source"
    title: "WooCommerce 11.2.2"
  - id: wc-1130
    resource: "WooCommerce 11.3.0 src/Blocks/BlockTypes/MiniCartCheckoutButtonBlock.php"
    title: "WooCommerce 11.3.0 mini-cart checkout button"
  - id: env
    resource: "https://github.com/jaypee-solutions/jp-catalog-suite/blob/63b85024134241ff06c2052012420db48a0ca090/.wp-env.json"
    title: "wp-env plugin versions"
  - id: wc-1131
    resource: "WooCommerce 11.3.1 includes/admin/settings/class-wc-settings-emails.php and WC_Email_New_Order"
    title: "WooCommerce 11.3.1 email settings and new order email"
---

# Verified in WC 11.2.2

- `src/StoreApi/Routes/V1/Checkout.php:686` sets `pending` before `payment_complete()`, so both checkouts transition pending to `jps-inquiry`.[^wc-1122]
- `src/Internal/Admin/Orders/ListTable.php:575-586` and `includes/admin/list-tables/class-wc-admin-list-table-orders.php:646-655` list only registered statuses; My Account orders queries do the same by default.[^wc-1122]
- `src/StoreApi/Schemas/V1/ProductSchema.php:952-972` has no filter for Store API prices.[^wc-1122]
- `src/StoreApi/Utilities/CartController.php:337-345,1232-1237` applies `woocommerce_add_to_cart_validation` and `woocommerce_add_cart_item_data`; `src/StoreApi/Routes/V1/CartAddItem.php:116-127` passes `( $data, $request )` to `woocommerce_store_api_add_to_cart_data`.[^wc-1122]
- `src/Blocks/BlockTypes/MiniCart.php` has no `integration_registry_identifier`.[^wc-1122]
- Analytics reads `woocommerce_excluded_report_order_statuses` through `get_option( …, [ 'pending', 'failed', 'cancelled' ] )` (`src/Admin/API/Reports/DataStore.php:812`). A store that never saved the setting has no row, and core then applies only `default_option_{name}`, never `option_{name}`; filter both. `woocommerce_analytics_settings_default_excluded_order_statuses` does not exist.[^wc-1122]
- `WC_Order::is_editable()` allows only pending, on-hold and auto-draft and passes the result through `wc_order_is_editable` (`includes/class-wc-order.php:1717`).[^wc-1122]
- `woocommerce_process_shop_order_meta` runs items at 10, downloads at 30, order data at 40 and order actions at 50 (`src/Internal/Admin/Orders/Edit.php:104-107`); a priority between 40 and 50 sees saved data before the order action runs.[^wc-1122]
- `woocommerce_order_actions` receives the order as second argument; an `on-hold` status reduces stock through `wc_maybe_reduce_stock_levels` (`includes/wc-stock-functions.php:127`).[^wc-1122]
- The mini-cart footer button renders `__( 'Go to checkout', 'woocommerce' )` in WC 11.2.2 and `__( 'Checkout', 'woocommerce' )` in WC 11.3.0 (`src/Blocks/BlockTypes/MiniCartCheckoutButtonBlock.php`), unless the block's `checkoutButtonLabel` attribute is set. CI installs `latest-stable`, so a newer WooCommerce reaches CI before local caches; `render_block_data` can set the attribute.[^wc-1122][^wc-1130][^env]
- `templates/single-product/add-to-cart/variable.php` has no hook inside `<table class="variations">`; only `woocommerce_after_variations_table` fires after `</table>`, so an extra row must be added client-side.[^wc-1122]
- The variation select is styled by the blocktheme rule `.woocommerce table.variations tr td select{height:3em;padding:.9em 1.1em;font-size:var(--wp--preset--font-size--small)}` plus `min-width:75%;max-width:100%;margin-right:1em` and a `background` shorthand (transparent background); the border is the UA default.[^wc-1122]
- `WC_Settings_Emails` renders the Recipient column with `$email->get_recipient()` on the untriggered instance (`includes/admin/settings/class-wc-settings-emails.php:516`, WC 11.3.1); custom `WC_Email` classes must assign `recipient` from `get_option( 'recipient', … )` in the constructor after `parent::__construct()`, as `WC_Email_New_Order` does, not only in `trigger()`.[^wc-1131]

[^wc-1122]: Paths and line numbers are from the WooCommerce 11.2.2 source reviewed during design.
[^wc-1130]: WooCommerce 11.3.0 mini-cart checkout button
[^env]: wp-env plugin versions
[^wc-1131]: WooCommerce 11.3.1 email settings and new order email
