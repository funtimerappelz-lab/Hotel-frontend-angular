import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { HotelComponent } from '../../hotel/hotel';
import { CountUpComponent } from '../../hotel/count-up/count-up';
import { HotelReportCardComponent } from '../../components/hotel-report-card/hotel-report-card';
@Component({ selector: 'app-hotel-reports', standalone: true, imports: [CommonModule, CountUpComponent, HotelReportCardComponent], templateUrl: './hotel-reports.html', styleUrl: './hotel-reports.css' })
export class HotelReportsPageComponent { @Input({ required: true }) ctx!: HotelComponent; }
