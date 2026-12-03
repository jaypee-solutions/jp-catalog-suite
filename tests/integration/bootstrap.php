<?php
/**
 * WordPress integration-test bootstrap.
 *
 * @package JayPee\CatalogSuite
 */

declare( strict_types = 1 );

if ( ! defined( 'WP_TESTS_PHPUNIT_POLYFILLS_PATH' ) ) {
    define( 'WP_TESTS_PHPUNIT_POLYFILLS_PATH', dirname( __DIR__, 2 ) . '/vendor/yoast/phpunit-polyfills' );
}

require dirname( __DIR__, 2 ) . '/vendor/autoload.php';
require_once getenv( 'WP_TESTS_DIR' ) . '/includes/functions.php';

tests_add_filter(
    'pre_option_jps_cs_module_quote',
    static function (): string {
        return 'yes';
    }
);

tests_add_filter(
    'muplugins_loaded',
    static function (): void {
        $woocommerce_file = WP_PLUGIN_DIR . '/woocommerce/woocommerce.php';
        if ( ! is_readable( $woocommerce_file ) ) {
            $woocommerce_file = WP_PLUGIN_DIR . '/woocommerce.latest-stable/woocommerce.php';
        }
        add_filter( 'pre_option_jps_cs_module_length', static fn() => 'yes' );
        require_once $woocommerce_file;
        $germanized_dir = WP_PLUGIN_DIR . '/woocommerce-germanized.latest-stable';
        $germanized_file = $germanized_dir . '/woocommerce-germanized.php';
        if ( is_readable( $germanized_file ) ) {
            require_once $germanized_file;
            require_once $germanized_dir . '/includes/wc-gzd-core-functions.php';
            // Germanized 4.2.1 hooks WC_GZD_Product::clear_empty_price_html_cache in wc-gzd-product-functions.php; its
            // autoloader looks for includes/class-wc-gzd-product.php, which does not exist (the class is in includes/abstracts/).
            $germanized_product = $germanized_dir . '/includes/abstracts/abstract-wc-gzd-product.php';
            if ( is_readable( $germanized_product ) && ! class_exists( 'WC_GZD_Product', false ) ) {
                require_once $germanized_product;
            }
        }
        require_once dirname( __DIR__, 2 ) . '/jp-catalog-suite.php';
    }
);

tests_add_filter(
    'pre_option_jps_cs_module_tabs',
    static fn (): string => 'yes'
);


tests_add_filter(
    'setup_theme',
    static function (): void {
        \WC_Install::install();
        $GLOBALS['wp_roles'] = null;
        wp_roles();
    }
);

require getenv( 'WP_TESTS_DIR' ) . '/includes/bootstrap.php';

/**
 * Detect handlers that terminate PHP before PHPUnit can report a result.
 */
final class Integration_Run_Completion implements \PHPUnit\Runner\AfterLastTestHook {

    public static bool $completed = false;

    public function executeAfterLastTest(): void {
        self::$completed = true;
    }
}

register_shutdown_function(
    static function (): void {
        if ( ! Integration_Run_Completion::$completed ) {
            fwrite( STDERR, PHP_EOL . 'Integration run aborted before PHPUnit finished: a test or handler reached exit()/die().' . PHP_EOL );
            exit( 1 );
        }
    }
);
