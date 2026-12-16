import { test, expect } from './support/fixtures';
import { wpCli } from './support/wp-cli';

test( 'Germanized keeps quote-mode product and checkout views price- and checkbox-clean', async ( { page, options } ) => {
	const activePlugins = wpCli( 'plugin', 'list', '--status=active', '--field=name' ).split( /\r?\n/ );
	const hadGermanized = activePlugins.includes( 'woocommerce-germanized.latest-stable' );
	let fixtureId: string | undefined;
	const oldCheckboxSettings = wpCli( 'eval', 'echo base64_encode( wp_json_encode( get_option( "woocommerce_gzd_legal_checkboxes_settings", null ) ) );' );
	try {
		wpCli( 'plugin', 'activate', 'woocommerce-germanized.latest-stable' );
		options.set( 'woocommerce_coming_soon', 'no' );
		options.set( 'jps_cs_module_quote', 'no' );
		options.set( 'woocommerce_enable_guest_checkout', 'no' );
		options.set( 'woocommerce_enable_signup_and_login_from_checkout', 'yes' );
		wpCli( 'eval', '$options = get_option( "woocommerce_gzd_legal_checkboxes_settings", [] ); $options["privacy"]["is_enabled"] = "yes"; $options["privacy"]["locations"] = [ "checkout" ]; update_option( "woocommerce_gzd_legal_checkboxes_settings", $options );' );
		const productId = wpCli( 'post', 'list', '--post_type=product', '--meta_key=_sku', '--meta_value=QP-2', '--field=ID' ).split( /\r?\n/ ).filter( Boolean ).pop();
		expect( productId ).toBeTruthy();
		// Exercise both renderers even when the theme omits the header mini-cart or classic product hooks.
		fixtureId = wpCli( 'post', 'create', '--post_type=page', '--post_status=publish', '--post_title=Germanized shipping terms', `--post_content=<!-- wp:woocommerce/mini-cart /-->\n<!-- wp:shortcode -->[product_page id="${ productId }"]<!-- /wp:shortcode -->`, '--porcelain' );
		await page.goto( '/?page_id=' + fixtureId );
		await expect( page.locator( '.summary .shipping-costs-info' ).getByRole( 'link', { name: /Versandkosten|shipping costs/i } ) ).toBeVisible();
		await expect( page.locator( '.wc-gzd-block-mini-cart-notices' ).first() ).toContainText( /zzgl\.\s*Versand|shipping costs/i );

		options.set( 'jps_cs_module_quote', 'yes' );
		await page.reload();
		await expect( page.locator( '.wc-block-mini-cart__button' ).first() ).toBeVisible();
		await expect( page.locator( 'body' ) ).not.toContainText( /(?:inkl|exkl)\.\s*MwSt|(?:incl|excl)\.\s*VAT/i );
		await expect( page.locator( 'body' ) ).not.toContainText( /zzgl\.\s*Versand|shipping costs/i );
		await page.goto( wpCli( 'post', 'url', productId! ) );
		await expect( page.locator( 'body' ) ).not.toContainText( /(?:inkl|exkl)\.\s*MwSt|(?:incl|excl)\.\s*VAT/i );
		await expect( page.locator( 'body' ) ).not.toContainText( /zzgl\.\s*Versand|shipping costs/i );

		await page.goto( '/?add-to-cart=' + productId );
		await page.goto( '/checkout/' );
		await page.getByLabel( 'Country/Region' ).selectOption( 'DE' );
		await expect( page.getByRole( 'button', { name: 'Send inquiry' } ) ).toBeVisible();
		await expect( page.getByRole( 'checkbox', { name: /terms and conditions|cancellation policy/i } ) ).toHaveCount( 0 );
		await expect( page.getByRole( 'checkbox', { name: /privacy/i } ) ).toBeVisible();
	} finally {
		if ( fixtureId ) {
			wpCli( 'post', 'delete', fixtureId, '--force' );
		}
		wpCli( 'eval', `if ( "${ oldCheckboxSettings }" === base64_encode( wp_json_encode( null ) ) ) { delete_option( "woocommerce_gzd_legal_checkboxes_settings" ); } else { update_option( "woocommerce_gzd_legal_checkboxes_settings", json_decode( base64_decode( "${ oldCheckboxSettings }" ), true ) ); }` );
		if ( ! hadGermanized ) {
			wpCli( 'plugin', 'deactivate', 'woocommerce-germanized.latest-stable' );
		}
	}
} );
