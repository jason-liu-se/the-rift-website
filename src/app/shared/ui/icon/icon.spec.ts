import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { icons, type IconNode } from 'lucide';
import { Icon } from './icon';

// One shape per tag Lucide uses, with every attribute it gives that tag.
function everyShapeLucideDraws(): IconNode {
	const shapes = new Map<
		string,
		Record<string, string | number | undefined>
	>();
	for (const icon of Object.values(icons)) {
		for (const [tag, attributes] of icon) {
			shapes.set(tag, { ...shapes.get(tag), ...attributes });
		}
	}
	return [...shapes];
}

@Component({
	imports: [Icon],
	template: `<svg [appIcon]="shapes"></svg>`
})
class EveryShapeIcon {
	protected readonly shapes = everyShapeLucideDraws();
}

describe('Icon', () => {
	it('draws every element and attribute Lucide uses', () => {
		const fixture = TestBed.createComponent(EveryShapeIcon);
		fixture.detectChanges();

		const svg = (fixture.nativeElement as Element).querySelector('svg')!;
		const drawn = Array.from(svg.children, (element) => [
			element.localName,
			Object.fromEntries(
				Array.from(element.attributes, ({ name, value }) => [
					name,
					value
				])
			)
		]);
		expect(drawn).toEqual(everyShapeLucideDraws());
	});
});
