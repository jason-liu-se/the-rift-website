import { MediaMatcher } from '@angular/cdk/layout';
import { inject, Injectable } from '@angular/core';

/** Whether the redesign's animations may play. The one place to switch them off. */
@Injectable({ providedIn: 'root' })
export class Motion {
	private readonly media = inject(MediaMatcher);

	public isAllowed(): boolean {
		return !this.media.matchMedia('(prefers-reduced-motion: reduce)')
			.matches;
	}
}
