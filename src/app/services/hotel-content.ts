import { Injectable, signal } from '@angular/core';

export interface HotelRoomImage {
  src: string;
  alt: string;
  fit: 'cover' | 'contain';
}

export interface HotelRoom {
  id: string;
  name: string;
  guests: string;
  tagline: string;
  description: string;
  capacity: string;
  bed: string;
  floorArea: string;
  rate: string;
  rateNote: string;
  badges: string[];
  amenities: string[];
  images: HotelRoomImage[];
}

export interface HotelPhoto {
  id: string;
  caption: string;
  alt: string;
  src: string;
  fit?: 'cover' | 'contain';
}

export interface StayAddOn {
  id: string;
  title: string;
  category: 'water' | 'resort';
  duration: string;
  description: string;
  image: string;
  imageAlt: string;
}

@Injectable({ providedIn: 'root' })
export class HotelContent {
  readonly rooms: HotelRoom[] = [
    {
      id: 'standard',
      name: 'Standard Room',
      guests: '2 guests',
      tagline: 'Cozy, air-conditioned comfort just steps from the beach.',
      description:
        'Designed for divers, backpackers, and couples looking for a clean, quiet retreat after a day of snorkeling or canyoneering. Features modern essentials with warm local accents.',
      capacity: '2 Adults (1 extra floor mattress available upon request)',
      bed: '1 Queen-size bed',
      floorArea: '22 sqm',
      rate: '₱2,200',
      rateNote: 'Good for 2 pax',
      badges: ['Best Value'],
      amenities: [
        'Split-type air conditioning',
        'Private en-suite bathroom with hot & cold shower',
        'Free high-speed Wi-Fi',
        'Fresh bath & beach towels',
        'Clothes rack & luggage bench',
        'Complimentary bottled water & coffee kit',
      ],
      images: [
        {
          src: '/images/standard-room-wide.png',
          alt: 'Standard room with a queen bed and a sitting area',
          fit: 'contain',
        },
        {
          src: '/images/standard-room-detail.png',
          alt: 'Standard room queen bed with fresh linens and pillows',
          fit: 'contain',
        },
        {
          src: '/images/standard-room.png',
          alt: 'Standard guest room with a double bed and tiled floor',
          fit: 'contain',
        },
      ],
    },
    {
      id: 'bamboo-suite',
      name: 'Bamboo Suite',
      guests: '2–3 guests',
      tagline: 'Native Filipino craftsmanship meets modern boutique luxury.',
      description:
        'Built with locally sourced treated bamboo and woven amakan ceilings, this spacious suite features a private veranda overlooking the tropical garden—perfect for relaxing or catching up on remote work.',
      capacity: '2 Adults + 1 Child (or 3 Adults with extra bed)',
      bed: '1 King-size bed + Daybed lounge',
      floorArea: '34 sqm',
      rate: '₱3,500',
      rateNote: 'Includes plated breakfast for 2',
      badges: ['Most Popular', 'Breakfast Included'],
      amenities: [
        'Private veranda with outdoor seating & hammock',
        'Split-type air conditioning & ceiling fan',
        'En-suite rain shower with hot & cold water',
        'Dedicated work desk & fast fiber Wi-Fi',
        'Mini-fridge & electric kettle',
        'In-room safety deposit box',
        'Complimentary plated breakfast for two',
      ],
      images: [
        {
          src: '/images/bamboo-suite-interior.png',
          alt: 'Bamboo suite bedroom with a canopy bed and woven wood details',
          fit: 'contain',
        },
        {
          src: '/images/bamboo-suite-bathroom.png',
          alt: 'Bamboo suite bathroom with a walk-in shower and natural finishes',
          fit: 'contain',
        },
        {
          src: '/images/bamboo-suite.png',
          alt: 'Bamboo suite with a bed, woven walls and a small lounge area',
          fit: 'contain',
        },
      ],
    },
    {
      id: 'bamboo-cottage',
      name: 'Bamboo Cottage',
      guests: '4–6 guests',
      tagline: 'Your own private island bungalow for families and barkadas.',
      description:
        'A standalone, elevated native cottage surrounded by coconut palms just meters from the shoreline. Enjoy generous indoor-outdoor living space, a wide front porch for sunset drinks, and plenty of room for the whole group.',
      capacity: '4 to 6 Guests',
      bed: '2 Queen-size beds + 1 Pull-out sofa bed',
      floorArea: '48 sqm',
      rate: '₱5,200',
      rateNote: 'Includes plated breakfast for 4',
      badges: ['Best for Groups', 'Beachfront Access'],
      amenities: [
        'Standalone private cottage with spacious front porch & dining table',
        'Outdoor rinse-off shower & drying rack for dive/snorkel gear',
        'Split-type air conditioning in sleeping area',
        'Spacious private bathroom with hot & cold shower',
        'Mini-fridge, coffee/tea station, & complimentary drinking water',
        'Free high-speed Wi-Fi & smart TV',
        'Complimentary plated breakfast for four',
      ],
      images: [
        {
          src: '/images/bamboo-cottage-lounge.png',
          alt: 'Bamboo cottage lounge with built-in seating and a timber interior',
          fit: 'contain',
        },
        {
          src: '/images/bamboo-cottage-interior.png',
          alt: 'Bamboo cottage wash area with natural materials and a thatched roof',
          fit: 'contain',
        },
        {
          src: '/images/cabin-porch.png',
          alt: 'Thatched bamboo cottage with a shaded wooden porch',
          fit: 'contain',
        },
      ],
    },
  ];

