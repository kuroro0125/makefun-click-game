// lighthouse-stairs.js — Scene: lighthouse stairs (hotspots: note->Sef's note, moth->window, exits->gate/lamp-room)
import {paintLighthouseStairs} from '../../art/paint-lighthouse-stairs.js';
export const lighthouseStairs={id:'lighthouse-stairs',title:'Lighthouse Stairs',floorY:720,spawn:{x:300,y:720},walkArea:{minX:60,maxX:1220},paint:(c,v)=>paintLighthouseStairs(c,v),hotspots:[
{id:'sef-note',label:"Sef's Note",x:695,y:555,w:120,h:74,stand:{x:750,y:700},verbs:{look(api){api.setFlag('sefNoteRead',true);api.sayAll([[null,'In a slow, round hand: "Courier — open the parcel AT THE BELL, with me. Some deliveries are also arrivals. — Sef"'],['Pippa','At the bell, with Sef. Understood. Nearly there, parcel.']])}}},
{id:'moth-lighthouse-stairs',label:'Moonmoth',x:1058,y:158,w:44,h:44,stand:{x:1080,y:700},verbs:{take(api){api.collectMoth('moth-lighthouse-stairs');api.sfx('chime');api.say('Pippa',api.mothLine())}}},
{id:'exit-gate',label:'Down to Tide-Gate',x:20,y:560,w:130,h:170,stand:{x:90,y:720},verbs:{use(api){api.goto('tide-gate')}}},
{id:'exit-lamp',label:'Up to Lamp Room',x:1130,y:120,w:130,h:220,stand:{x:1180,y:720},verbs:{use(api){api.goto('lamp-room')}}},
]};
