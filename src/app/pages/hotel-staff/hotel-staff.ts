import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { HotelComponent } from '../../hotel/hotel';
@Component({ selector: 'app-hotel-staff', standalone: true, imports: [CommonModule], templateUrl: './hotel-staff.html', styleUrl: './hotel-staff.css' })
export class HotelStaffPageComponent { @Input({ required: true }) ctx!: HotelComponent; }
