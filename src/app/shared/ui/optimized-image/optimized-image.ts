import { IMAGE_LOADER, NgOptimizedImage } from '@angular/common';
import {
	Component,
	ElementRef,
	InjectionToken,
	afterNextRender,
	booleanAttribute,
	computed,
	inject,
	input,
	untracked,
	viewChild
} from '@angular/core';
import { IMAGE_WIDTHS } from 'src/app/core/config/images';

/** `480w, 960w, 1920w`: the only widths an image is offered at. */
const SRCSET = Object.values(IMAGE_WIDTHS)
	.map((width) => `${width}w`)
	.join(', ');

/**
 * Sources whose resized versions failed on this page load. Later images with
 * the same source start on the original, because the browser can mark a URL
 * that already failed as broken again without firing `error`, so
 * `useOriginal()` would never run (seen in Chrome after navigating back to a
 * page).
 */
const FAILED_SOURCES = new InjectionToken('FAILED_SOURCES', {
	providedIn: 'root',
	factory: () => new Set<string>()
});

/**
 * An image resized to WebP by Cloudflare (see `cloudflareImageLoader`), which
 * fills its nearest positioned ancestor. Style it from the parent with
 * `--image-fit` (default `cover`) and `--image-position` (default `center`).
 *
 * If the resized versions fail, e.g. once the month's free transformations run
 * out (`onerror=redirect` only rescues images on this site's domain), it shows
 * the original file instead.
 */
@Component({
	selector: 'app-optimized-image',
	imports: [NgOptimizedImage],
	templateUrl: './optimized-image.html',
	styleUrl: './optimized-image.scss'
})
export class OptimizedImage {
	private readonly imageLoader = inject(IMAGE_LOADER);
	private readonly failedSources = inject(FAILED_SOURCES);

	public readonly src = input.required<string>();
	public readonly alt = input('');
	/** Load first and eagerly: for the page's largest image above the fold (LCP). */
	public readonly priority = input(false, { transform: booleanAttribute });
	/** Serve the original file, unresized: for full-screen views. */
	public readonly original = input(false, { transform: booleanAttribute });
	/**
	 * How wide the image shows, as in `<img sizes>`. Only a fallback for a
	 * lazy image: browsers that can measure its box (`sizes="auto"`) do.
	 */
	public readonly sizes = input('100vw');
	/**
	 * How wide the image is drawn before cropping, for a box much narrower than
	 * the image's shape. Replaces `sizes` and the browser's own measurement,
	 * which only sees the box and would load a file too small.
	 */
	public readonly uncroppedSizes = input<string>();

	protected readonly srcset = SRCSET;
	/** On a `<source>`, as `NgOptimizedImage` adds `auto` to a lazy `<img>`. */
	protected readonly uncroppedSrcset = computed(() =>
		this.uncroppedSizes() && !this.serveOriginal()
			? Object.values(IMAGE_WIDTHS)
					.map(
						(width) =>
							`${this.imageLoader({ src: this.src(), width })} ${width}w`
					)
					.join(', ')
			: undefined
	);
	/**
	 * Read once: `NgOptimizedImage` doesn't allow `loaderParams` to change after
	 * init, so neither a later failure nor a new `src` may flip it.
	 */
	protected readonly serveOriginal = computed(
		() => this.original() || this.failedSources.has(untracked(this.src))
	);

	private readonly image =
		viewChild.required<ElementRef<HTMLImageElement>>('image');
	private readonly source =
		viewChild<ElementRef<HTMLSourceElement>>('source');

	constructor() {
		// A server-rendered image can fail before hydration adds the listener.
		afterNextRender(() => {
			const image = this.image().nativeElement;
			if (image.complete && image.naturalWidth === 0) {
				this.useOriginal();
			}
		});
	}

	/** Without any `srcset`, the browser loads `src`: the original file. */
	protected useOriginal(): void {
		if (!this.original()) {
			this.failedSources.add(this.src());
		}
		this.source()?.nativeElement.removeAttribute('srcset');
		this.image().nativeElement.removeAttribute('srcset');
	}
}
