import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { HotelComponent } from '../../hotel/hotel';

@Component({ selector: 'app-hotel-sidebar', standalone: true, imports: [CommonModule], templateUrl: './hotel-sidebar.html', styleUrl: './hotel-sidebar.css' })
export class HotelSidebarComponent { @Input({ required: true }) ctx!: HotelComponent; }
