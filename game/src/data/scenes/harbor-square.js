// harbor-square.js — Scene: harbor square hub (hotspots: clock->tide-clock, fountain->fountain, gull->gull, moth->clock top, exits->post/fish/dock/clock-shop)
import {paintHarborSquare} from '../../art/paint-harbor-square.js';
export const harborSquare={id:'harbor-square',title:'Harbor Square',floorY:598,spawn:{x:470,y:598},walkArea:{minX:40,maxX:1240},paint:(c,v)=>paintHarborSquare(c,v),hotspots:[
{id:'tide-clock',label:'Tide-Clock',x:560,y:150,w:160,h:180,stand:{x:640,y:520},verbs:{look(api){if(api.flag('clockFixed'))api.say('Pippa','Ticking again. Time, moving politely forward, like it never sulked.');else api.say('Pippa','11:58. It has been 11:58 all week. The whole town is holding its breath two minutes early.')}}},
{id:'fountain',label:'Fountain',x:530,y:470,w:220,h:120,stand:{x:640,y:640},verbs:{look(api){api.say('Pippa','The fountain froze mid-splash when the tide stopped. Coins glint under the ice — wishes, on pause — until tonight, anyway.')}}},
{id:'gull',label:'Harbor Gull',x:730,y:490,w:70,h:60,stand:{x:700,y:640},verbs:{talk(api){api.sayAll([[null,'The gull regards you with one amber eye.'],['Pippa','No, I don\u2019t have chips. …You knew that already, didn\u2019t you.']])},look(api){api.say('Pippa','A gull of great confidence and no visible employment.')}}},
{id:'moth-harbor-square',label:'Moonmoth',x:618,y:146,w:44,h:44,stand:{x:640,y:520},verbs:{take(api){api.collectMoth('moth-harbor-square');api.sfx('chime');api.say('Pippa',api.mothLine())}}},
{id:'exit-post',label:'Post Office',x:20,y:300,w:110,h:300,stand:{x:90,y:690},verbs:{use(api){api.goto('post-office')}}},
{id:'exit-fish',label:'To Fish Market',x:180,y:620,w:220,h:120,stand:{x:280,y:690},verbs:{use(api){api.goto('fish-market')}}},
{id:'exit-dock',label:'To the Dock',x:520,y:640,w:240,h:130,stand:{x:640,y:700},verbs:{use(api){api.goto('dock')}}},
{id:'exit-clock',label:'To Clock Shop',x:1150,y:300,w:110,h:300,stand:{x:1190,y:690},verbs:{use(api){api.goto('clock-shop')}}},
]};
