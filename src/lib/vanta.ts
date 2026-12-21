export const vehicles = [
 { id:'noctis', name:'NOCTIS V12', type:'Hypercar', power:770, speed:350, sprint:2.8, engine:'6.5L naturally aspirated V12', edition:'01', description:'The purest expression of power. Uncompromising by design.' },
 { id:'aura', name:'AURA GT', type:'Grand Tourer', power:620, speed:325, sprint:3.2, engine:'4.0L twin-turbo V8', edition:'02', description:'Effortless elegance. Extraordinary distance.' },
 { id:'volt', name:'VOLT ROADSTER', type:'Roadster', power:680, speed:330, sprint:3.0, engine:'4.0L twin-turbo V8', edition:'03', description:'Open skies. Unfiltered exhilaration.' },
 { id:'rift', name:'RIFT R', type:'Track', power:830, speed:365, sprint:2.6, engine:'5.2L racing V10', edition:'04', description:'Born on the circuit. Built without compromise.' },
] as const;
export const finishes = ['Obsidian Black','Pearl White','Acid Green'] as const;
export function scrubTime(progress:number,duration:number){ return Math.max(0,Math.min(1,progress))*Math.max(0,duration-0.04); }
export function filterVehicles(q:string,type:string){return vehicles.filter(v=>(type==='All'||v.type===type)&&`${v.name} ${v.type}`.toLowerCase().includes(q.toLowerCase()));}
export function reservationDefaults(profile:{name:string;phone:string}|null){return {name:profile?.name??'',phone:profile?.phone??''};}
