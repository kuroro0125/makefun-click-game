// ending-dawn.js — Scene: dawn ending, free explore (hotspots: bram->heron, sef->keeper, boats->departing boats, exit->square)
import {paintEndingDawn} from '../../art/paint-ending-dawn.js';
export const endingDawn={id:'ending-dawn',title:'Saltwharf at Dawn',floorY:620,spawn:{x:480,y:620},walkArea:{minX:40,maxX:1240},paint:(c,v)=>paintEndingDawn(c,v),onEnter(api){if(!api.flag('endingSaid')){api.setFlag('endingSaid',true);api.sayAll([['Sef','Delivered, lit, and rung. In one night, courier.'],['Bram','Tide\u2019s moving. Boats are leaving. All\u2019s right and damp.'],['Pippa','Then my work here is — oh. Look at that sunrise. Five more minutes. We\u2019ve earned five more minutes.']])}},hotspots:[
{id:'bram-end',label:'Bram',x:640,y:400,w:120,h:150,stand:{x:640,y:600},verbs:{talk(api){api.say('Bram','Any time you need crossing, courier. Lit lantern or not — you\u2019ve credit with me now.')}}},
{id:'sef-end',label:'Sef',x:800,y:430,w:130,h:120,stand:{x:830,y:600},verbs:{talk(api){api.say('Sef','The bell keeps the time now. And I — I shall nap. It has been a long 11:58.')}}},
{id:'boats',label:'Departing Boats',x:120,y:470,w:190,h:80,stand:{x:220,y:600},verbs:{look(api){api.say('Pippa','Boats leaving on a moving tide, sails full of morning. Saltwharf, awake again.')}}},
{id:'exit-square',label:'Explore Saltwharf',x:20,y:400,w:110,h:200,stand:{x:90,y:620},verbs:{use(api){api.goto('harbor-square')}}},
]};
