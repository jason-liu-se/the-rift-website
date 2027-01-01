import { Component, ViewEncapsulation, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { publishScrollbarGap } from './core/layout/publish-scrollbar-gap';
import { SessionEndWatcher } from './core/layout/session-ended/session-end-watcher';
import { ThemeStore } from './core/theme/theme-store';

@Component({
	selector: 'app-root',
	templateUrl: './app.html',
	styleUrls: ['./app.scss'],
	// app.scss holds the theme tokens, which are global.
	encapsulation: ViewEncapsulation.None,
	imports: [RouterOutlet]
})
export class App {
	title = 'the-rift-site';

	constructor() {
		// Before the first navigation, so a fresh load's expired session is told.
		inject(SessionEndWatcher).start();
		publishScrollbarGap();
		// No component reads it yet, and it must follow the device from the start.
		inject(ThemeStore);
	}
}
