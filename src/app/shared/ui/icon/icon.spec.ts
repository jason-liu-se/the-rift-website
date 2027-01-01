import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { icons, type IconNode } from 'lucide';
import { Icon } from './icon';

// One shape per tag Lucide uses, with every attribute it gives that tag. The
// values are made up, so that swapped bindings can't pass.
function everyShapeLucideDraws(): IconNode {
	const shapes = new Map<string, Record<string, string>>();
	for (const icon of Object.values(icons)) {
		for (const [tag, attributes] of icon) {
			const shape = shapes.get(tag) ?? {};
			for (const name of Object.keys(attributes)) {
				shape[name] = `${tag}-${name}`;
			}
			shapes.set(tag, shape);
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
		expect(svg.getAttribute('aria-hidden')).toBe('true');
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
