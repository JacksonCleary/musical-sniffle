import { Fragment } from 'react';
import * as d3 from 'd3';
import { getLabelColor } from '../chart-stacked-bar/utils';
import type { ChartSunburstData } from './types';
import {
	fillOpacity,
	getColor,
	getTextTransform,
	partitionData,
	sunburstColorRange,
} from './utils';
import { segmentLabel, svg } from './chart-sunburst.css';

export interface ChartSunburstProps {
	data: ChartSunburstData;
}

export function ChartSunburst({ data }: ChartSunburstProps): JSX.Element {
	const size = 1000;
	const radius = size / 2;

	const color = d3.scaleOrdinal(
		data.children
			? data.children.map((_, i) => sunburstColorRange[i % sunburstColorRange.length])
			: [],
	);

	const arc = d3
		.arc<d3.HierarchyRectangularNode<ChartSunburstData>>()
		.startAngle((d) => d.x0)
		.endAngle((d) => d.x1)
		.padAngle((d) => Math.min((d.x1 - d.x0) / 2, 0.001))
		.padRadius(radius / 2)
		.innerRadius((d) => d.y0 + 1)
		.outerRadius((d) => d.y1 + 0.5);

	const root = partitionData(data, radius);

	return (
		<div>
			<svg
				className={svg}
				height={size}
				preserveAspectRatio="xMidYMid meet"
				viewBox={`-${size / 2},-${size / 2},${size},${size}`}
				width={size}
			>
				<g>
					{root
						.descendants()
						.filter((d) => d.depth)
						.map((d) => (
							<Fragment key={`path-${d.data.name}-${d.depth}`}>
								{d.value ? (
									<path
										d={arc(d) || undefined}
										fill={getColor(color, d)}
										fillOpacity={fillOpacity(d.depth)}
									/>
								) : null}
							</Fragment>
						))}
				</g>
				<g pointerEvents="none" textAnchor="middle">
					{root
						.descendants()
						.filter((d) => d.depth && ((d.y0 + d.y1) / 2) * (d.x1 - d.x0) > 10)
						.map((d) => {
							const arcWidth = (d.x1 - d.x0) * radius;
							return (
								<text
									className={segmentLabel}
									dy="0.35em"
									fill={getLabelColor(getColor(color, d))}
									key={`label-${d.data.name}-${d.depth}`}
									transform={getTextTransform(d, arcWidth)}
								>
									{d.data.name}
								</text>
							);
						})}
				</g>
			</svg>
		</div>
	);
}
