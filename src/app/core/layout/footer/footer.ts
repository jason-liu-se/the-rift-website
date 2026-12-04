import { Component, ChangeDetectionStrategy } from '@angular/core';
import { LOGO_PATH } from '../../config/site';

@Component({
	selector: 'app-footer',
	templateUrl: './footer.html',
	changeDetection: ChangeDetectionStrategy.Eager,
	styleUrls: ['./footer.scss']
})
export class Footer {
	public readonly logoPath = LOGO_PATH;
}
