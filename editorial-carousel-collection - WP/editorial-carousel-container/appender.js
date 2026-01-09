/**
 * WordPress dependencies
 */
import { useSelect, useDispatch } from '@wordpress/data';
import { createBlock } from '@wordpress/blocks';
import { Button } from '@wordpress/components';

/**
 * SlideAppender.
 *
 * This provides a Button component that when clicked inserts a single block type.
 *
 * @param {string} buttonText   The text to display in the button.
 * @param {string} clientId     The clientID of the block associated with the InnerBlocks instance this is being used on.
 * @param {string} allowedBlock The slug of the block that is allowed to be inserted.
 * @param {object} [props]      Optional. Any additional props passed will be applied to the Button component. ie. isDefault, isLarge
 */

export const SlideAppender = ({ buttonText, clientID, allowedBlock, ...props }) => {
	const innerBlocks = useSelect(
		(select) => select('core/block-editor').getBlock(clientID)?.innerBlocks || [],
		[clientID],
	);
	const { insertBlock } = useDispatch('core/block-editor');

	return (
		<Button
			className="has-white-background-color"
			// eslint-disable-next-line react/jsx-props-no-spreading
			{...props}
			onClick={() => {
				// const newBlock = createBlock(allowedBlock, {}, template);
				const newBlock = createBlock(allowedBlock, {});
				insertBlock(newBlock, innerBlocks.length, clientID);
			}}
		>
			{buttonText}
		</Button>
	);
};
