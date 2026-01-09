<?php
// phpcs:ignoreFile

/**
 * Bar Chart Block Markup.
 *
 * This file contains the markup for the Bar Chart block.
 *
 * @package some-companyTheme
 */

require_once 'lib/accessibility.php';

use SomeCompany\Utility\Accessibility;

$chart_id         = wp_unique_id( 'some-company-bar-chart-' );
$chart_labels     = $attributes['chartLabels'] ?? '';
$chart_dataset    = $attributes['chartDataset'] ?? '';
$chart_title      = $attributes['chartTitle'] ?? '';
$show_chart_title = $attributes['showChartTitle'] ?? false;

?>

<div <?php echo get_block_wrapper_attributes(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<?php if ( $show_chart_title ) : ?>
		<p class="bar-chart__title"><?php echo esc_html( $chart_title ); ?></p>
	<?php endif; ?>
	<div class="bar-chart" data-chart-id="<?php echo esc_attr( $chart_id ); ?>" data-chart-labels="<?php echo esc_attr( $chart_labels ); ?>" data-chart-dataset="<?php echo esc_attr( $chart_dataset ); ?>" >
		<canvas aria-hidden="true" id="<?php echo esc_attr( $chart_id ); ?>" height="550px"></canvas>
	</div>
	<?php echo wp_kses_post( Accessibility\render_chart_table( $chart_labels, $chart_dataset, $chart_title ) ); ?>
</div>
