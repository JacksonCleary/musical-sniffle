/* eslint-disable jsx-a11y/media-has-caption */
/**
 * WordPress dependencies
 */
import { InnerBlocks, useBlockProps, InspectorControls } from '@wordpress/block-editor';
import { Placeholder, TextControl, PanelBody } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { withSelect, useSelect } from '@wordpress/data';
import { compose } from '@wordpress/compose';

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
    const template = [
        [
            'core/group',
            {
                className: 'editorial-carousel-stack-content',
                layout: {
                    type: 'flex',
                    orientation: 'vertical',
                    verticalAlignment: 'center',
                    justifyContent: 'left',
                },
            },
            [
                [
                    'core/paragraph',
                    {
                        placeholder: 'Content…',
                        className: 'is-style-paragraph-overline',
                    },
                    [],
                ],
                [
                    'core/heading',
                    {
                        level: 3,
                        fontSize: 'text-36',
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
                                className: 'is-style-button-primary-blue',
                            },
                            [],
                        ],
                    ],
                ],
            ],
        ],
        ['some-company/editorial-carousel-container', {}, [['some-company/editorial-carousel-slide', {}, []]]],
    ];

    const { block, attributes, setAttributes } = props;
    const { title } = attributes;

    const { innerBlocks } = block;
    const hasInnerBlocks = !!innerBlocks.length;

    const blockProps = useBlockProps({
        className: 'wp-block-editorial-carousel editorial-carousel alignfull',
    });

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

            <div className="editorial-carousel__wrapper">
                <InnerBlocks template={template} />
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
