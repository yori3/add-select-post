import './style.scss';
import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, InspectorControls } from '@wordpress/block-editor';
import { PanelBody, SelectControl, Spinner, Placeholder } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { useEntityRecords } from '@wordpress/core-data';
import ServerSideRender from '@wordpress/server-side-render';
import metadata from './block.json';

function Edit( { attributes, setAttributes } ) {
	const { postType, postId } = attributes;
	const blockProps = useBlockProps();

	// 投稿タイプ一覧（REST公開済みのもの）
	const { records: postTypes, isResolving: isLoadingTypes } =
		useEntityRecords( 'root', 'postType', { per_page: -1 } );

	// 選択タイプの投稿一覧
	const { records: posts, isResolving: isLoadingPosts } =
		useEntityRecords( 'postType', postType, {
			per_page: 100,
			_fields: 'id,title',
			orderby: 'title',
			order: 'asc',
			status: 'publish',
		} );

	const postTypeOptions = isLoadingTypes
		? [ { label: __( '読み込み中...', 'add-select-post' ), value: '' } ]
		: ( postTypes ?? [] )
			.filter( ( pt ) => pt.viewable )
			.map( ( pt ) => ( {
				label: pt.labels?.singular_name || pt.name,
				value: pt.slug,
			} ) );

	const postOptions = [
		{ label: __( '-- 投稿を選択 --', 'add-select-post' ), value: 0 },
		...( isLoadingPosts
			? []
			: ( posts ?? [] ).map( ( post ) => ( {
					label: post.title?.rendered || `(ID: ${ post.id })`,
					value: post.id,
			  } ) ) ),
	];

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( '投稿設定', 'add-select-post' ) }>
					{ isLoadingTypes ? (
						<Spinner />
					) : (
						<SelectControl
							label={ __( '投稿タイプ', 'add-select-post' ) }
							value={ postType }
							options={ postTypeOptions }
							onChange={ ( val ) =>
								setAttributes( { postType: val, postId: 0 } )
							}
						/>
					) }
					{ isLoadingPosts ? (
						<Spinner />
					) : (
						<SelectControl
							label={ __( '投稿を選択', 'add-select-post' ) }
							value={ postId }
							options={ postOptions }
							onChange={ ( val ) =>
								setAttributes( { postId: Number( val ) } )
							}
						/>
					) }
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				{ postId > 0 ? (
					<ServerSideRender
						block="add-select-post/add-select-post"
						attributes={ attributes }
					/>
				) : (
					<Placeholder
						label={ __( 'Add Select Post', 'add-select-post' ) }
						instructions={ __(
							'サイドバーから投稿タイプと投稿を選択してください。',
							'add-select-post'
						) }
					/>
				) }
			</div>
		</>
	);
}

registerBlockType( metadata.name, {
	edit: Edit,
	save: () => null,
} );
