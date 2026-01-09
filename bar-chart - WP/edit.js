import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { PanelBody, TextareaControl, TextControl, ToggleControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { useEffect, useRef, useCallback, useMemo } from '@wordpress/element';
// eslint-disable-next-line import/no-extraneous-dependencies
import Chart from 'chart.js/auto';
import { debounce } from '../../../assets/js/frontend/utilities/debounce';
import { renderDataset, getChartInstanceOptionDefaults } from './util/shared';

const Edit = ({ attributes, setAttributes }) => {
	const { chartLabels, chartDataset, chartTitle, showChartTitle } = attributes;
	const blockProps = useBlockProps();
	const chartRef = useRef(null);
	const chartInstance = useRef(null);
	const chartOptions = useMemo(() => getChartInstanceOptionDefaults(), []);

	/**
	 * Converts the text from the chartDataset into an array of dataset objects and extracts labels.
	 *
	 * This function performs the following steps:
	 * 1. Replaces single quotes with double quotes and adds square brackets to make the text a valid JSON array.
	 * 2. Parses the text to get the array of dataset objects.
	 * 3. Extracts labels from the chartLabels string or from the dataset objects if chartLabels is not provided.
	 *
	 * @returns {object} An object containing:
	 *   - datasets: An array of dataset objects parsed from the chartDataset.
	 *   - labels: An array of labels extracted from the chartLabels or dataset objects.
	 */
	const renderDatasetMemo = useCallback(() => {
		return renderDataset(chartDataset, chartLabels);
	}, [chartDataset, chartLabels]);

	useEffect(() => {
		if (chartRef.current) {
			if (chartInstance.current) {
				chartInstance.current.destroy();
			}

			try {
				const ctx = chartRef.current.getContext('2d');
				const { datasets, labels } = renderDatasetMemo();

				chartInstance.current = new Chart(ctx, {
					type: 'bar',
					data: {
						labels,
						datasets,
					},
					options: chartOptions,
				});
			} catch (err) {
				// eslint-disable-next-line no-console
				console.error('Error creating chart:', err);
			}
		}

		return () => {
			if (chartInstance.current) {
				chartInstance.current.destroy();
			}
		};
	}, [renderDatasetMemo, chartOptions]);

	return (
		<>
			<InspectorControls>
				<PanelBody title={__('Chart Settings', 'some-company-com')}>
					<TextControl
						label={__('Chart Title', 'some-company-com')}
						value={chartTitle}
						onChange={(value) => setAttributes({ chartTitle: value })}
						help={__(
							'This is used for accessibility purposes and is recommended.',
							'some-company-com',
						)}
					/>
					<ToggleControl
						label={__('Show Chart Title', 'some-company-com')}
						checked={showChartTitle}
						onChange={(value) => setAttributes({ showChartTitle: value })}
						help={__(
							'Show or hide the chart title above the Chart. If toggled off it will still be used for the hidden data table for accessibility.',
							'some-company-com',
						)}
					/>
					<TextareaControl
						label={__('Optional Chart Labels (comma-separated)', 'some-company-com')}
						value={chartLabels}
						onChange={(value) => debounce(setAttributes({ chartLabels: value }))}
						help={__(
							'Enter labels as a comma-separated list, e.g., Label 1, Label 2.',
							'some-company-com',
						)}
					/>
					<TextareaControl
						label={__('Chart Dataset', 'some-company-com')}
						value={chartDataset}
						onChange={(value) => debounce(setAttributes({ chartDataset: value }))}
						help={__('Enter dataset as a JavaScript array of objects', 'some-company-com')}
					/>
				</PanelBody>
			</InspectorControls>
			<div {...blockProps}>
				{showChartTitle && <p>{chartTitle}</p>}
				<div>
					<canvas ref={chartRef} style={{ height: '550px', width: '100%' }} />
				</div>
			</div>
		</>
	);
};

export default Edit;
