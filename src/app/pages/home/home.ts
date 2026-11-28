import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HotelContent } from '../../services/hotel-content';

@Component({
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  constructor(readonly hotel: HotelContent) {}
}
