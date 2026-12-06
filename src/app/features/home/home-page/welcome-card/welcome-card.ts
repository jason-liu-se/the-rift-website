import { Component, Input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
	selector: 'app-welcome-card',
	templateUrl: './welcome-card.html',
	styleUrls: ['./welcome-card.scss'],
	imports: [MatIcon]
})
export class WelcomeCard {
	@Input() public desc = '';
	@Input() public headerUrl = '';
	@Input() public headerAlt = '';
}
