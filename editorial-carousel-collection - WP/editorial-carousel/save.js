import { InnerBlocks } from '@wordpress/block-editor';

/**
 * See https://wordpress.org/gutenberg/handbook/designers-developers/developers/block-api/block-edit-save/#save
 *
 * @returns {Function} The save function.
 */
const StepperCarouselSave = () => {
	return <InnerBlocks.Content />;
};

export default StepperCarouselSave;
