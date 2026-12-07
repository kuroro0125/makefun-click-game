// far-shore.js — Scene: far shore approach (hotspots: door->warehouse door, sign->signpost, moth->door eave, exits->ferry/loft/gate)
import {paintFarShore} from '../../art/paint-far-shore.js';
export const farShore={id:'far-shore',title:'Far Shore',floorY:690,spawn:{x:300,y:690},walkArea:{minX:40,maxX:1240},paint:(c,v)=>paintFarShore(c,v),hotspots:[
{id:'warehouse-door',label:'Warehouse Door',x:905,y:405,w:100,h:150,stand:{x:955,y:640},verbs:{look(api){api.say('Pippa','Stout door, brass lock. Warehouses on the far shore keep clock parts and secrets in equal measure.')},use(api){if(api.flag('warehouseOpen'))api.goto('warehouse');else api.say('Pippa','Locked. A brass sort of lock, if only I had a brass sort of key.')},useItem:{'brass-key'(api){api.setFlag('warehouseOpen',true);api.sfx('unlock');api.say('Pippa','The key turns like it was homesick. Open.');api.goto('warehouse')}}}},
{id:'signpost',label:'Signpost',x:480,y:420,w:90,h:150,stand:{x:520,y:660},verbs:{look(api){api.say('Pippa','"Rigging Loft — mind the knots. Tide-Gate — mind the moon. Lighthouse — mind Sef, he minds everyone."')}}},
{id:'moth-far-shore',label:'Moonmoth',x:928,y:328,w:44,h:44,stand:{x:955,y:640},verbs:{take(api){api.collectMoth('moth-far-shore');api.sfx('chime');api.say('Pippa',api.mothLine())}}},
{id:'exit-ferry',label:'Back to the Ferry',x:20,y:520,w:130,h:170,stand:{x:90,y:690},verbs:{use(api){api.goto('ferry-crossing')}}},
{id:'exit-loft',label:'To Rigging Loft',x:180,y:600,w:200,h:120,stand:{x:280,y:690},verbs:{use(api){api.goto('rigging-loft')}}},
{id:'exit-gate',label:'To Tide-Gate',x:900,y:600,w:220,h:120,stand:{x:1000,y:690},verbs:{use(api){api.goto('tide-gate')}}},
]};
