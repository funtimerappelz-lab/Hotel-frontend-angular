import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface RoomStatusChange { roomId: number; status: string; }

@Component({
  selector: 'article[hotelRoomCard]',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './room-card.html',
  styleUrl: './room-card.css',
})
export class RoomCardComponent {
  @Input({ required: true }) roomId = 0;
  @Input({ required: true }) number = '';
  @Input({ required: true }) floor = 0;
  @Input({ required: true }) type = '';
  @Input() view = '';
  @Input() amenities: string[] = [];
  @Input() price = '';
  @Input() status = '';
  @Input() statusClass = '';
  @Input() guest = '';
  @Input() cleaning = '';
  @Input() cleaningClass = '';
  @Input() canManage = false;
  @Output() statusChange = new EventEmitter<RoomStatusChange>();
  updateStatus(status: string): void { this.statusChange.emit({ roomId: this.roomId, status }); }
}
