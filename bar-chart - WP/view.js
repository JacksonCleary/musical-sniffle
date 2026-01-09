import domReady from '@wordpress/dom-ready';
import Chart from 'chart.js/auto';
import { renderDataset, getChartInstanceOptionDefaults } from './util/shared';

domReady(() => {
	const chartElements = document.querySelectorAll('.bar-chart');

	if (!chartElements || chartElements.length === 0) {
		return;
	}

	chartElements.forEach((element) => {
		const { chartId, chartLabels, chartDataset } = element.dataset;

		const ctx = document.getElementById(chartId);
		const chartInstanceOptions = getChartInstanceOptionDefaults();

		if (typeof Chart !== 'undefined' && ctx) {
			try {
				const { datasets, labels } = renderDataset(chartDataset, chartLabels);

				const chart = new Chart(ctx, {
					type: 'bar',
					data: {
						labels,
						datasets,
					},
					options: chartInstanceOptions,
				});

				// Store the chart instance for potential future reference
				window.charts = window.charts || {};
				window.charts[chartId] = chart;
			} catch (error) {
				// eslint-disable-next-line no-console
				console.error('Error creating chart:', error);
			}
		} else {
			// eslint-disable-next-line no-console
			console.error(
				'Chart.js is not loaded or canvas element not found for chart ID:',
				chartId,
			);
		}
	});
});
