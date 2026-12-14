import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { HotelComponent } from '../../hotel/hotel';
import { CountUpComponent } from '../../hotel/count-up/count-up';
@Component({ selector: 'app-hotel-management-overview', standalone: true, imports: [CommonModule, CountUpComponent], templateUrl: './hotel-management-overview.html', styleUrl: './hotel-management-overview.css' })
export class HotelManagementOverviewPageComponent { @Input({ required: true }) ctx!: HotelComponent; }
