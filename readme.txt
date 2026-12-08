=== JayPee Solutions Catalog Suite for WooCommerce ===
Contributors: jaypeesolutions
Requires at least: 6.4
Tested up to: 7.1
Requires PHP: 8.0
Stable tag: 0.5.8
License: GPL-2.0-or-later
License URI: https://www.gnu.org/licenses/gpl-2.0.html
WC requires at least: 8.0

JayPee Solutions Catalog Suite for WooCommerce is a WordPress plugin.

== Description ==

The suite adds price-free Inquiries, priced Quotes, configurable checkout fields and emails, global and product-specific tabs, protected content/files with access controls, variable-length products and optional length-based pricing. Administrators configure modules at WooCommerce → Settings → Catalog Suite.

== Installation ==

1. Upload the plugin ZIP under Plugins → Add New → Upload Plugin.
2. Activate the plugin.
3. WooCommerce must be active; the plugin stays dormant without it.

== Changelog ==

= 0.5.8 =
* Fix: Emails: WooCommerce → Settings → E-Mails showed the site administrator address for "New inquiry" and "Quote accepted" even after a custom Recipient(s) was saved.

= 0.5.7 =
* Development tooling updated to wp-plugin-template v1.8.0 (copier update): the justfile imports an optional justfile.project, where the plugin's own recipes (just adr-new, just adr-sync) now live.
* Development tooling updated from wp-plugin-template v1.4.0 to v1.7.0 (copier update): just recipes and release scripts, scripts/verify-release-zip.sh with scripts/release-paths.txt / scripts/release-dev-only.txt (the release ZIP is checked against the checkout in CI and the release workflow), extended scripts/check-version.sh, two more lint checks (check-ignored-sources.sh, check-code-rules.sh), wp-env ports derived from the plugin slug (8800–8899; linked worktrees keep 8900–8999), core language packs for de_DE installed in wp-env, loginAs()/probe() E2E helpers, a weekly CI run, and the template's reviewer rules and agent docs.
* wp-env raises the WordPress memory limit to 512M (.wp-env.json).
* The integration test bootstrap loads Germanized's WC_GZD_Product class: Germanized 4.2.1 hooks it in wc-gzd-product-functions.php while its autoloader looks for a file that does not exist, which made 40 integration tests fail with "class WC_GZD_Product not found".
* Fix: Variable length: length-enabled simple products showed an unstyled underlined link "Choose length" in product listings and the Product Button block.
* Fix: Quote mode: with the address field set to "required", the second address line (Adresszusatz) became mandatory too, blocking saving addresses in My Account and checkout.
* Fix: Quote mode: the Address setting also changed the shipping address in My Account and the classic checkout.

= 0.5.6 =
* Fix: the download button of a protected file in a File block names the file in the browser's save dialog instead of "index.php".

= 0.5.5 =
* Fix: the core File block of a protected file shows its link and download button only to visitors with access; everyone else sees the file name and "login required".

= 0.5.4 =
* Fix: uploading a protected file (STL, STEP, ...) in the block editor completes instead of staying on "Uploading".

= 0.5.3 =
* Fix: sites that saved the Protected files settings before the 3D formats existed can upload STL and the other 3D formats; the missing types are added to the saved settings once.

= 0.5.2 =
* Fix: protected files (STL, STEP, DXF and the other 3D formats) upload in the Media Library again instead of failing with "The web server cannot process this file".

= 0.5.1 =
* Fix: Quote mode leaves no cart wording on the storefront. Variable products get the Add to inquiry button, and other WooCommerce texts that say cart or Warenkorb use the Inquiry basket label.

= 0.5.0 =
* Variable length: the length field validates while typing with an inline message, looks like the variation select, and sits in the variations table on variable products.
* Protected files: STL, OBJ, 3MF, PLY, glTF, FBX, Collada, IGES and 3DS are allowed and protected by default on new installs; existing sites add the extensions in the settings.
* Fix: STL and other configured CAD types are no longer rejected on upload.
* Fix: the Quote mode label on the mini-cart checkout button works with WooCommerce 11.3.

= 0.4.1 =
* Fix: the Variable length settings are reachable on variable products when WooCommerce hides the General tab.

= 0.4.0 =
* Variation tabs: variations own tabs, shown while the variation is selected and optionally replacing a parent tab.

= 0.3.0 =
* Quotes: send a priced Quote from an Inquiry; customers accept it in My Account.
* Product tabs are managed on the product, category and settings screens.
* Inquiry confirmation page uses Inquiry wording.
* Variable length: default minimum and maximum are validated as a pair.
* User guide with a tutorial for every feature.

= 0.2.0 =
* Quote mode with price-free Inquiries, emails and configurable checkout fields.
* Global and product-specific tabs, core tab controls, protected content and files, opt-in download log.
* Variable-length products with variation overrides, Store API support and optional length-based pricing.
* Germanized compatibility.

= 0.1.0 =
* Initial release.
