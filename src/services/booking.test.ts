import {beforeEach,describe,expect,it} from 'vitest';
import {bookingService,calculateConfirmationRate,calculateRevenue} from './booking';

describe('ServiceFlow booking service',()=>{
 beforeEach(()=>bookingService.execute('reset'));
 it('calculates revenue',async()=>{
  const items=await bookingService.execute('list') as import('./booking').Booking[];
  expect(calculateRevenue(items)).toBe(1230);
 });
 it('calculates confirmation rate',async()=>{
  const items=await bookingService.execute('list') as import('./booking').Booking[];
  expect(calculateConfirmationRate(items)).toBe(67);
 });
 it('creates a confirmed booking through the service boundary',async()=>{
  const created=await bookingService.execute('create',{customer:'Test Client',service:'Website Sprint',date:'Friday · 11:00',amount:680}) as import('./booking').Booking;
  expect(created).toMatchObject({customer:'Test Client',status:'confirmed',amount:680});
 });
});