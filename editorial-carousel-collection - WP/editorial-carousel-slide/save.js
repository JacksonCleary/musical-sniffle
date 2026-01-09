import { InnerBlocks } from '@wordpress/block-editor';

/**
 * See https://wordpress.org/gutenberg/handbook/designers-developers/developers/block-api/block-edit-save/#save
 *
 * @returns {Function} The save function.
 */
const StepperCarouselSlideSave = () => {
    return <InnerBlocks.Content />;
};

export default StepperCarouselSlideSave;
