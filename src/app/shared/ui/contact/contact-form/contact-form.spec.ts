import { provideHttpClient } from '@angular/common/http';
import {
	HttpTestingController,
	provideHttpClientTesting
} from '@angular/common/http/testing';
import {
	ComponentFixture,
	DeferBlockBehavior,
	DeferBlockState,
	TestBed
} from '@angular/core/testing';

import {
	Turnstile,
	TurnstileState
} from '../../../../core/turnstile/turnstile';
import { renderComponent } from '../../../../testing/render-component';
import { ContactForm } from './contact-form';

describe('ContactForm', () => {
	let fixture: ComponentFixture<ContactForm>;
	let form: HTMLElement;
	let http: HttpTestingController;
	let reportCheck: (state: TurnstileState) => void;
	const showCheck = vi.fn<Turnstile['showCheck']>();

	beforeEach(async () => {
		showCheck
			.mockReset()
			.mockImplementation((_container, _action, report) => {
				reportCheck = report;
				return () => undefined;
			});
		TestBed.configureTestingModule({
			deferBlockBehavior: DeferBlockBehavior.Manual,
			providers: [
				provideHttpClient(),
				provideHttpClientTesting(),
				{ provide: Turnstile, useValue: { showCheck } }
			]
		});
		http = TestBed.inject(HttpTestingController);
		fixture = renderComponent(ContactForm);
		form = fixture.nativeElement;
		// Attached so fields can receive focus.
		document.body.append(form);
		const [check] = await fixture.getDeferBlocks();
		await check.render(DeferBlockState.Complete);
		reportCheck({ status: 'passed', token: 'token-1' });
	});

	afterEach(() => {
		http.verify();
		form.remove();
	});

	const getField = (name: string) =>
		form.querySelector<HTMLInputElement>(`[name="${name}"]`)!;

	async function settle(): Promise<void> {
		await fixture.whenStable();
		fixture.detectChanges();
		// Runs afterNextRender hooks, which move focus.
		TestBed.tick();
	}

	async function submit(): Promise<void> {
		getField('contact').value = 'sam@example.com';
		getField('topic').value = 'Joining';
		getField('message').value = 'How do I join?';
		form.querySelector('button')!.click();
		await settle();
	}

	async function answer(status: number, body: object): Promise<void> {
		http.expectOne('/api/contact').flush(body, {
			status,
			statusText: 'Status'
		});
		await settle();
	}

	it('sends the question once, then thanks the visitor and clears the form', async () => {
		await submit();
		await submit();

		const request = http.expectOne('/api/contact');
		expect(request.request.body).toEqual({
			replyBy: 'email',
			contact: 'sam@example.com',
			topic: 'Joining',
			message: 'How do I join?',
			turnstileToken: 'token-1'
		});
		request.flush({ ok: true, ref: 'K7PM' });
		await settle();

		expect(form.textContent).toContain(
			"Got it. We'll get back to you soon."
		);
		expect(getField('message').value).toBe('');
	});

	it('shows a field error with its field, keeping what was typed', async () => {
		await submit();
		await answer(400, {
			error: {
				code: 'VALIDATION_FAILED',
				message: 'Not quite right.',
				fields: { contact: 'Not quite right.' }
			}
		});

		const contact = getField('contact');
		const description = document.getElementById(
			contact.getAttribute('aria-describedby')!
		);
		expect(description?.textContent).toContain('Not quite right.');
		expect(document.activeElement).toBe(contact);
		expect(contact.value).toBe('sam@example.com');
		expect(getField('message').value).toBe('How do I join?');
	});

	it("shows the Worker's message and starts a new check after a failure", async () => {
		await submit();
		await answer(403, {
			error: { code: 'CAPTCHA_FAILED', message: 'Not a person?' }
		});

		expect(form.querySelector('[role="alert"]')?.textContent).toContain(
			'Not a person?'
		);
		expect(showCheck).toHaveBeenCalledTimes(2);
	});

	it('suggests emailing when the Worker never answers', async () => {
		await submit();
		http.expectOne('/api/contact').error(new ProgressEvent('error'));
		await settle();

		expect(form.querySelector('[role="alert"]')?.textContent).toContain(
			"That didn't go through."
		);
	});

	it.each(['checking', 'failed'] as const)(
		'sends nothing while the check is %s',
		async (status) => {
			reportCheck({ status });
			await submit();

			http.expectNone('/api/contact');
			expect(form.querySelector('[role="alert"]')?.textContent).toContain(
				"you're a person"
			);
		}
	);
});
