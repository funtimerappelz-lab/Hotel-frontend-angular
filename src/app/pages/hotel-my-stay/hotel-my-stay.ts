import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { HotelComponent } from '../../hotel/hotel';
@Component({ selector: 'app-hotel-my-stay', standalone: true, imports: [CommonModule], templateUrl: './hotel-my-stay.html', styleUrl: './hotel-my-stay.css' })
export class HotelMyStayPageComponent { @Input({ required: true }) ctx!: HotelComponent; }
