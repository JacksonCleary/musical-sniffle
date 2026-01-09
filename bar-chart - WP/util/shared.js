import { debounce } from '../../../../assets/js/frontend/utilities/debounce';

/**
 * Takes a string phrase and breaks it into separate phrases
 * no bigger than 'maxwidth', breaks are made at complete words.
 *
 * @param {string} str - The string phrase to be formatted.
 * @param {number} maxwidth - The maximum width of each section.
 * @returns {string[]} An array of string sections.
 */
function formatLabel(str, maxwidth) {
	const sections = [];
	const words = str.split(' ');
	let temp = '';

	words.forEach(function (item, index) {
		if (temp.length > 0) {
			const concat = `${temp} ${item}`;

			if (concat.length > maxwidth) {
				sections.push(temp);
				temp = '';
			} else {
				if (index === words.length - 1) {
					sections.push(concat);
					return;
				}

				temp = concat;
				return;
			}
		}

		if (index === words.length - 1) {
			sections.push(item);
			return;
		}

		if (item.length < maxwidth) {
			temp = item;
		} else {
			sections.push(item);
		}
	});

	return sections;
}

/**
 * Takes a string of dataset and labels and returns an object
 * with the dataset and labels as arrays.
 *
 * @param {string} chartDataset - The dataset string.
 * @param {string} chartLabels - The labels string.
 * @returns {object} An object with the dataset and labels as arrays.
 */
export const renderDataset = (chartDataset, chartLabels) => {
	// Ensure the JSON string is enclosed in square brackets
	let jsonArrayText = `[${chartDataset}]`;

	// Replace single quotes with double quotes
	jsonArrayText = jsonArrayText.replace(/'/g, '"');

	// Add double quotes around object keys
	jsonArrayText = jsonArrayText.replace(/(\w+):/g, '"$1":');

	// Remove trailing commas
	jsonArrayText = jsonArrayText.replace(/,\s*([\]}])/g, '$1');

	// Parse the text to get the array of dataset objects
	let datasets = [];
	let labels = [];
	try {
		datasets = JSON.parse(jsonArrayText);
	} catch (error) {
		datasets = [];
	}
	if (chartLabels) {
		labels = chartLabels.split(',').map((label) => label.trim().replace(/^'|'$/g, ''));
	}

	labels = labels.map((label) => {
		return formatLabel(label, 25);
	});

	return {
		datasets,
		labels,
	};
};

/**
 * Returns the default options for a chart instance.
 *
 * @returns {object} The default options for a chart instance.
 */
export const getChartInstanceOptionDefaults = () => {
	const options = {
		maintainAspectRatio: false,
		scales: {
			x: {
				padding: 0,
				stacked: true,
				ticks: {
					padding: 15,
					labelOffset: 0,
					maxRotation: 0,
					minRotation: 0,
					sampleSize: 100,
					align: 'center',
					color: '#02243d',
				},
				grid: { display: false },
			},
			y: {
				display: false,
				stacked: true,
			},
		},
	};

	// Function to update rotation settings based on window size
	// if less than 1080px, make labels vertical
	// if less than 600px, make offset calculated
	function updateRotationSettings() {
		if (window.innerWidth < 600) {
			options.scales.x.ticks.maxRotation = 90;
			options.scales.x.ticks.minRotation = 90;
		} else if (window.innerWidth < 1080) {
			options.scales.x.ticks.maxRotation = 90;
			options.scales.x.ticks.minRotation = 0;
		} else {
			options.scales.x.ticks.maxRotation = 0;
			options.scales.x.ticks.minRotation = 0;
		}
	}

	// Debounced resize event handler
	const debouncedResizeHandler = debounce(updateRotationSettings, 200);

	// Add event listener for window resize
	window.addEventListener('resize', debouncedResizeHandler);

	// Initial call to set the correct rotation settings
	updateRotationSettings();

	return options;
};
