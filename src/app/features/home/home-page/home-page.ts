import { Component } from '@angular/core';
import { WelcomeCard } from './welcome-card/welcome-card';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { SectionCard } from '../../../shared/ui/section-card/section-card';
import { OptimizedImage } from '../../../shared/ui/optimized-image/optimized-image';
import { LOGO_PATH } from 'src/app/core/config/site';
import { ABOUT_PATH, JOIN_PATH } from 'src/app/core/config/site-paths';

@Component({
	selector: 'app-page-home',
	templateUrl: './home-page.html',
	styleUrls: ['./home-page.scss'],
	imports: [WelcomeCard, MatButton, RouterLink, SectionCard, OptimizedImage]
})
export class HomePage {
	public readonly logoPath = LOGO_PATH;
	protected readonly joinPath = JOIN_PATH;
	protected readonly aboutPath = ABOUT_PATH;
	protected readonly backgroundPath =
		'/assets/general-background-images/spawn-walkway-1.v1.webp';
}
