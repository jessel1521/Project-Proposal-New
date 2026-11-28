import { Component, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HotelContent, type HotelRoom } from '../../services/hotel-content';

@Component({
  imports: [RouterLink],
  selector: 'app-rooms',
  styleUrl: './rooms.scss',
  templateUrl: './rooms.html',
})
export class Rooms {
  lightboxOpen = false;
  activeRoomIndex = 0;
  activeImageIndex = 0;

  constructor(readonly hotel: HotelContent) {}

  get activeRoom(): HotelRoom {
    return this.hotel.rooms[this.activeRoomIndex];
  }

  get activeImage() {
    return this.activeRoom.images[this.activeImageIndex];
  }

  get roomPhotoNumber(): string {
    return `${String(this.activeImageIndex + 1).padStart(2, '0')} / ${String(this.activeRoom.images.length).padStart(2, '0')}`;
  }

  openLightbox(index: number): void {
    this.activeRoomIndex = index;
    this.activeImageIndex = 0;
    this.lightboxOpen = true;
  }

  closeLightbox(): void {
    this.lightboxOpen = false;
  }

  nextRoomImage(): void {
    this.activeImageIndex = (this.activeImageIndex + 1) % this.activeRoom.images.length;
  }

  previousRoomImage(): void {
    this.activeImageIndex = (this.activeImageIndex - 1 + this.activeRoom.images.length) % this.activeRoom.images.length;
  }

  @HostListener('document:keydown', ['$event'])
  handleLightboxKeys(event: KeyboardEvent): void {
    if (!this.lightboxOpen) return;

    if (event.key === 'Escape') {
      this.closeLightbox();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.nextRoomImage();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.previousRoomImage();
    }
  }
}
