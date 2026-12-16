<?php
/**
 * Integration test for plugin activation.
 *
 * @package JayPee\CatalogSuite
 */

declare( strict_types = 1 );

final class Test_Plugin_Activation extends WP_UnitTestCase {

    public function test_update_checker_owns_the_plugin_slug(): void {
        $this->assertSame(
            \JayPee\CatalogSuite\PLUGIN_FILE,
            apply_filters( 'puc_is_slug_in_use-jp-catalog-suite', false )
        );
    }

    public function test_plugin_activates_without_error(): void {
        require_once ABSPATH . 'wp-admin/includes/plugin.php';
        deactivate_plugins( plugin_basename( \JayPee\CatalogSuite\PLUGIN_FILE ) );

        $result = activate_plugin( plugin_basename( \JayPee\CatalogSuite\PLUGIN_FILE ) );

        $this->assertNotWPError( $result );
        $this->assertTrue( is_plugin_active( plugin_basename( \JayPee\CatalogSuite\PLUGIN_FILE ) ) );
    }
}
