import { CollectionContentType } from './editor-content/editor-content-types';
import { ItemNoun } from './editor-list/bulk-results';
import { GALLERY_PATH } from 'src/app/core/config/site-paths';

/** What differs between the content types' collections. */
export interface CollectionTypeConfig {
	/** Where a collection's own page is, before its slug; none without one. */
	pathPrefix?: string;
}

export const COLLECTION_NOUN: ItemNoun = {
	one: 'collection',
	many: 'collections'
};

export const COLLECTION_TYPES: Record<
	CollectionContentType,
	CollectionTypeConfig
> = {
	gallery: { pathPrefix: `${GALLERY_PATH}/` },
	downloads: {}
};
