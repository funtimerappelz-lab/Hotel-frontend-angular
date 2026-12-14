import { CommonModule } from '@angular/common';
import {Component, computed, signal, ViewEncapsulation } from '@angular/core';
import { RoomStatusChange } from '../components/room-card/room-card';
import { HotelOverviewPageComponent } from '../pages/hotel-overview/hotel-overview';
import { HotelReservationsPageComponent } from '../pages/hotel-reservations/hotel-reservations';
import { HotelRoomsPageComponent } from '../pages/hotel-rooms/hotel-rooms';
import { HotelHousekeepingPageComponent } from '../pages/hotel-housekeeping/hotel-housekeeping';
import { HotelGuestsPageComponent } from '../pages/hotel-guests/hotel-guests';
import { HotelReportsPageComponent } from '../pages/hotel-reports/hotel-reports';
import { HotelStaffPageComponent } from '../pages/hotel-staff/hotel-staff';
import { HotelMyStayPageComponent } from '../pages/hotel-my-stay/hotel-my-stay';
import { HotelSidebarComponent } from '../components/hotel-sidebar/hotel-sidebar';

type HotelRole = 'admin' | 'manager' | 'receptionist' | 'housekeeping' | 'guest';
type HotelView = 'overview' | 'reservations' | 'rooms' | 'housekeeping' | 'guests' | 'reports' | 'staff' | 'my-stay';
type RoomStatus = 'Available' | 'Occupied' | 'Maintenance';
type CleanStatus = 'Ready' | 'Needs cleaning' | 'In progress';
type BookingStatus = 'Confirmed' | 'Checked in' | 'Checked out' | 'Cancelled';
interface HotelUser { name: string; email: string; role: HotelRole; password?: string; }
interface HotelRoom { id: number; number: string; type: string; rate: number; status: RoomStatus; cleaning: CleanStatus; floor: number; view?: string; amenities?: string[]; }
interface HotelBooking { id: string; guest: string; email: string; phone: string; roomId: number; checkIn: string; checkOut: string; guests: number; status: BookingStatus; total: number; paid: boolean; }

