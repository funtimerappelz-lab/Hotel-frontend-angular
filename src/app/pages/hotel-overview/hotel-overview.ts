import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { HotelComponent } from '../../hotel/hotel';
import { CountUpComponent } from '../../hotel/count-up/count-up';
@Component({ selector: 'app-hotel-overview', standalone: true, imports: [CommonModule, CountUpComponent], templateUrl: './hotel-overview.html', styleUrl: './hotel-overview.css' })
export class HotelOverviewPageComponent { @Input({ required: true }) ctx!: HotelComponent; }
