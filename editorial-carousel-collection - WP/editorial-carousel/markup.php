<?php
/**
 * Stepper Carousel block markup
 *
 * @package some-companyTheme\Blocks\StepperCarousel
 *
 * @var array    $block_attributes   Block attributes.
 * @var string   $block_content      Block content.
 * @var WP_Block $block              Block instance.
 * @var array    $context            Block context.
 */

$block_attributes = $args['attributes'];
$block_content   = $args['content'];

$block_title = $block_attributes['title'];

?>

<div class="wp-block-editorial-carousel wp-block editorial-carousel alignfull" role="region" aria-label="<?php echo esc_attr($block_title); ?>">
    <div class="editorial-carousel__wrapper">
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
        echo $block_content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
        ?>
    </div>
</div><!-- /.editorial-carousel -->