const SEEDED_USERS: HotelUser[] = [
  {name:'Olivia Hart',email:'admin@harborhouse.demo',password:'harbor-admin',role:'admin'},
  {name:'Daniel Reed',email:'manager@harborhouse.demo',password:'hotel123',role:'manager'},
  {name:'Mia Brooks',email:'frontdesk@harborhouse.demo',password:'hotel123',role:'receptionist'},
  {name:'Noah Ellis',email:'housekeeping@harborhouse.demo',password:'hotel123',role:'housekeeping'},
  {name:'Alex Guest',email:'guest@harborhouse.demo',password:'hotel123',role:'guest'},
];
const SEED_ROOMS: HotelRoom[] = [
  {id:1,number:'101',type:'Classic Queen',rate:145,status:'Occupied',cleaning:'Needs cleaning',floor:1,view:'Courtyard',amenities:['Queen bed','Rain shower','Tea service']},
  {id:2,number:'102',type:'Classic Queen',rate:145,status:'Available',cleaning:'Ready',floor:1,view:'Courtyard',amenities:['Queen bed','Rain shower','Tea service']},
  {id:3,number:'103',type:'Garden King',rate:195,status:'Occupied',cleaning:'Ready',floor:1,view:'Walled garden',amenities:['King bed','Garden view','Soaking tub']},
  {id:4,number:'104',type:'Heritage Double',rate:175,status:'Available',cleaning:'Ready',floor:1,view:'Pavilion',amenities:['Four-poster bed','Writing desk','Tea service']},
  {id:5,number:'201',type:'Harbor Suite',rate:310,status:'Available',cleaning:'Ready',floor:2,view:'Harbor',amenities:['Separate drawing room','King bed','Deep soaking tub']},
  {id:6,number:'202',type:'Garden King',rate:195,status:'Occupied',cleaning:'In progress',floor:2,view:'Walled garden',amenities:['King bed','Garden view','Soaking tub']},
  {id:7,number:'203',type:'Classic Twin',rate:165,status:'Available',cleaning:'Needs cleaning',floor:2,view:'Rose court',amenities:['Twin beds','Rain shower','Tea service']},
  {id:8,number:'204',type:'Regency Suite',rate:385,status:'Available',cleaning:'Ready',floor:2,view:'Harbor',amenities:['Separate drawing room','Four-poster bed','Dining for two']},
  {id:9,number:'301',type:'Harbor Suite',rate:340,status:'Maintenance',cleaning:'Ready',floor:3,view:'Harbor',amenities:['King bed','Marble bath','Balcony']},
  {id:10,number:'302',type:'Classic Twin',rate:165,status:'Occupied',cleaning:'Ready',floor:3,view:'Rose court',amenities:['Twin beds','Rain shower','Tea service']},
  {id:11,number:'303',type:'Wedgewood King',rate:225,status:'Available',cleaning:'Ready',floor:3,view:'City rooftops',amenities:['King bed','Marble bath','Writing desk']},
  {id:12,number:'304',type:'Conservatory Suite',rate:410,status:'Available',cleaning:'Ready',floor:3,view:'Conservatory',amenities:['Sunroom','Separate drawing room','King bed']},
  {id:13,number:'401',type:'Royal Suite',rate:575,status:'Available',cleaning:'Ready',floor:4,view:'Harbor & city',amenities:['Four-poster bed','Private salon','Butler service']},
  {id:14,number:'402',type:'Attic Double',rate:215,status:'Available',cleaning:'Ready',floor:4,view:'Old quarter',amenities:['Queen bed','Sloped ceilings','Clawfoot bath']},
  {id:15,number:'403',type:'Family Residence',rate:365,status:'Available',cleaning:'Ready',floor:4,view:'City rooftops',amenities:['Two bedrooms','Dining nook','Deep soaking tub']},
  {id:16,number:'404',type:'The Library Suite',rate:495,status:'Available',cleaning:'Ready',floor:4,view:'Harbor',amenities:['Private library','Fireplace','King bed']},
];
const dateOffset=(days:number)=>{const date=new Date();date.setDate(date.getDate()+days);return date.toISOString().slice(0,10);};
const SEED_BOOKINGS: HotelBooking[] = [
  {id:'HH-2048',guest:'Amelia Stone',email:'amelia@example.com',phone:'+1 212 555 0184',roomId:1,checkIn:dateOffset(-2),checkOut:dateOffset(1),guests:2,status:'Checked in',total:435,paid:true},
  {id:'HH-2049',guest:'James Bennett',email:'james@example.com',phone:'+1 212 555 0136',roomId:3,checkIn:dateOffset(-1),checkOut:dateOffset(2),guests:1,status:'Checked in',total:585,paid:true},
  {id:'HH-2050',guest:'Sofia Clarke',email:'sofia@example.com',phone:'+1 212 555 0151',roomId:5,checkIn:dateOffset(-1),checkOut:dateOffset(1),guests:2,status:'Checked in',total:390,paid:true},
  {id:'HH-2051',guest:'Ethan Moore',email:'ethan@example.com',phone:'+1 212 555 0199',roomId:2,checkIn:dateOffset(0),checkOut:dateOffset(2),guests:2,status:'Confirmed',total:290,paid:false},
  {id:'HH-2052',guest:'Grace Kim',email:'grace@example.com',phone:'+1 212 555 0145',roomId:4,checkIn:dateOffset(0),checkOut:dateOffset(3),guests:2,status:'Confirmed',total:930,paid:true},
  {id:'HH-2053',guest:'Lucas Rivera',email:'lucas@example.com',phone:'+1 212 555 0176',roomId:6,checkIn:dateOffset(1),checkOut:dateOffset(3),guests:3,status:'Confirmed',total:330,paid:false},
  {id:'HH-2054',guest:'Chloe Martin',email:'chloe@example.com',phone:'+1 212 555 0127',roomId:8,checkIn:dateOffset(-3),checkOut:dateOffset(0),guests:1,status:'Checked in',total:495,paid:true},
];


