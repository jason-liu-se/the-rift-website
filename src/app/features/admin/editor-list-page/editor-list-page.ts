import { Component, computed, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink, RouterOutlet } from '@angular/router';
import { EditorContentType } from 'src/app/core/api/api-requests';
import { EDITOR_TYPES } from '../editor-type-configs';
import { EditorList } from '../editor-list/editor-list';
import { BULK_ACTION_HOST } from '../editor-list/bulk-action-host';
import { EditorListActions } from '../editor-list/editor-list-actions';
import { EditorListStore } from '../editor-list/editor-list-store';
import { ToolHeader } from '../tool-header/tool-header';

/**
 * One tool, at /admin/<type>: its heading with Collections and New (Upload
 * for types added in bulk), and its list, with those and editing in modals
 * (child routes) over it.
 */
@Component({
	selector: 'app-editor-list-page',
	templateUrl: './editor-list-page.html',
	styleUrl: './editor-list-page.scss',
	imports: [
		EditorList,
		MatButton,
		MatIcon,
		RouterLink,
		RouterOutlet,
		ToolHeader
	],
	providers: [
		EditorListStore,
		EditorListActions,
		{ provide: BULK_ACTION_HOST, useExisting: EditorListActions }
	]
})
export class EditorListPage {
	/** From the URL. */
	public readonly type = input.required<EditorContentType>();

	protected readonly config = computed(() => EDITOR_TYPES[this.type()]);
}
