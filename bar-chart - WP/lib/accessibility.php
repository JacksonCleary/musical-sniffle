<?php
/**
 * Utility functions for charting block
 *
 * This file is for custom helper functions.
 * These should not be confused with WordPress template
 * tags. Template tags typically use prefixing, as opposed
 * to Namespaces.
 *
 * @link    https://developer.wordpress.org/themes/basics/template-tags/
 * @package some-companyTheme
 */

namespace some-companyHealthcareChart\Utility\Accessibility;

/**
 * Renders an accessible table representation of the chart data.
 *
 * @param string $chart_labels  JSON-encoded string of chart labels.
 * @param string $chart_dataset JSON-encoded string of chart dataset.
 * @param string $chart_title   Title of the chart.
 *
 * @return string HTML markup for the accessible chart table.
 */
function render_chart_table( $chart_labels, $chart_dataset, $chart_title )
{

    // Split the labels string by commas
    $labels = array_map('trim', explode(',', $chart_labels));

    // Remove surrounding single quotes from each label
    $labels = array_map(
        function ( $label ) {
            return trim($label, "'");
        },
        $labels
    );

    // Ensure the JSON string is enclosed in square brackets
    $json_array_text = "[$chart_dataset]";

    // Replace single quotes with double quotes
    $json_array_text = str_replace("'", '"', $json_array_text);

    // Add double quotes around object keys
    $json_array_text = preg_replace('/(\w+):/', '"$1":', $json_array_text);

    // Remove trailing commas
    $json_array_text = preg_replace('/,\s*([\]}])/', '$1', $json_array_text);

    // Convert the JSON string to an array
    $datasets = json_decode($json_array_text, true);

    // Start the table
    $html = '<table class="visually-hidden" border="1" cellpadding="5" cellspacing="0">';

    if ($chart_title ) {
        $html .= '<caption>' . htmlspecialchars($chart_title) . '</caption>';
    }

    // Create the table header row
    $html .= '<thead><tr><th></th>';
    foreach ( $labels as $label ) {
        $html .= '<th>' . htmlspecialchars(trim($label)) . '</th>';
    }
    $html .= '</tr></thead>';

    // Create the table body
    $html .= '<tbody>';
    foreach ( $datasets as $dataset ) {
        $html .= '<tr>';
        $html .= '<td>' . htmlspecialchars($dataset['label']) . '</td>';
        foreach ( $dataset['data'] as $value ) {
            $html .= '<td>' . htmlspecialchars($value) . '</td>';
        }
        $html .= '</tr>';
    }
    $html .= '</tbody>';

    // End the table
    $html .= '</table>';

    return $html;
}
