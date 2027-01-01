/** The shades a news post or open photo shows, each dark enough for light text. */
export interface PhotoShades {
	/** A post's title block. */
	bright: string;
	/** A post's text part, or the panel beside an open photo. */
	deep: string;
	/** The hard edge along the bottom. */
	edge: string;
}
