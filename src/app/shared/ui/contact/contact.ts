import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CONTACT_EMAIL } from '../../../core/config/site';

@Component({
	selector: 'app-contact',
	templateUrl: './contact.html',
	changeDetection: ChangeDetectionStrategy.Eager,
	styleUrls: ['./contact.scss']
})
export class Contact {
	public readonly contactEmail = CONTACT_EMAIL;
}