  readonly photos: HotelPhoto[] = [
    {
      id: 'cottage',
      caption: 'Cottages among the palms',
      alt: 'Thatched bungalow surrounded by tropical palms',
      src: '/images/cottage-exterior.png',
    },
    {
      id: 'bamboo-room',
      caption: 'A bamboo hideaway',
      alt: 'Warm bamboo suite with a bed and a sitting area',
      src: '/images/bamboo-suite.png',
    },
    {
      id: 'pool',
      caption: 'Poolside afternoons',
      alt: 'Outdoor pool beside a wooden sun deck',
      src: '/images/poolside-deck.png',
    },
    {
      id: 'garden',
      caption: 'A little closer to the beach',
      alt: 'Beachfront garden path framed by palm trees',
      src: '/images/beachfront-garden.png',
    },
    {
      id: 'restaurant',
      caption: 'The restaurant',
      alt: 'Open-air restaurant with a timber roof and warm lighting',
      src: '/images/restaurant-interior.png',
    },
    {
      id: 'lounge',
      caption: 'Gather in the garden',
      alt: 'Outdoor lounge seating among the palms',
      src: '/images/courtyard-lounge.png',
      fit: 'contain',
    },
    {
      id: 'beachfront-dining',
      caption: 'A table by the sea',
      alt: 'Outdoor dining tables beside clear turquoise water',
      src: '/images/beachfront-restaurant.png',
    },
  ];

  readonly addOns: StayAddOn[] = [
    {
      id: 'sardine-run',
      title: 'Sardine run snorkel',
      category: 'water',
      duration: 'A memorable morning',
      description: 'Ask about a local guide and the best time to snorkel near Moalboal’s famous sardine shoal.',
      image: '/images/sardine-run-snorkel.png',
      imageAlt: 'Snorkeler surrounded by a vast school of sardines underwater',
    },
    {
      id: 'turtle-watch',
      title: 'Sea turtle watching',
      category: 'water',
      duration: 'Go at the sea’s pace',
      description: 'Find out about respectful, guided turtle encounters and current sea conditions.',
      image: '/images/sea-turtle-watching.png',
      imageAlt: 'Divers swimming above coral reefs alongside sea turtles',
    },
    {
      id: 'reef-swim',
      title: 'A guided reef swim',
      category: 'water',
      duration: 'Easy island adventure',
      description: 'Ask the team about nearby snorkeling spots, equipment and trusted local guides.',
      image: '/images/guided-reef-swim.png',
      imageAlt: 'Scuba diver exploring a colorful tropical coral reef',
    },
    {
      id: 'poolside',
      title: 'Poolside afternoons',
      category: 'resort',
      duration: 'A quiet afternoon',
      description: 'Take a refreshing dip, then unwind on the timber deck between coastal adventures.',
      image: '/images/poolside-deck.png',
      imageAlt: 'Outdoor swimming pool beside a wooden sun deck',
    },
    {
      id: 'restaurant',
      title: 'The open-air restaurant',
      category: 'resort',
      duration: 'A meal under the palms',
      description: 'Settle in for a relaxed meal at the resort restaurant and ask about current menu options.',
      image: '/images/restaurant-interior.png',
      imageAlt: 'Warmly lit open-air restaurant with a timber roof',
    },
    {
      id: 'sunset-dinner',
      title: 'A slow sunset dinner',
      category: 'resort',
      duration: 'An evening at the restaurant',
      description: 'Ask about dinner service, menu options and a table for your evening by the sea.',
      image: '/images/sunset-dinner.png',
      imageAlt: 'Sunset dinner table set beside the sea',
    },
  ];

  readonly selectedRoom = signal<HotelRoom>(this.rooms[1]);
  readonly selectedAddOn = signal<StayAddOn | null>(null);
  readonly messengerUrl = 'https://m.me/amihancove';
  readonly whatsappUrl =
    'https://wa.me/639170000000?text=Hello%20Amihan%20Cove%2C%20I%27d%20like%20to%20ask%20about%20a%20stay.';
  readonly email = 'stay@amihancove.example';
  readonly phone = '+63 917 000 0000';

  selectRoom(room: HotelRoom): void {
    this.selectedRoom.set(room);
  }

  selectAddOn(addOn: StayAddOn): void {
    this.selectedAddOn.set(addOn);
  }
}
