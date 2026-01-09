/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import {
    InspectorControls,
    InnerBlocks,
    useBlockProps,
    store as blockEditorStore,
} from '@wordpress/block-editor';
import { useEffect, useMemo } from '@wordpress/element';
import { PanelBody, RadioControl } from '@wordpress/components';
import { useSelect, useDispatch } from '@wordpress/data';
import { createBlock } from '@wordpress/blocks';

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
const EditorialCarouselSlideBlockEdit = (props) => {
    const { attributes, setAttributes, clientId } = props;
    const { slideType } = attributes;

    // Get the block object from the block editor store
    const { block } = useSelect(
        (select) => ({
            block: select(blockEditorStore).getBlock(clientId),
        }),
        [clientId],
    );

    // Get the replaceInnerBlocks function from the block editor store
    const { replaceInnerBlocks } = useDispatch(blockEditorStore);

    // Allowed blocks for inner blocks
    const ALLOWED_BLOCKS = [];

    // Image block attributes
    const imageBlockAttributes = useMemo(
        () => ({
            aspectRatio: '3/4',
            scale: 'cover',
            sizeSlug: 'large',
            linkDestination: 'none',
            className: 'is-style-rounded',
        }),
        [],
    );

    // Video block attributes
    const videoBlockAttributes = useMemo(
        () => ({
            autoplay: true,
            controls: false,
            loop: true,
            muted: true,
            preload: 'auto',
            className: 'is-style-rounded-with-btn',
            customAspectRatio: '3/4',
            playsInline: true,
        }),
        [],
    );

    // Template for inner blocks
    const template = [
        ['core/image', imageBlockAttributes, []],
        [
            'core/paragraph',
            {
                className: 'is-style-paragraph-overline',
            },
            [],
        ],
        [
            'core/heading',
            {
                level: 4,
            },
            [],
        ],
        ['core/paragraph', {}, []],
        [
            'core/buttons',
            {},
            [
                [
                    'core/button',
                    {
                        className: 'is-style-button-arrow-circle',
                    },
                    [],
                ],
            ],
        ],
    ];

    // Block props
    const blockProps = useBlockProps({
        className: 'editorial-carousel-slide',
    });

    /*
     * This effect runs when the slideType changes.
     * It checks if the first inner block is an image or video,
     * and replaces it with the corresponding block type.
     * It also keeps the other inner blocks unchanged.
     * */
    useEffect(() => {
        const firstBlock = block?.innerBlocks[0];
        if (!firstBlock) return;

        // Only replace if we're actually changing block types
        if (
            (firstBlock.name === 'core/image' && slideType === 'video') ||
            (firstBlock.name === 'core/video' && slideType === 'image')
        ) {
            const newBlock =
                slideType === 'video'
                    ? createBlock('core/video', videoBlockAttributes)
                    : createBlock('core/image', imageBlockAttributes);

            // Keep all other blocks unchanged
            replaceInnerBlocks(clientId, [newBlock, ...block.innerBlocks.slice(1)], false);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [slideType]); // Only depend on slideType changes

    return (
        <div {...blockProps}>
            <InspectorControls>
                <PanelBody title={__('Slide Settings', 'some-text-domain')}>
                    <RadioControl
                        label={__('Slide Type', 'some-text-domain')}
                        selected={slideType}
                        options={[
                            {
                                label: __('Image', 'some-text-domain'),
                                value: 'image',
                            },
                            {
                                label: __('Video', 'some-text-domain'),
                                value: 'video',
                            },
                        ]}
                        onChange={(value) => setAttributes({ slideType: value })}
                    />
                </PanelBody>
            </InspectorControls>
            <div className="editorial-carousel-container">
                <div className="editorial-carousel-slide-content">
                    <InnerBlocks allowedBlocks={ALLOWED_BLOCKS} template={template} />
                </div>
            </div>
        </div>
    );
};

export default EditorialCarouselSlideBlockEdit;
