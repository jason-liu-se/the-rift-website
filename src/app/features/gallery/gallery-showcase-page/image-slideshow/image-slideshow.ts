import {
	Component,
	Input,
	OnInit,
	ChangeDetectionStrategy
} from '@angular/core';
import { GalleryImage } from 'src/app/core/api/api-responses';
import { MatIcon } from '@angular/material/icon';
import { OptimizedImage } from 'src/app/shared/ui/optimized-image/optimized-image';

@Component({
	selector: 'app-image-slideshow',
	templateUrl: './image-slideshow.html',
	styleUrls: ['./image-slideshow.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [MatIcon, OptimizedImage]
})
export class ImageSlideshow implements OnInit {
	@Input({ required: true }) public captionedImages!: GalleryImage[];
	@Input() public startingIndex = 0;

	public index = 0;

	public isPrevDisabled = false;
	public isNextDisabled = false;

	ngOnInit(): void {
		this.index = this.startingIndex;

		// defaulting values for an empty captionedImages array
		if (this.captionedImages.length <= 0) {
			this.captionedImages = [
				{ id: '', imageUrl: '', caption: '', tags: [] }
			];
		}

		// updating button states
		if (this.index <= 0) {
			this.isPrevDisabled = true;
		}

		if (this.index >= this.captionedImages.length - 1) {
			this.isNextDisabled = true;
		}
	}

	public handleClickPrev(): void {
		this.index--;

		if (this.index <= 0) {
			this.index = 0;
			this.isPrevDisabled = true;
		}

		if (this.index < this.captionedImages.length - 1) {
			this.isNextDisabled = false;
		}
	}

	public handleClickNext(): void {
		this.index++;

		if (this.index >= this.captionedImages.length - 1) {
			this.index = this.captionedImages.length - 1;
			this.isNextDisabled = true;
		}

		if (this.index > 0) {
			this.isPrevDisabled = false;
		}
	}
}
