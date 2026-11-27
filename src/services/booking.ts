import type { ServiceFacade } from '@ultrst-armada/kloks';

export type BookingStatus = 'confirmed' | 'pending';
export interface Booking {
  id:string; customer:string; service:string; date:string; status:BookingStatus; amount:number;
}

const seed:Booking[]=[
 {id:'BK-1042',customer:'Aisha Khan',service:'Strategy Session',date:'Today · 14:00',status:'confirmed',amount:240},
 {id:'BK-1041',customer:'Maya Patel',service:'Website Sprint',date:'Today · 16:30',status:'confirmed',amount:680},
 {id:'BK-1040',customer:'Daniel Wong',service:'Brand Audit',date:'Tomorrow · 09:30',status:'pending',amount:310}
];
let bookings=[...seed];

export const bookingService:ServiceFacade={
 id:'serviceflow.booking',name:'ServiceFlow Booking',version:'0.1.0',runtime:'client',deployment:'local',
 definition:{} as ServiceFacade['definition'],telemetry:{} as ServiceFacade['telemetry'],
 createInstance:()=>({} as ReturnType<ServiceFacade['createInstance']>),
 async execute(operation:string,input?:unknown){
  if(operation==='list') return [...bookings];
  if(operation==='reset'){bookings=[...seed];return [...bookings];}
  if(operation==='create'){
   const data=input as Pick<Booking,'customer'|'service'|'date'|'amount'>;
   const booking:Booking={...data,id:'BK-'+(1043+bookings.length),status:'confirmed'};
   bookings=[booking,...bookings];return booking;
  }
  throw new Error('Unknown ServiceFlow booking operation: '+operation);
 }
};

export const calculateRevenue=(items:Booking[])=>items.reduce((sum,item)=>sum+item.amount,0);
export const calculateConfirmationRate=(items:Booking[])=>items.length?Math.round(items.filter(item=>item.status==='confirmed').length/items.length*100):0;