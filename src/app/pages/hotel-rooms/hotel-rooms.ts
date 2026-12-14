import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { HotelComponent } from '../../hotel/hotel';
import { RoomCardComponent } from '../../components/room-card/room-card';

@Component({ selector: 'app-hotel-rooms', standalone: true, imports: [CommonModule, RoomCardComponent], templateUrl: './hotel-rooms.html', styleUrl: './hotel-rooms.css' })
export class HotelRoomsPageComponent { @Input({ required: true }) ctx!: HotelComponent; }
