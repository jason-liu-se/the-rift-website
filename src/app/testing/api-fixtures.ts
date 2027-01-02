// Canned The Rift API data, shared by the service specs and the e2e mock API
// (e2e/support/mock-api.ts). Typed against the app's interfaces, so changing a
// response shape in the app breaks the fixtures, and every test using them, at
// compile time. Relative imports only: Playwright loads this file in Node.
import {
	ContentVersion,
	DetailVersion,
	DownloadCollection,
	EditorCollection,
	EditorDownloadItem,
	EditorDownloadItemSummary,
	EditorGalleryCollection,
	EditorGalleryImage,
	EditorMapSeason,
	EditorMapSeasonSummary,
	EditorNewsPost,
	EditorNewsPostSummary,
	GalleryCollection,
	GalleryImage,
	MapSeason,
	NewsPost,
	PaginatedResponse,
	SiteAnalytics
} from '../core/api/api-responses';

export const CONTENT_VERSION: ContentVersion = { version: 1763580000000 };
export const NEWS_DETAIL_VERSION: DetailVersion = {
	version: '1763580000000-1'
};

const NEWS_POST_COUNT = 12; // more than one page of 10

export const NEWS_POSTS: NewsPost[] = Array.from(
	{ length: NEWS_POST_COUNT },
	(_, index): NewsPost => ({
		id: `news-${index + 1}`,
		title: `News post ${index + 1}`,
		date: '2026-01-01T00:00:00.000Z',
		content: `Content of news post ${index + 1}.`,
		// The newest post was edited after it went live, and uses markdown.
		...(index === 0 && {
			editedAt: '2026-01-02T12:00:00.000Z',
			content:
				'Content of news post 1, with **bold** text, a [link](/gallery), and a list:\n\n- First\n- Second'
		})
	})
);

const image = (
	name: string,
	caption: string,
	tags: string[] = []
): GalleryImage => ({
	id: name,
	imageUrl: `/assets/general-background-images/${name}`,
	caption,
	tags
});

/** A gallery collection with its images, as the gallery endpoints serve them. */
export interface GalleryCollectionFixture extends GalleryCollection {
	images: GalleryImage[];
}

export const GALLERY_COLLECTIONS: GalleryCollectionFixture[] = [
	// Season 5 has dimensions (the first is its card); season 6 has none.
	{
		slug: 'season5',
		title: 'Season 5',
		dimensions: [
			{
				name: 'Overworld',
				imageUrl:
					'/assets/general-background-images/fancy-tree-1.v1.webp'
			},
			{
				name: 'Nether',
				imageUrl: '/assets/general-background-images/sunrise-1.v1.webp'
			}
		],
		images: [
			image('spawn-walkway-1.v1.webp', 'Spawn walkway', ['spawn']),
			image('iron-farm-1.v1.webp', 'Iron farm', ['farm']),
			image('water-tower-1.v1.webp', 'Water tower', ['night', 'spawn'])
		]
	},
	{
		slug: 'season6',
		title: 'Season 6',
		images: [
			image('sunrise-1.v1.webp', 'Sunrise'),
			image('fancy-tree-1.v1.webp', 'Fancy tree')
		]
	}
];

export const DOWNLOAD_COLLECTIONS: DownloadCollection[] = [
	{
		name: 'season5',
		title: 'Season 5',
		items: [
			{
				id: 'season-5-world',
				title: 'World download',
				desc: 'The full season 5 world.',
				downloadUrl: 'https://example.com/season-5.zip',
				imageUrl:
					'/assets/general-background-images/mountain-side-1.v1.webp',
				dimensions: [
					{
						name: 'Overworld',
						imageUrl:
							'/assets/general-background-images/fancy-tree-1.v1.webp'
					},
					{
						name: 'Nether',
						imageUrl:
							'/assets/general-background-images/sunrise-1.v1.webp'
					}
				]
			}
		]
	}
];

const SEASON_5_IMAGE =
	'/assets/general-background-images/season-5-circle.v1.webp';

export const MAP_SEASONS: MapSeason[] = [
	{
		id: 'season-5',
		season: 5,
		imageUrl: SEASON_5_IMAGE,
		dimensions: ['Overworld', 'Nether', 'End'].map((name) => ({
			name,
			imageUrl: SEASON_5_IMAGE,
			worldId: `season_5_${name.toLowerCase()}`,
			perspective: ':0:0:0:1500:0:0:0:0:'
		}))
	}
];

/** One page of `items` with the total, as a paginated endpoint answers. */
export function paginate<T>(
	items: T[],
	startIndex: number,
	limit: number
): PaginatedResponse<T> {
	return {
		items: items.slice(startIndex, startIndex + limit),
		total: items.length
	};
}

// The editor tools' reads (`/editor/*`): the public content above, with the
// audit fields the editor sees. Lists answer summaries; `/:id` the full item.
// Index 0 is the most recently updated, so the default sort keeps this order.

const EDITOR = { id: '1', username: 'editor' };
/** The same editor with an avatar (a local image: e2e blocks other hosts). */
const EDITOR_WITH_AVATAR = {
	...EDITOR,
	avatarUrl: '/assets/home/grass-block.v1.png'
};
const LATEST_UPDATE_MS = Date.UTC(2026, 0, 31, 12);
const DAY_MS = 24 * 60 * 60 * 1000;

