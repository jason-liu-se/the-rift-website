/** Public: the secret key it pairs with is in the contact Worker. */
export const TURNSTILE_SITE_KEY = '0x4AAAAAAHIrrKj0zQYd_WNs';

/** Cloudflare's test key, which passes on any hostname, for development. */
export const TURNSTILE_TEST_SITE_KEY = '1x00000000000000000000AA';

/** The contact Worker only accepts tokens made for this action. */
export const CONTACT_TURNSTILE_ACTION = 'contact';

/** Copied from the contact Worker (its src/config.ts), which enforces it. */
export const MAX_CONTACT_MESSAGE_LENGTH = 4000;

/**
 * Copied from the contact Worker (its src/contact-form/contact-form.ts), which
 * rejects others.
 */
export const CONTACT_TOPICS = [
	'Joining',
	'The server',
	'Old worlds and downloads',
	'Photos and credits',
	'Ban appeals',
	'My information',
	'Other'
] as const;
