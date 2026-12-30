import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';
import { CONTACT_EMAIL } from '../config/site';

/** Answered by the contact Worker, on the site's own origin. */
const CONTACT_URL = '/api/contact';

const SEND_FAILED_MESSAGE = `That didn't go through. Try again in a minute, or email us at ${CONTACT_EMAIL}.`;

export type ReplyMethod = 'email' | 'discord';

/** The Worker checks every field, so they're sent as typed. */
export interface ContactRequest {
	replyBy: ReplyMethod;
	/** An email address or Discord username, depending on `replyBy`. */
	contact: string;
	topic: string;
	message: string;
	turnstileToken: string;
}

export type ContactFieldErrors = Partial<
	Record<'replyBy' | 'contact' | 'topic' | 'message', string>
>;

interface ContactErrorResponse {
	error: { code: string; message: string; fields?: ContactFieldErrors };
}

export type ContactResult =
	| { status: 'sent' }
	| { status: 'failed'; message: string; fieldErrors: ContactFieldErrors };

@Injectable({ providedIn: 'root' })
export class ContactApi {
	private http = inject(HttpClient);

	/** Never errors: a failure is a result with the message to show. */
	public sendQuestion(request: ContactRequest): Observable<ContactResult> {
		return this.http.post(CONTACT_URL, request).pipe(
			map((): ContactResult => ({ status: 'sent' })),
			catchError((error: HttpErrorResponse) => of(toFailure(error)))
		);
	}
}

/** The body is only the Worker's JSON if the request reached it. */
function toFailure({ error: body }: HttpErrorResponse): ContactResult {
	const failure = (body as Partial<ContactErrorResponse> | null)?.error;
	return {
		status: 'failed',
		message: failure?.message ?? SEND_FAILED_MESSAGE,
		fieldErrors: failure?.fields ?? {}
	};
}