/** `item` without `key`, as a list summary leaves out a long field. */
function omit<T extends object, K extends keyof T>(
	item: T,
	...keys: K[]
): Omit<T, K> {
	const copy = { ...item };
	keys.forEach((key) => delete copy[key]);
	return copy;
}

function withAudit<T extends object>(item: T, index: number) {
	return {
		...item,
		visible: true,
		status: 'live' as const,
		revision: index + 1,
		createdBy: EDITOR_WITH_AVATAR,
		lastUpdatedBy: EDITOR,
		createdAt: '2026-01-01T12:00:00.000Z',
		updatedAt: new Date(LATEST_UPDATE_MS - index * DAY_MS).toISOString()
	};
}

export const EDITOR_NEWS_POST_ITEMS: EditorNewsPost[] = [
	...NEWS_POSTS.map(withAudit),
	{
		...withAudit(
			{
				id: 'news-scheduled',
				title: 'Coming soon',
				content: 'Something new is on the way.',
				date: '2027-01-01T12:00:00.000Z'
			},
			NEWS_POSTS.length
		),
		status: 'scheduled'
	}
];
export const EDITOR_NEWS_POSTS: EditorNewsPostSummary[] =
	EDITOR_NEWS_POST_ITEMS.map((post) => omit(post, 'content'));

export const EDITOR_GALLERY_IMAGES: EditorGalleryImage[] =
	GALLERY_COLLECTIONS.flatMap(({ slug, images }) =>
		images.map((image) => ({ ...image, collection: slug }))
	).map(withAudit);

export const EDITOR_GALLERY_COLLECTIONS: EditorGalleryCollection[] =
	GALLERY_COLLECTIONS.map(({ slug, title, dimensions, images }, index) => ({
		...withAudit(
			{
				slug,
				title,
				...(dimensions && { dimensions }),
				itemCount: images.length
			},
			index
		)
	}));

export const EDITOR_DOWNLOAD_ITEM_ITEMS: EditorDownloadItem[] =
	DOWNLOAD_COLLECTIONS.flatMap(({ name, items }) =>
		items.map((item, sortOrder) => ({
			...item,
			collection: name,
			sortOrder
		}))
	).map(withAudit);
export const EDITOR_DOWNLOAD_ITEMS: EditorDownloadItemSummary[] =
	EDITOR_DOWNLOAD_ITEM_ITEMS.map((item) => ({
		...omit(item, 'desc', 'dimensions'),
		dimensionCount: item.dimensions?.length ?? 0
	}));

export const EDITOR_DOWNLOAD_COLLECTIONS: EditorCollection[] =
	DOWNLOAD_COLLECTIONS.map(({ name, title, items }, index) => ({
		...withAudit({ slug: name, title, itemCount: items.length }, index)
	}));

export const EDITOR_MAP_SEASON_ITEMS: EditorMapSeason[] =
	MAP_SEASONS.map(withAudit);
export const EDITOR_MAP_SEASONS: EditorMapSeasonSummary[] =
	EDITOR_MAP_SEASON_ITEMS.map(({ dimensions = [], ...season }) => ({
		...season,
		dimensionCount: dimensions.length
	}));

/** Analytics for the `days` days up to 30 June 2026. */
export function siteAnalytics(days: number): SiteAnalytics {
	const daily = Array.from({ length: days }, (_, index) => {
		const visits = 20 + ((index * 7) % 15);
		return {
			date: new Date(Date.UTC(2026, 5, 30 - (days - 1 - index)))
				.toISOString()
				.slice(0, 10),
			visits,
			pageViews: visits * 2 + (index % 9)
		};
	});
	const sum = (counts: number[]) => counts.reduce((a, b) => a + b, 0);
	const totals = {
		visits: sum(daily.map(({ visits }) => visits)),
		pageViews: sum(daily.map(({ pageViews }) => pageViews))
	};
	const breakdown = (names: string[]) =>
		names.map((name, index) => ({
			name,
			visits: Math.round(totals.visits / 2 ** (index + 1)),
			pageViews: Math.round(totals.pageViews / 2 ** (index + 1))
		}));
	return {
		isEstimate: days === 90,
		totals,
		previousTotals: {
			visits: Math.round(totals.visits * 0.8),
			pageViews: Math.round(totals.pageViews * 1.1),
			isEstimate: true
		},
		daily,
		pages: breakdown(['/', '/news', '/gallery', '/gallery/season5']),
		referrers: breakdown(['', 'www.google.com', 'discord.com']),
		countries: breakdown(['CA', 'US', 'GB', 'XX']),
		devices: breakdown(['desktop', 'mobile', 'tablet']),
		browsers: breakdown(['Chrome', 'ChromeMobile', 'Firefox']),
		operatingSystems: breakdown(['Windows', 'Android', 'iOS']),
		pageFlows: [
			{ from: '/', to: '/gallery', pageViews: 42 },
			{ from: '/gallery', to: '/gallery/season5', pageViews: 31 }
		]
	};
}
