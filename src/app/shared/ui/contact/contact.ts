import { Component } from '@angular/core';
import { CONTACT_EMAIL } from '../../../core/config/site';
import { ContactForm } from './contact-form/contact-form';

@Component({
	selector: 'app-contact',
	templateUrl: './contact.html',
	styleUrls: ['./contact.scss'],
	imports: [ContactForm]
})
export class Contact {
	public readonly contactEmail = CONTACT_EMAIL;
}
