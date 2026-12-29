import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { SiteAnalytics } from 'src/app/core/api/api-responses';
import { environment } from 'src/environments/environment';
import { EDITOR_REQUEST_OPTIONS } from '../editor-content/editor-request-options';
import { AnalyticsPeriod } from './analytics-periods';

/** The site's visitor analytics (`/editor/analytics`, logged in). */
@Service()
export class AnalyticsApi {
	private readonly http = inject(HttpClient);

	public fetchAnalytics(days: AnalyticsPeriod): Observable<SiteAnalytics> {
		return this.http.get<SiteAnalytics>(
			`${environment.API_URL}/editor/analytics`,
			{ ...EDITOR_REQUEST_OPTIONS, params: { days } }
		);
	}
}
