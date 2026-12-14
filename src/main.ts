import { bootstrapApplication } from '@angular/platform-browser';
import { HotelComponent } from './app/hotel/hotel';

bootstrapApplication(HotelComponent).catch((error: unknown) => console.error(error));

