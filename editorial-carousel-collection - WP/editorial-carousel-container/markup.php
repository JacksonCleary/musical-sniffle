<?php
/**
 * Editorial Carousel Container block markup
 *
 * @package some-companyTheme\Blocks\EditorialCarouselContainer
 *
 * @var array    $attributes         Block attributes.
 * @var string   $content            Block content.
 * @var WP_Block $block              Block instance.
 * @var array    $context            Block context.
 */

$content   = $args['content'];
$innerblocks = $args['block']->inner_blocks; // get inner blocks
$slide_count = count($innerblocks); // get the number of inner blocks

?>

<section class="wp-block-editorial-carousel-container splide is-overflow" aria-label="Splide Basic HTML Example">
    <div class="splide__track">
        <div class="splide__list">
            <?php
                /*
                * the block_content is the html generated from innerBlocks
                * it is being created from the save method in JS or the render_callback
                * in php and is sanitized.
                *
                * Re sanitizing it through `wp_kses_post` causes
                * embed blocks to break and other core filters don't apply.
                * therefore no additional sanitization is done and it is being output as is
                *
                * @see https://github.com/10up/gutenberg-best-practices/discussions/6
                */
                echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
            ?>
        </div><!-- /.editorial-carousel -->
    </div>
    <?php if ($slide_count > 1 ) : ?>
        <div class="editorial-carousel__controls_container">
            <div class="editorial-carousel__controls">
                <div class="wp-block-editorial-carousel__arrows splide__arrows">
                    <button class="splide__arrow splide__arrow--prev">
        <?php svg_icon('slider-right', true); ?>
                    </button>
                    <button class="splide__arrow splide__arrow--next">
        <?php svg_icon('slider-right', true); ?>
                    </button>
                </div>
                <ul class="splide__pagination"></ul>
            </div>
            <span class="editorial-carousel__live-region"><?php echo esc_html('1 / ' . $slide_count); ?></span>
        </div>
    <?php endif; ?>
</section>
