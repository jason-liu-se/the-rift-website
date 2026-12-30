import {
	Component,
	ElementRef,
	Injector,
	afterNextRender,
	computed,
	inject,
	signal,
	viewChild
} from '@angular/core';
import {
	CONTACT_TOPICS,
	CONTACT_TURNSTILE_ACTION
} from '../../../../core/config/contact';
import { CONTACT_EMAIL } from '../../../../core/config/site';
import {
	ContactApi,
	ContactFieldErrors,
	ContactResult,
	ReplyMethod
} from '../../../../core/contact/contact-api';
import { TurnstileState } from '../../../../core/turnstile/turnstile';
import { TurnstileWidget } from './turnstile-widget/turnstile-widget';

const STILL_CHECKING_MESSAGE =
	"We're still checking that you're a person. Try again in a moment.";
const CHECK_FAILED_MESSAGE = `We couldn't check that you're a person. Try again, or email us at ${CONTACT_EMAIL}.`;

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
	imports: [TurnstileWidget]
})
export class ContactForm {
	private contactApi = inject(ContactApi);
	private injector = inject(Injector);

	private form = viewChild.required<ElementRef<HTMLFormElement>>('form');
	private check = signal<TurnstileState>({ status: 'checking' });

	protected readonly replyBy = signal<ReplyMethod>('email');
	protected readonly submission = signal<SubmissionState>({
		status: 'editing'
	});
	/** Until then, submitting would reload the page and lose the message. */
	protected readonly isHydrated = signal(false);
	protected readonly checkAttempt = signal(0);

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

	protected readonly topics = CONTACT_TOPICS;
	protected readonly turnstileAction = CONTACT_TURNSTILE_ACTION;

	constructor() {
		afterNextRender(() => {
			// The visitor, or the browser restoring the form, may have chosen.
			this.replyBy.set(this.readField('replyBy') as ReplyMethod);
			this.isHydrated.set(true);
		});
	}

	protected chooseReplyMethod(replyBy: ReplyMethod): void {
		this.replyBy.set(replyBy);
		this.submission.set({ status: 'editing' });
	}

	protected updateCheck(state: TurnstileState): void {
		this.check.set(state);
	}

	protected sendQuestion(event: Event): void {
		event.preventDefault();
		if (this.isSending()) {
			return;
		}
		const check = this.check();
		if (check.status !== 'passed') {
			this.refuseUncheckedVisitor(check.status);
			return;
		}

		this.submission.set({ status: 'sending' });
		this.contactApi
			.sendQuestion({
				replyBy: this.replyBy(),
				contact: this.readField('contact'),
				topic: this.readField('topic'),
				message: this.readField('message'),
				turnstileToken: check.token
			})
			.subscribe((result) => this.finishSending(result));
	}

	private refuseUncheckedVisitor(status: 'checking' | 'failed'): void {
		const hasFailed = status === 'failed';
		this.submission.set({
			status: 'failed',
			message: hasFailed ? CHECK_FAILED_MESSAGE : STILL_CHECKING_MESSAGE,
			fieldErrors: {}
		});
		if (hasFailed) {
			this.startNewCheck();
		}
	}

	private finishSending(result: ContactResult): void {
		this.submission.set(result);
		this.startNewCheck();
		if (result.status === 'sent') {
			this.form().nativeElement.reset();
			this.replyBy.set('email');
		} else {
			this.focusFirstInvalidField();
		}
	}

	private startNewCheck(): void {
		this.checkAttempt.update((attempt) => attempt + 1);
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
