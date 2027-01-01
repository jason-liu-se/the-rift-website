import { PhotoShades } from './photo-shades';

/**
 * The sets for posts without a photo, from the design (`DESIGN.md` "News posts"). They're here
 * rather than in the SCSS palette because code picks one per item.
 */
export const FIXED_SHADES = {
	green: { bright: '#1d7038', deep: '#12401f', edge: '#0a2612' },
	teal: { bright: '#04707a', deep: '#013a40', edge: '#012327' },
	blue: { bright: '#3150b5', deep: '#1a2a6c', edge: '#0f1a49' },
	red: { bright: '#a82a48', deep: '#5c1226', edge: '#390a17' }
} satisfies Record<string, PhotoShades>;

/** Reordering these changes the colour of existing posts. */
const ASSIGNABLE_SHADES: readonly PhotoShades[] = [
	FIXED_SHADES.green,
	FIXED_SHADES.teal,
	FIXED_SHADES.blue,
	FIXED_SHADES.red
];

/** An item's set, picked from its ID alone, so it never changes. */
export function fixedShadesFor(id: string): PhotoShades {
	return ASSIGNABLE_SHADES[hashId(id) % ASSIGNABLE_SHADES.length];
}

/** FNV-1a, then mixed so IDs that differ only at the end don't follow a pattern. */
function hashId(id: string): number {
	let hash = 0x811c9dc5;
	for (let index = 0; index < id.length; index++) {
		hash = Math.imul(hash ^ id.charCodeAt(index), 0x01000193);
	}
	hash = Math.imul(hash ^ (hash >>> 16), 0x45d9f3b);
	return (hash ^ (hash >>> 16)) >>> 0;
}
