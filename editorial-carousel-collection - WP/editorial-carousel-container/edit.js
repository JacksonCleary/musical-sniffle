/* eslint-disable jsx-a11y/media-has-caption */
/**
 * WordPress dependencies
 */
import { InnerBlocks, useBlockProps, InspectorControls } from '@wordpress/block-editor';
import { Placeholder, TextControl, PanelBody } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { withSelect, useSelect } from '@wordpress/data';
import { compose } from '@wordpress/compose';
import { SlideAppender } from './appender';

/**
 * Edit component.
 * See https://wordpress.org/gutenberg/handbook/designers-developers/developers/block-api/block-edit-save/#edit
 *
 * @param {object}   props                  The block props.
 * @param {object}   props.attributes       Block attributes.
 * @param {string}   props.attributes.title Custom title to be displayed.
 * @param {string}   props.className        Class name for the block.
 * @param {Function} props.setAttributes    Sets the value for block attributes.
 *
 * @returns {Function} Render the edit screen
 */
const EditorialCarouselBlockEdit = (props) => {
    const slideBlock = 'some-company/editorial-carousel-slide';

    const ALLOWED_BLOCKS = [slideBlock];

    const template = [[slideBlock]];

    const { block, clientId, attributes, setAttributes } = props;
    const { title } = attributes;

    const { innerBlocks } = block;
    const hasInnerBlocks = !!innerBlocks.length;

    const blockProps = useBlockProps({
        className: 'wp-block-editorial-carousel editorial-carousel alignfull',
    });

    // get inner block attributes mediaUrl, mediaId, videoUrl
    const getInnerBlockAttributes = (block) => {
        return block.innerBlocks.map((innerBlock) => {
            return {
                attributes: innerBlock.attributes,
                clientId: innerBlock.clientId,
            };
        });
    };

    // Add this hook to get the selected block's clientId
    const selectedBlockClientId = useSelect(
        (select) => {
            const { getSelectedBlockClientId, getBlockParents, getBlock } =
                select('core/block-editor');
            const selectedId = getSelectedBlockClientId();
            if (!selectedId) return null;

            // Get all parent blocks of the selected block
            const parentBlocks = getBlockParents(selectedId);

            // First check if the selected block itself is a editorial-carousel-slide
            const selectedBlock = getBlock(selectedId);

            if (
                selectedBlock &&
                selectedBlock.name === 'some-company/editorial-carousel-slide' &&
                parentBlocks[0] === clientId
            ) {
                return selectedId;
            }

            // Then look through the parent chain until we find a editorial-carousel-slide
            for (let i = 0; i < parentBlocks.length; i++) {
                const block = getBlock(parentBlocks[i]);
                if (block && block.name === 'some-company/editorial-carousel-slide') {
                    return parentBlocks[i];
                }
            }

            return null;
        },
        [clientId],
    );

    // const innerBlockAttributes = getInnerBlockAttributes(block);

    return (
        <div {...blockProps}>
            <InspectorControls>
                <PanelBody title={__('Editorial Carousel Settings', 'some-text-domain')}>
                    <TextControl
                        label={__('Title', 'some-text-domain')}
                        value={title}
                        onChange={(value) => setAttributes({ title: value })}
                    />
                </PanelBody>
            </InspectorControls>
            {!hasInnerBlocks && (
                <Placeholder
                    label={__(
                        'Add Editorial Carousel blocks to build the Editorial Carousel',
                        'some-text-domain',
                    )}
                />
            )}

            <div className="editorial-carousel__appender-container">
                <SlideAppender
                    isSecondary
                    allowedBlock={slideBlock}
                    clientID={clientId}
                    buttonText={__('Add Slide', 'some-text-domain')}
                    icon="plus"
                    className="editorial-carousel-appender"
                />

                {innerBlocks.length > 1 && (
                    <span className="editorial-carousel__appender-helper-text">
                        {__('Scroll to edit a desired slide', 'some-text-domain')}
                        <svg
                            width="10"
                            height="17"
                            viewBox="0 0 10 17"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M0.247434 0.879844C0.611124 0.464204 1.24288 0.422084 1.65851 0.785764L9.65851 7.78575C9.87551 7.97564 10 8.24995 10 8.53835C10 8.82674 9.87551 9.10104 9.65851 9.29094L1.65851 16.2909C1.24288 16.6546 0.611123 16.6124 0.247433 16.1968C-0.116247 15.7812 -0.0741274 15.1494 0.341513 14.7857L7.48141 8.53835L0.341514 2.29092C-0.0741262 1.92723 -0.116246 1.29547 0.247434 0.879844Z"
                                fill="#1C2B33"
                            />
                        </svg>
                    </span>
                )}
            </div>

            <div className="editorial-carousel__wrapper alignwide">
                <div className="editorial-carousel__items">
                    <InnerBlocks allowedBlocks={ALLOWED_BLOCKS} template={template} />
                </div>
            </div>
        </div>
    );
};

export default compose(
    withSelect((select, { clientId }) => {
        const { getBlock } = select('core/block-editor');

        return {
            block: getBlock(clientId),
        };
    }),
)(EditorialCarouselBlockEdit);
