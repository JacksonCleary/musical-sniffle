import * as d3 from 'd3';
import { color as chartColor } from '../../styles/theme.css';
import type { ChartSunburstData } from './types';

export const sunburstColorRange = [
	chartColor.secondary['yellow-30'],
	chartColor.secondary['orange-40'],
	chartColor.secondary['red-40'],
	chartColor.secondary['green-40'],
	chartColor.secondary['blue-30'],
	chartColor.secondary['indigo-30'],
	chartColor.secondary['violet-40'],
	chartColor.secondary['aqua-300'],
	chartColor.secondary['yellow-60'],
	chartColor.secondary['orange-60'],
	chartColor.secondary['red-60'],
	chartColor.secondary['green-60'],
	chartColor.secondary['blue-50'],
	chartColor.secondary['indigo-50'],
	chartColor.secondary['violet-60'],
	chartColor.primary['aqua-400'],
];

/**
 * Calculates the fill opacity based on the depth of an element.
 *
 * @param number - depth - The depth of the element.
 * @returns number The calculated fill opacity.
 */
export const fillOpacity = (depth: number): number => {
	const additionalOpacity = depth * 0.01;
	return depth > 1 ? 0.8 - additionalOpacity : 1 - additionalOpacity;
};

/**
 * Get the color for a given node in a sunburst chart.
 *
 * @param color - The color scale used for the chart.
 * @param node - The node to get the color for.
 * @returns string - The color for the given node.
 */
export const getColor = (
	color: d3.ScaleOrdinal<string, string>,
	node: d3.HierarchyRectangularNode<ChartSunburstData> | null,
): string => {
	let currentNode = node;
	while (currentNode && currentNode.depth > 1) currentNode = currentNode.parent;
	return color(currentNode?.data.name || '');
};

/**
 * Returns the text transformation for the given d3 hierarchical rectangular node.
 *
 * @param d - The d3 hierarchical rectangular node.
 * @returns string The text transformation.
 */
export const getTextTransform = (
	d: d3.HierarchyRectangularNode<ChartSunburstData>,
	arcWidth: number,
): string => {
	const x = (((d.x0 + d.x1) / 2) * 180) / Math.PI;
	const y = (d.y0 + d.y1) / 2;
	const isArcWidthGreaterThan180 = arcWidth > 180;
	const isYGreaterThan180 = y > 180;
	const isXLessThan180 = x < 180;
	const angle = ((d.x0 + d.x1) / Math.PI) * 90;

	let rotateX: number;

	if (isArcWidthGreaterThan180) {
		rotateX = isYGreaterThan180 ? 270 : 90;
		rotateX -= angle < 90 || angle > 270 ? 180 : 0;
	} else {
		rotateX = isXLessThan180 ? 0 : 180;
	}

	return `rotate(${x - 90}) translate(${y},0) rotate(${rotateX})`;
};

/**
 * Calculates the partitioned data for a sunburst chart.
 *
 * @param propData - The data for the sunburst chart.
 * @param radius - The radius of the sunburst chart.
 * @returns d3.HierarchyRectangularNode<ChartSunburstData> The partitioned data for the sunburst chart.
 */
export const partitionData = (
	propData: ChartSunburstData,
	radius: number,
): d3.HierarchyRectangularNode<ChartSunburstData> => {
	const dataTolerance = 10;

	return d3.partition<ChartSunburstData>().size([2 * Math.PI, radius])(
		d3
			.hierarchy(propData)
			.sum((d) => (d.value ? d.value + dataTolerance : 0))
			.sort((a, b) => (b.value || 0) - (a.value || 0)),
	);
};
