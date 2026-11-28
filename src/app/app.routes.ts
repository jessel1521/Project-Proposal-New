import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((page) => page.Home),
    data: {
      title: 'Amihan Cove | Beachfront stay in Moalboal, Cebu',
      description: 'Discover the rooms, coastal experiences and restaurant at Amihan Cove, a sample beachfront stay in Moalboal, Cebu.',
    },
  },
  {
    path: 'rooms',
    loadComponent: () => import('./pages/rooms/rooms').then((page) => page.Rooms),
    data: {
      title: 'Rooms | Amihan Cove, Moalboal',
      description: 'Explore the sample Standard Room, Bamboo Suite and private Bamboo Cottage at Amihan Cove.',
    },
  },
  {
    path: 'tours',
    loadComponent: () => import('./pages/tours/tours').then((page) => page.Tours),
    data: {
      title: 'Tours & Add-ons | Amihan Cove, Moalboal',
      description: 'Ask about sardine run snorkeling, sea turtle watching, reef swims and a relaxed restaurant dinner near Moalboal.',
    },
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then((page) => page.Contact),
    data: {
      title: 'Contact & Location | Amihan Cove, Moalboal',
      description: 'Contact Amihan Cove directly by Messenger, WhatsApp or email and find the approximate Panagsama Beach area.',
    },
  },
  { path: '**', redirectTo: '' },
];
