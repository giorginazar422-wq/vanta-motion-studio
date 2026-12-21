import {describe,it,expect} from 'vitest';
import {scrubTime,filterVehicles,reservationDefaults} from '@/lib/vanta';
import {reservationProblem} from '@/lib/vanta.api';
describe('VANTA requirements',()=>{
 it('scrubs video forward and backward with scroll progress',()=>{expect(scrubTime(.8,4)).toBeGreaterThan(scrubTime(.2,4));expect(scrubTime(0,4)).toBe(0);expect(scrubTime(1,4)).toBeCloseTo(3.96);});
 it('searches vehicle names without case sensitivity',()=>{expect(filterVehicles('NoCtIs','All').map(v=>v.id)).toEqual(['noctis']);});
 it('filters vehicle categories',()=>{expect(filterVehicles('','Roadster').map(v=>v.id)).toEqual(['volt']);});
 it('prefills reservations with saved member name and phone',()=>{expect(reservationDefaults({name:'Giorgi',phone:'+995555123456'})).toEqual({name:'Giorgi',phone:'+995555123456'});});
 it('refuses viewing requests for past dates and accepts today',()=>{expect(reservationProblem('2026-12-20','2026-12-21')).toBe('Choose today or a future date.');expect(reservationProblem('2026-12-21','2026-12-21')).toBeNull();});
});
