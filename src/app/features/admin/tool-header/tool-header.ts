import { Component, input } from '@angular/core';

/** A tool's heading, which AdminPage focuses, with its projected controls. */
@Component({
	selector: 'app-tool-header',
	templateUrl: './tool-header.html',
	styleUrl: './tool-header.scss'
})
export class ToolHeader {
	public readonly label = input.required<string>();
}
