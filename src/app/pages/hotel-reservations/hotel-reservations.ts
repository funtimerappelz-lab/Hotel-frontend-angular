import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { HotelComponent } from '../../hotel/hotel';
@Component({ selector: 'app-hotel-reservations', standalone: true, imports: [CommonModule], templateUrl: './hotel-reservations.html', styleUrl: './hotel-reservations.css' })
export class HotelReservationsPageComponent { @Input({ required: true }) ctx!: HotelComponent; }
