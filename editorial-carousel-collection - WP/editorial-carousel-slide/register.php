<?php
/**
 * Editorial Carousel Slide block
 *
 * @package some-companyTheme\Blocks\EditorialCarouselSlide
 */

namespace SomeCompanyTheme\Blocks\EditorialCarouselSlide;

/**
 * Registers the custom block.
 */
function register_custom_block()
{

    register_block_type_from_metadata(
        __DIR__,
        [
        'render_callback' => __NAMESPACE__ . '\render_custom_block',
        ]
    );
}

/**
 * Renders the HTML for the block.
 *
 * @param array     $atts    Block settings at present.
 * @param string    $content Block contents from the editor. Blank for dynamic blocks.
 * @param \WP_Block $block   The block object containing key information such as contexts.
 *
 * @return string Block HTML corresponding to the settings.
 */
function render_custom_block( $atts = [], $content = '', $block = null )  // phpcs:ignore VariableAnalysis.CodeAnalysis.VariableAnalysis.UnusedVariable
{

    $atts = wp_parse_args(
        $atts,
        [
        'imageUrl'  => '',
        'videoUrl' => '',
        ]
    );

    ob_start();

    \get_template_part(
        'includes/blocks/editorial-carousel-slide/markup',
        null,
        [
        'attributes' => $atts,
        'content'    => $content,
        'block' => $block,
        ]
    );

    return ob_get_clean();
}
