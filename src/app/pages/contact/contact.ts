import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HotelContent } from '../../services/hotel-content';

interface Inquiry {
  checkIn: string;
  checkOut: string;
  guests: number;
  email: string;
  note: string;
}

function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function dateInputValue(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function dateFromInputValue(value: string): Date {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-contact',
  styleUrl: './contact.scss',
  templateUrl: './contact.html',
})
export class Contact implements OnInit {
  readonly guestOptions = [1, 2, 3, 4, 5, 6];
  readonly minCheckIn = dateInputValue(addDays(new Date(), 1));
  readonly inquiry: Inquiry = {
    checkIn: this.minCheckIn,
    checkOut: dateInputValue(addDays(dateFromInputValue(this.minCheckIn), 2)),
    guests: 2,
    email: '',
    note: '',
  };
  checkOutMin = dateInputValue(addDays(dateFromInputValue(this.inquiry.checkIn), 1));
  inquirySubmitted = false;

  constructor(
    readonly hotel: HotelContent,
    private readonly route: ActivatedRoute,
  ) {}

  get phoneLink(): string {
    return this.hotel.phone.replace(/\s+/g, '');
  }

  ngOnInit(): void {
    const roomId = this.route.snapshot.queryParamMap.get('room');
    const room = this.hotel.rooms.find((candidate) => candidate.id === roomId);
    if (room) this.hotel.selectRoom(room);

    const addOnId = this.route.snapshot.queryParamMap.get('addOn');
    const addOn = this.hotel.addOns.find((candidate) => candidate.id === addOnId);
    if (addOn) this.hotel.selectAddOn(addOn);
  }

  onCheckInChange(): void {
    if (!this.inquiry.checkIn) return;

    const earliestCheckout = dateInputValue(addDays(dateFromInputValue(this.inquiry.checkIn), 1));
    this.checkOutMin = earliestCheckout;
    if (this.inquiry.checkOut < earliestCheckout) this.inquiry.checkOut = earliestCheckout;
  }

  submitInquiry(form: NgForm): void {
    form.control.markAllAsTouched();
    if (form.invalid || this.inquirySubmitted) return;

    this.inquirySubmitted = true;
  }

  resetInquiry(): void {
    this.inquirySubmitted = false;
    this.inquiry.email = '';
    this.inquiry.note = '';
  }
}
