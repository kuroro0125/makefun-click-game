// ferry-crossing.js — Scene: on Bram's ferry (hotspots: bram->heron, shore->far shore exit, water->sea)
import {paintFerryCrossing} from '../../art/paint-ferry-crossing.js';
export const ferryCrossing={id:'ferry-crossing',title:'Ferry Crossing',floorY:640,spawn:{x:420,y:640},walkArea:{minX:220,maxX:1020},paint:(c,v)=>paintFerryCrossing(c,v),onEnter(api){if(!api.flag('ferryTalked'))api.objective('Cross the harbor with Bram')},hotspots:[
{id:'bram-talk',label:'Bram',x:920,y:380,w:120,h:170,stand:{x:880,y:620},verbs:{talk(api){api.setFlag('ferryTalked',true);api.sayAll([['Bram','Tide stopped the night the clapper went missing. Sea won\u2019t move without the bell, bell won\u2019t ring without — well. You carry secrets well, courier.'],['Pippa','I carry parcels. Secrets are their own luggage.'],['Bram','Sef\u2019s waiting up top. Old as the rocks and twice as patient. Mind him my regards.']])},look(api){api.say('Pippa','Bram rows like the water owes him money and pays on time.')}}},
{id:'water',label:'The Stopped Sea',x:100,y:380,w:300,h:160,stand:{x:400,y:620},verbs:{look(api){api.say('Pippa','The sea is glass. No tide in, no tide out. Even the rain seems to land apologetically.')}}},
{id:'exit-ashore',label:'Step Ashore',x:1020,y:480,w:200,h:160,stand:{x:1000,y:640},verbs:{use(api){api.goto('far-shore')}}},
]};
