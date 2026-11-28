import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { routes } from './app.routes';
import { Rooms } from './pages/rooms/rooms';
import { Tours } from './pages/tours/tours';
import { HotelContent } from './services/hotel-content';

describe('hotel website routes and selection', () => {
  it('provides the four requested pages', () => {
    expect(routes.map((route) => route.path).filter((path) => path !== '**')).toEqual([
      '',
      'rooms',
      'tours',
      'contact',
    ]);
  });

  it('retains the selected room and add-on for the inquiry page', () => {
    const hotel = TestBed.inject(HotelContent);
    const room = hotel.rooms[0];
    const addOn = hotel.addOns[0];

    hotel.selectRoom(room);
    hotel.selectAddOn(addOn);

    expect(hotel.selectedRoom()).toBe(room);
    expect(hotel.selectedAddOn()).toBe(addOn);
  });

  it('provides the supplied room rates, specs, and badges', () => {
    const rooms = TestBed.inject(HotelContent).rooms;

    expect(rooms.map((room) => room.images.length)).toEqual([3, 3, 3]);
    expect(rooms.map((room) => room.images[0].src)).toEqual([
      '/images/standard-room-wide.png',
      '/images/bamboo-suite-interior.png',
      '/images/bamboo-cottage-lounge.png',
    ]);
    expect(rooms.map(({ rate, capacity, bed, floorArea, badges }) => ({
      rate,
      capacity,
      bed,
      floorArea,
      badges,
    }))).toEqual([
      {
        rate: '₱2,200',
        capacity: '2 Adults (1 extra floor mattress available upon request)',
        bed: '1 Queen-size bed',
        floorArea: '22 sqm',
        badges: ['Best Value'],
      },
      {
        rate: '₱3,500',
        capacity: '2 Adults + 1 Child (or 3 Adults with extra bed)',
        bed: '1 King-size bed + Daybed lounge',
        floorArea: '34 sqm',
        badges: ['Most Popular', 'Breakfast Included'],
      },
      {
        rate: '₱5,200',
        capacity: '4 to 6 Guests',
        bed: '2 Queen-size beds + 1 Pull-out sofa bed',
        floorArea: '48 sqm',
        badges: ['Best for Groups', 'Beachfront Access'],
      },
    ]);
  });

  it('filters add-ons by experience type', () => {
    const tours = new Tours(TestBed.inject(HotelContent));

    tours.setCategory('resort');

    expect(tours.visibleAddOns.map((addOn) => addOn.id)).toEqual([
      'poolside',
      'restaurant',
      'sunset-dinner',
    ]);
  });

  it('opens and navigates the room photo viewer', () => {
    const rooms = new Rooms(TestBed.inject(HotelContent));

    rooms.openLightbox(0);
    expect(rooms.lightboxOpen).toBe(true);
    expect(rooms.activeRoom.id).toBe('standard');
    expect(rooms.activeImage.src).toBe('/images/standard-room-wide.png');
    expect(rooms.roomPhotoNumber).toBe('01 / 03');

    rooms.nextRoomImage();
    expect(rooms.activeImage.src).toBe('/images/standard-room-detail.png');

    rooms.previousRoomImage();
    expect(rooms.activeImage.src).toBe('/images/standard-room-wide.png');

    rooms.closeLightbox();
    expect(rooms.lightboxOpen).toBe(false);
  });
});
