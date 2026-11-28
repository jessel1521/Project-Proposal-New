import { Component, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HotelContent, type StayAddOn } from '../../services/hotel-content';

@Component({
  imports: [RouterLink],
  selector: 'app-tours',
  styleUrl: './tours.scss',
  templateUrl: './tours.html',
})
export class Tours {
  activeCategory: 'all' | 'water' | 'resort' = 'all';
  activePhotoIndex = 0;
  lightboxOpen = false;

  constructor(readonly hotel: HotelContent) {}

  get visibleAddOns(): StayAddOn[] {
    return this.activeCategory === 'all'
      ? this.hotel.addOns
      : this.hotel.addOns.filter((addOn) => addOn.category === this.activeCategory);
  }

  get activePhoto() {
    return this.hotel.photos[this.activePhotoIndex];
  }

  get photoNumber(): string {
    return String(this.activePhotoIndex + 1).padStart(2, '0');
  }

  setCategory(category: 'all' | 'water' | 'resort'): void {
    this.activeCategory = category;
  }

  showPhoto(index: number): void {
    this.activePhotoIndex = (index + this.hotel.photos.length) % this.hotel.photos.length;
  }

  nextPhoto(): void {
    this.showPhoto(this.activePhotoIndex + 1);
  }

  previousPhoto(): void {
    this.showPhoto(this.activePhotoIndex - 1);
  }

  openLightbox(index: number): void {
    this.showPhoto(index);
    this.lightboxOpen = true;
  }

  closeLightbox(): void {
    this.lightboxOpen = false;
  }

  chooseAddOn(addOn: StayAddOn): void {
    this.hotel.selectAddOn(addOn);
  }

  @HostListener('document:keydown', ['$event'])
  handleGalleryKeys(event: KeyboardEvent): void {
    if (!this.lightboxOpen) return;

    if (event.key === 'Escape') {
      this.closeLightbox();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.nextPhoto();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.previousPhoto();
    }
  }
}
