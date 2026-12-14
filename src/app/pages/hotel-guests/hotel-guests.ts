import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { HotelComponent } from '../../hotel/hotel';
@Component({ selector: 'app-hotel-guests', standalone: true, imports: [CommonModule], templateUrl: './hotel-guests.html', styleUrl: './hotel-guests.css' })
export class HotelGuestsPageComponent { @Input({ required: true }) ctx!: HotelComponent; }
