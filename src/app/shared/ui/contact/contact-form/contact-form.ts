import {
	Component,
	ElementRef,
	Injector,
	afterNextRender,
	computed,
	inject,
	isDevMode,
	signal,
	viewChild
} from '@angular/core';
import { NgxTurnstileComponent } from 'ngx-turnstile';
import {
	CONTACT_TOPICS,
	CONTACT_TURNSTILE_ACTION,
	MAX_CONTACT_MESSAGE_LENGTH,
	TURNSTILE_SITE_KEY,
	TURNSTILE_TEST_SITE_KEY
} from '../../../../core/config/contact';
import { CONTACT_EMAIL } from '../../../../core/config/site';
import {
	ContactApi,
	ContactFieldErrors,
	ContactResult,
	ReplyMethod
} from '../../../../core/contact/contact-api';

const NOT_CHECKED_MESSAGE = `We couldn't check that you're a person yet. Try again in a moment, or email us at ${CONTACT_EMAIL}.`;

type SubmissionState =
	{ status: 'editing' } | { status: 'sending' } | ContactResult;

/**
 * Sends a question to the contact Worker. The fields are plain inputs read on
 * submit, so anything typed before the page hydrates is kept.
 */
@Component({
	selector: 'app-contact-form',
	templateUrl: './contact-form.html',
	styleUrl: './contact-form.scss',
	imports: [NgxTurnstileComponent]
})
export class ContactForm {
	private contactApi = inject(ContactApi);
	private injector = inject(Injector);

	private form = viewChild.required<ElementRef<HTMLFormElement>>('form');
	private turnstile = viewChild<NgxTurnstileComponent>('turnstile');

	protected readonly replyBy = signal<ReplyMethod>('email');
	protected readonly submission = signal<SubmissionState>({
		status: 'editing'
	});
	protected readonly messageLength = signal(0);
	/** Until then, submitting would reload the page and lose the message. */
	protected readonly isHydrated = signal(false);
	/** Null until Turnstile passes the visitor, and while it checks again. */
	protected readonly turnstileToken = signal<string | null>(null);

	protected readonly isSending = computed(
		() => this.submission().status === 'sending'
	);
	protected readonly fieldErrors = computed<ContactFieldErrors>(() => {
		const submission = this.submission();
		return submission.status === 'failed' ? submission.fieldErrors : {};
	});
	/** A failure with field errors is explained next to those fields. */
	protected readonly failureMessage = computed(() => {
		const submission = this.submission();
		return submission.status === 'failed' &&
			!Object.keys(submission.fieldErrors).length
			? submission.message
			: '';
	});

	protected readonly excessCharacters = computed(() =>
		Math.max(0, this.messageLength() - MAX_CONTACT_MESSAGE_LENGTH)
	);

	protected readonly maxMessageLength = MAX_CONTACT_MESSAGE_LENGTH;
	protected readonly topics = CONTACT_TOPICS;
	protected readonly turnstileSiteKey = isDevMode()
		? TURNSTILE_TEST_SITE_KEY
		: TURNSTILE_SITE_KEY;
	protected readonly turnstileAction = CONTACT_TURNSTILE_ACTION;

	constructor() {
		afterNextRender(() => {
			// The visitor, or the browser restoring the form, may have filled it.
			this.replyBy.set(this.readField('replyBy') as ReplyMethod);
			this.countMessage();
			this.isHydrated.set(true);
		});
	}

	protected chooseReplyMethod(replyBy: ReplyMethod): void {
		this.replyBy.set(replyBy);
		this.submission.set({ status: 'editing' });
	}

	protected countMessage(): void {
		const message = this.form().nativeElement.querySelector('textarea');
		this.messageLength.set(message?.value.length ?? 0);
	}

	protected sendQuestion(event: Event): void {
		event.preventDefault();
		if (this.isSending()) {
			return;
		}
		const turnstileToken = this.turnstileToken();
		if (!turnstileToken) {
			this.submission.set({
				status: 'failed',
				message: NOT_CHECKED_MESSAGE,
				fieldErrors: {}
			});
			return;
		}

		this.submission.set({ status: 'sending' });
		this.contactApi
			.sendQuestion({
				replyBy: this.replyBy(),
				contact: this.readField('contact'),
				topic: this.readField('topic'),
				message: this.readField('message'),
				turnstileToken
			})
			.subscribe((result) => this.finishSending(result));
	}

	private finishSending(result: ContactResult): void {
		this.submission.set(result);
		// Each token works once.
		this.turnstile()?.reset();
		if (result.status === 'sent') {
			this.form().nativeElement.reset();
			this.replyBy.set('email');
			this.countMessage();
		} else {
			this.focusFirstInvalidField();
		}
	}

	private focusFirstInvalidField(): void {
		afterNextRender(
			() =>
				this.form()
					.nativeElement.querySelector<HTMLElement>(
						'[aria-invalid="true"]'
					)
					?.focus(),
			{ injector: this.injector }
		);
	}

	private readField(name: string): string {
		return String(new FormData(this.form().nativeElement).get(name) ?? '');
	}
}
