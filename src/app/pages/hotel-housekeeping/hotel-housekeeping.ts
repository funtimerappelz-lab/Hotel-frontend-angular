import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { HotelComponent } from '../../hotel/hotel';
import { CountUpComponent } from '../../hotel/count-up/count-up';
@Component({ selector: 'app-hotel-housekeeping', standalone: true, imports: [CommonModule, CountUpComponent], templateUrl: './hotel-housekeeping.html', styleUrl: './hotel-housekeeping.css' })
export class HotelHousekeepingPageComponent { @Input({ required: true }) ctx!: HotelComponent; }