@Component({
  selector:'app-root', standalone:true, imports:[CommonModule, HotelOverviewPageComponent, HotelReservationsPageComponent, HotelRoomsPageComponent, HotelHousekeepingPageComponent, HotelGuestsPageComponent, HotelReportsPageComponent, HotelStaffPageComponent, HotelMyStayPageComponent, HotelSidebarComponent],
  templateUrl: './hotel.html',
  styleUrl: './hotel.css'
})
export class HotelComponent {
 readonly self = this;
  readonly demoUsers=SEEDED_USERS;
  readonly staffRoles:HotelRole[]=['admin','manager','receptionist','housekeeping','guest'];
  readonly loadingScreen=signal(true);
  readonly currentUser=signal<HotelUser|null>(this.read('hh-session',null));
  readonly users=signal<HotelUser[]>(this.read('hh-users',SEEDED_USERS));
  readonly rooms=signal<HotelRoom[]>(this.loadRooms());
  readonly bookings=signal<HotelBooking[]>(this.read('hh-bookings',SEED_BOOKINGS));
  readonly view=signal<HotelView>('overview');
  readonly loginEmail=signal(''); readonly loginPassword=signal(''); readonly authError=signal('');
  readonly staffName=signal(''); readonly staffEmail=signal(''); readonly staffPassword=signal(''); readonly staffRole=signal<HotelRole>('receptionist');
  readonly showGuestSignup=signal(false); readonly signupName=signal(''); readonly signupEmail=signal(''); readonly signupPassword=signal('');
  readonly bookingFormOpen=signal(false); readonly formGuest=signal(''); readonly formEmail=signal(''); readonly formPhone=signal(''); readonly formRoomId=signal(2); readonly formCheckIn=signal(dateOffset(0)); readonly formCheckOut=signal(dateOffset(1)); readonly formGuests=signal(1); readonly formPaid=signal(false); readonly formError=signal('');
  readonly bookingSearch=signal(''); readonly bookingFilter=signal('All'); readonly guestSearch=signal(''); readonly showRoomForm=signal(false); readonly roomNumber=signal(''); readonly roomType=signal('Classic Queen'); readonly roomRate=signal(145); readonly roomFloor=signal(1); readonly roomView=signal('Garden'); readonly roomAmenities=signal('Queen bed, Tea service, Rain shower'); readonly toast=signal(''); readonly notificationsOpen=signal(false);
  readonly todayISO=new Date().toISOString().slice(0,10);
  readonly todayLabel=new Intl.DateTimeFormat('en-US',{weekday:'long',month:'long',day:'numeric'}).format(new Date());
  readonly greeting=new Date().getHours()<12?'Good morning':new Date().getHours()<18?'Good afternoon':'Good evening';
  constructor(){window.setTimeout(()=>this.loadingScreen.set(false),1250);}
  readonly arrivalsToday=computed(()=>this.bookings().filter(b=>b.checkIn===this.todayISO&&b.status==='Confirmed'));
  readonly departuresToday=computed(()=>this.bookings().filter(b=>b.checkOut===this.todayISO&&b.status==='Checked in'));
  readonly activeBookings=computed(()=>this.bookings().filter(b=>b.status==='Checked in'));
  readonly occupiedRooms=computed(()=>this.rooms().filter(r=>r.status==='Occupied').length);
  readonly availableRooms=computed(()=>this.rooms().filter(r=>r.status==='Available'&&r.cleaning==='Ready'&&this.isRoomFree(r.id,dateOffset(1),dateOffset(2))));
  readonly bookableRooms=computed(()=>this.rooms().filter(r=>r.status==='Available'&&r.cleaning==='Ready'&&this.isRoomFree(r.id,this.formCheckIn(),this.formCheckOut())));
  readonly occupancyRate=computed(()=>this.rooms().length?Math.round(this.occupiedRooms()/this.rooms().length*100):0);
  readonly readyRooms=computed(()=>this.rooms().filter(r=>r.cleaning==='Ready').length);
  readonly cleaningRooms=computed(()=>this.rooms().filter(r=>r.cleaning==='Needs cleaning').length);
  readonly inProgressRooms=computed(()=>this.rooms().filter(r=>r.cleaning==='In progress').length);
  readonly maintenanceRooms=computed(()=>this.rooms().filter(r=>r.status==='Maintenance').length);
  readonly checkedInToday=computed(()=>this.bookings().filter(b=>b.checkIn===this.todayISO&&b.status==='Checked in').length);
  readonly revenueToday=computed(()=>this.activeBookings().reduce((sum,b)=>sum+b.total,0));
  readonly inHouseGuests=computed(()=>this.activeBookings().reduce((sum,b)=>sum+b.guests,0));
  readonly averageRate=computed(()=>this.rooms().length?this.rooms().reduce((sum,r)=>sum+r.rate,0)/this.rooms().length:0);
  readonly upcomingBookings=computed(()=>this.bookings().filter(b=>b.status==='Confirmed'&&b.checkIn>=this.todayISO).sort((a,b)=>a.checkIn.localeCompare(b.checkIn)));
  readonly filteredBookings=computed(()=>this.bookings().filter(b=>(this.bookingFilter()==='All'||b.status===this.bookingFilter())&&`${b.id} ${b.guest} ${b.email}`.toLowerCase().includes(this.bookingSearch().toLowerCase())).sort((a,b)=>a.checkIn.localeCompare(b.checkIn)));
  readonly myBookings=computed(()=>this.bookings().filter(b=>b.email===this.currentUser()?.email&&b.status!=='Cancelled').sort((a,b)=>a.checkIn.localeCompare(b.checkIn)));
  readonly filteredGuests=computed(()=>this.guests().filter(g=>`${g.name} ${g.email}`.toLowerCase().includes(this.guestSearch().toLowerCase())));
  readonly guests=computed(()=>{const byEmail=new Map<string,{name:string,email:string,phone:string,date:string,room:string,visits:number,spend:number}>();for(const b of this.bookings()){const old=byEmail.get(b.email);if(old){old.visits++;old.spend+=b.total;if(b.checkIn>old.date){old.date=b.checkIn;old.room=this.roomName(b.roomId);}}else byEmail.set(b.email,{name:b.guest,email:b.email,phone:b.phone,date:b.checkIn,room:this.roomName(b.roomId),visits:1,spend:b.total});}return [...byEmail.values()].sort((a,b)=>a.name.localeCompare(b.name));});
  readonly notifications=computed(()=>{const notes:string[]=[];if(this.arrivalsToday().length)notes.push(`${this.arrivalsToday().length} guest arrival${this.arrivalsToday().length===1?'':'s'} expected today.`);if(this.cleaningRooms())notes.push(`${this.cleaningRooms()} room${this.cleaningRooms()===1?'':'s'} need cleaning.`);if(this.departuresToday().length)notes.push(`${this.departuresToday().length} departure${this.departuresToday().length===1?'':'s'} due today.`);return notes;});
  readonly roomTypeMix=computed(()=>{const counts=new Map<string,number>();for(const b of this.bookings().filter(x=>x.status!=='Cancelled')){const name=this.rooms().find(r=>r.id===b.roomId)?.type??'Other';counts.set(name,(counts.get(name)??0)+1);}const max=Math.max(1,...counts.values());return [...counts].map(([name,count])=>({name,count,percent:count/max*100}));});
  roomFloors():number[]{return [...new Set(this.rooms().map(room=>room.floor))].sort((a,b)=>a-b);}
  roomsOnFloor(floor:number):HotelRoom[]{return this.rooms().filter(room=>room.floor===floor).sort((a,b)=>a.number.localeCompare(b.number,undefined,{numeric:true}));}
  readonly navItems=computed(()=>{const role=this.currentUser()?.role;if(role==='guest')return[{id:'overview' as const,label:'My overview',icon:'⌂'},{id:'my-stay' as const,label:'Browse rooms',icon:'▤'}];if(role==='housekeeping')return[{id:'housekeeping' as const,label:'Housekeeping',icon:'✧'},{id:'rooms' as const,label:'Room status',icon:'▦'}];const items:{id:HotelView,label:string,icon:string}[]=[{id:'overview',label:'Overview',icon:'⌂'},{id:'reservations',label:'Reservations',icon:'▤'},{id:'rooms',label:'Rooms',icon:'▦'}];if(role==='admin'||role==='manager'||role==='receptionist')items.push({id:'guests',label:'Guests',icon:'♙'});if(role==='admin'||role==='manager')items.push({id:'housekeeping',label:'Housekeeping',icon:'✧'},{id:'reports',label:'Reports',icon:'▥'});if(role==='admin')items.push({id:'staff',label:'Staff & roles',icon:'⚙'});return items;});
  viewTitle():string{return this.navItems().find(item=>item.id===this.view())?.label??'Overview';}
  firstName():string{return this.currentUser()?.name.split(' ')[0]??'there';}
  isAdmin():boolean{return this.currentUser()?.role==='admin';}
  isManagerial():boolean{return this.currentUser()?.role==='admin'||this.currentUser()?.role==='manager';}
  canManageBookings():boolean{return ['admin','manager','receptionist'].includes(this.currentUser()?.role??'');}
  canManageRooms():boolean{return this.currentUser()?.role!=='guest';}
  canHousekeep():boolean{return ['admin','manager','housekeeping'].includes(this.currentUser()?.role??'');}
  canSeeGuests():boolean{return ['admin','manager','receptionist'].includes(this.currentUser()?.role??'');}
  signIn():void{const email=this.loginEmail().trim().toLowerCase(),user=this.users().find(u=>u.email===email&&u.password===this.loginPassword());if(!user){this.authError.set('That email and password do not match.');return;}this.currentUser.set(user);const {password,...session}=user;this.write('hh-session',session);this.loginPassword.set('');this.authError.set('');this.view.set(user.role==='housekeeping'?'housekeeping':'overview');}
  createGuestAccount():void{const name=this.signupName().trim(),email=this.signupEmail().trim().toLowerCase(),password=this.signupPassword();if(!name||!/^\S+@\S+\.\S+$/.test(email)||password.length<4){this.authError.set('Enter a name, valid email, and password with 4+ characters.');return;}if(this.users().some(user=>user.email===email)){this.authError.set('An account already uses that email.');return;}const user:HotelUser={name,email,password,role:'guest'};this.users.update(items=>[...items,user]);this.write('hh-users',this.users());this.currentUser.set(user);const {password:secret,...session}=user;this.write('hh-session',session);this.showGuestSignup.set(false);this.view.set('overview');}
  fillDemo(user:HotelUser):void{this.loginEmail.set(user.email);this.loginPassword.set(user.password??'');this.showGuestSignup.set(false);this.authError.set('');}
  signOut():void{this.currentUser.set(null);this.write('hh-session',null);this.view.set('overview');this.authError.set('');}
  setView(view:HotelView):void{if(this.navItems().some(item=>item.id===view)){this.view.set(view);this.showRoomForm.set(false);}}
  roleLabel(role:HotelRole):string{return({admin:'Administrator',manager:'Hotel manager',receptionist:'Front desk',housekeeping:'Housekeeping',guest:'Guest'} as Record<HotelRole,string>)[role];}
  permissionSummary(role:HotelRole):string{return({admin:'All settings, staff, rooms, bookings, and reports',manager:'Bookings, rooms, housekeeping, reports, and guests',receptionist:'Check-in, check-out, bookings, rooms, and guests',housekeeping:'Cleaning board and room readiness',guest:'Own bookings and room search'} as Record<HotelRole,string>)[role];}
  setUserRole(email:string,role:HotelRole):void{if(!this.isAdmin()||!this.staffRoles.includes(role))return;const next=this.users().map(u=>u.email===email?{...u,role}:u);this.users.set(next);this.write('hh-users',next);this.showToast('Role updated.');}
  createStaff():void{if(!this.isAdmin())return;const name=this.staffName().trim(),email=this.staffEmail().trim().toLowerCase(),password=this.staffPassword();if(!name||!/^\S+@\S+\.\S+$/.test(email)||password.length<4){this.showToast('Enter a name, valid email, and password with 4+ characters.');return;}if(this.users().some(user=>user.email===email)){this.showToast('An account already uses that email.');return;}const user:HotelUser={name,email,password,role:this.staffRole()};const next=[...this.users(),user];this.users.set(next);this.write('hh-users',next);this.staffName.set('');this.staffEmail.set('');this.staffPassword.set('');this.showToast(`${this.roleLabel(user.role)} account created.`);}
  openBookingForm():void{if(!this.canManageBookings())return;const available=this.bookableRooms()[0];if(!available){this.showToast('No ready rooms are available to book.');return;}this.formGuest.set('');this.formEmail.set('');this.formPhone.set('');this.formRoomId.set(available.id);this.formCheckIn.set(this.todayISO);this.formCheckOut.set(dateOffset(1));this.formGuests.set(1);this.formPaid.set(false);this.formError.set('');this.bookingFormOpen.set(true);}
  bookingEstimate():number{const room=this.rooms().find(r=>r.id===this.formRoomId());return room?Math.max(1,this.nights(this.formCheckIn(),this.formCheckOut()))*room.rate:0;}
  saveBooking():void{const isGuest=this.currentUser()?.role==='guest';if(!this.canManageBookings()&&!isGuest)return;const guest=isGuest?this.currentUser()!.name:this.formGuest().trim(),email=isGuest?this.currentUser()!.email:this.formEmail().trim().toLowerCase(),room=this.rooms().find(r=>r.id===this.formRoomId()),nights=this.nights(this.formCheckIn(),this.formCheckOut());if(!guest||!/^\S+@\S+\.\S+$/.test(email)||!room||room.status!=='Available'||room.cleaning!=='Ready'||nights<1||!this.isRoomFree(room.id,this.formCheckIn(),this.formCheckOut())){this.formError.set('Check the guest details, dates, and room availability.');return;}const booking:HotelBooking={id:`HH-${Date.now().toString().slice(-6)}`,guest,email,phone:this.formPhone().trim(),roomId:room.id,checkIn:this.formCheckIn(),checkOut:this.formCheckOut(),guests:this.formGuests(),status:'Confirmed',total:nights*room.rate,paid:this.formPaid()};this.bookings.update(items=>[booking,...items]);this.persistBookings();this.bookingFormOpen.set(false);this.showToast(`Reservation ${booking.id} created.`);}
  isRoomFree(roomId:number,checkIn:string,checkOut:string):boolean{return !this.bookings().some(b=>b.roomId===roomId&&['Confirmed','Checked in'].includes(b.status)&&checkIn<b.checkOut&&checkOut>b.checkIn);}
  quickBook(room:HotelRoom):void{if(this.currentUser()?.role!=='guest')return;this.formGuest.set(this.currentUser()!.name);this.formEmail.set(this.currentUser()!.email);this.formPhone.set('Guest booking');this.formRoomId.set(room.id);this.formCheckIn.set(dateOffset(1));this.formCheckOut.set(dateOffset(2));this.formGuests.set(1);this.formPaid.set(false);this.formError.set('');this.bookingFormOpen.set(true);}
  updateBookingStatus(booking:HotelBooking,status:BookingStatus):void{if(!this.canManageBookings())return;const allowed=booking.status==='Confirmed'?['Checked in','Cancelled']:booking.status==='Checked in'?['Checked out']:[];if(!allowed.includes(status)){this.showToast('That reservation status change is not allowed.');return;}if(status==='Checked in'){const room=this.rooms().find(r=>r.id===booking.roomId);if(!room||room.status!=='Available'){this.showToast('That room is unavailable.');return;}if(room.cleaning!=='Ready'){this.showToast('Housekeeping must mark the room ready before check-in.');return;}this.rooms.update(list=>list.map(r=>r.id===room.id?{...r,status:'Occupied'}:r));this.write('hh-rooms',this.rooms());}if(status==='Checked out'){this.rooms.update(list=>list.map(r=>r.id===booking.roomId?{...r,status:'Available',cleaning:'Needs cleaning'}:r));this.write('hh-rooms',this.rooms());}this.bookings.update(items=>items.map(b=>b.id===booking.id?{...b,status}:b));this.persistBookings();this.showToast(`Reservation ${booking.id}: ${status.toLowerCase()}.`);}
  checkIn(booking:HotelBooking):void{this.updateBookingStatus(booking,'Checked in');}
  addRoom():void{if(!this.isManagerial())return;const number=this.roomNumber().trim();if(!number||this.rooms().some(r=>r.number===number)){this.showToast('Enter a unique room number.');return;}const room:HotelRoom={id:Math.max(0,...this.rooms().map(r=>r.id))+1,number,type:this.roomType().trim(),rate:this.roomRate(),status:'Available',cleaning:'Ready',floor:this.roomFloor(),view:this.roomView().trim(),amenities:this.roomAmenities().split(',').map(x=>x.trim()).filter(Boolean)};this.rooms.update(items=>[...items,room]);this.write('hh-rooms',this.rooms());this.roomNumber.set('');this.showRoomForm.set(false);this.showToast(`Room ${number} added.`);}
  updateRoomStatus(room:HotelRoom,status:RoomStatus):void{if(!this.isManagerial())return;this.rooms.update(items=>items.map(r=>r.id===room.id?{...r,status}:r));this.write('hh-rooms',this.rooms());this.showToast(`Room ${room.number} updated.`);}
  updateRoomStatusFromCard(change:RoomStatusChange):void{const room=this.rooms().find(item=>item.id===change.roomId);if(room)this.updateRoomStatus(room,change.status as RoomStatus);}
  setCleaning(room:HotelRoom,status:CleanStatus):void{if(!this.canHousekeep())return;this.rooms.update(items=>items.map(r=>r.id===room.id?{...r,cleaning:status}:r));this.write('hh-rooms',this.rooms());this.showToast(`Room ${room.number} marked ${status.toLowerCase()}.`);}
  roomName(id:number):string{const room=this.rooms().find(r=>r.id===id);return room?`${room.number} · ${room.type}`:'Room removed';}
  roomGuest(id:number):string{return this.bookings().find(b=>b.roomId===id&&b.status==='Checked in')?.guest??'';}
  nights(start:string,end:string):number{return Math.ceil((new Date(`${end}T00:00:00`).getTime()-new Date(`${start}T00:00:00`).getTime())/86400000);}
  dateDay(date:string):string{return new Date(`${date}T00:00:00`).getDate().toString().padStart(2,'0');}
  dateMonth(date:string):string{return new Intl.DateTimeFormat('en-US',{month:'short'}).format(new Date(`${date}T00:00:00`)).toUpperCase();}
  money(amount:number):string{return new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(amount);}
  initials(name:string):string{return name.split(' ').map(part=>part[0]).slice(0,2).join('').toUpperCase();}
  statusClass(status:BookingStatus):string{return({'Confirmed':'status-blue','Checked in':'status-green','Checked out':'status-gray','Cancelled':'status-red'} as Record<BookingStatus,string>)[status];}
  roomStatusClass(status:RoomStatus):string{return({'Available':'status-green','Occupied':'status-blue','Maintenance':'status-amber'} as Record<RoomStatus,string>)[status];}
  cleanStatusClass(status:CleanStatus):string{return({'Ready':'dot-green','Needs cleaning':'dot-amber','In progress':'dot-blue'} as Record<CleanStatus,string>)[status];}
  roomImageClass(type:string):string{return type.includes('Suite')?'image-suite':type.includes('Garden')?'image-garden':type.includes('Twin')?'image-twin':'image-queen';}
  showToast(message:string):void{this.toast.set(message);setTimeout(()=>{if(this.toast()===message)this.toast.set('');},3000);}
  private loadRooms():HotelRoom[]{const saved=this.read<HotelRoom[]|null>('hh-rooms',null);if(!saved)return SEED_ROOMS;let nextId=Math.max(0,...saved.map(room=>room.id))+1;const additions=SEED_ROOMS.filter(seed=>!saved.some(room=>room.number===seed.number)).map(seed=>({...seed,id:nextId++}));return [...saved,...additions];}
  private persistBookings():void{this.write('hh-bookings',this.bookings());}
  private read<T>(key:string,fallback:T):T{try{const value=localStorage.getItem(key);return value?JSON.parse(value) as T:fallback;}catch{return fallback;}}
  private write(key:string,value:unknown):void{try{if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,JSON.stringify(value));}catch{this.showToast('Browser storage is full. Clear old demo data to continue.');}}
}

