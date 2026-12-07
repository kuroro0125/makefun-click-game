import {PAL} from './palette.js';import {stoneWall,woodPlanks,glow,vignette,mothDraw,hasMoth,flag,sign,miniClock,gear} from './paint-helpers.js';
import {drawOdile} from './characters.js';
export function paintClockShop(ctx,view){const t=view.t;ctx.fillStyle='#2e2438';ctx.fillRect(0,0,1280,800);stoneWall(ctx,0,0,1280,620,'#54455e');const fixed=flag(view,'clockFixed');
// wall of clocks: varied sizes, all stopped ~11:58 unless fixed
const wall=[[110,108,26],[248,102,20],[392,110,30],[566,118,24],[664,152,18],[596,296,28],[516,336,20],[180,220,44],[310,220,44],[440,220,44],[1086,140,30],[1156,246,22],[1096,336,26],[92,428,22],[206,442,28]];wall.forEach(([x,y,r],i)=>miniClock(ctx,x,y,r,fixed?t*(0.5+(i%4)*0.3):5.9+((i%3)-1)*0.06));
// shelves with gears and boxes (right + left)
woodPlanks(ctx,1028,392,224,14);woodPlanks(ctx,60,392,220,14);gear(ctx,1076,368,17,fixed?t:0.4);gear(ctx,1120,372,12,fixed?-t:0.9);gear(ctx,120,368,15,fixed?t*0.8:0.2);ctx.fillStyle='#8a6a3a';ctx.fillRect(1160,352,52,40);ctx.fillRect(196,356,58,36);ctx.strokeStyle=PAL.ink;ctx.strokeRect(1160,352,52,40);ctx.strokeRect(196,356,58,36);
// grandfather clock with pendulum
ctx.fillStyle=PAL.woodDark;ctx.fillRect(760,120,260,360);ctx.fillStyle=PAL.paper;ctx.beginPath();ctx.arc(890,230,78,0,7);ctx.fill();ctx.strokeStyle=PAL.ink;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(890,230);const a2=fixed?t*.3:5.9;ctx.lineTo(890+Math.sin(a2)*52,230-Math.cos(a2)*52);ctx.stroke();ctx.strokeStyle=PAL.gold;ctx.beginPath();ctx.moveTo(890,308);ctx.lineTo(890+(fixed?Math.sin(t)*22:0),430);ctx.stroke();ctx.fillStyle=PAL.gold;ctx.beginPath();ctx.arc(890+(fixed?Math.sin(t)*22:0),440,13,0,7);ctx.fill();
// floor, rug, counter with tools + a clock being mended, hanging lamp
woodPlanks(ctx,0,620,1280,180,PAL.woodDark);ctx.fillStyle='rgba(120,50,60,.55)';ctx.beginPath();ctx.ellipse(560,676,350,42,0,0,7);ctx.fill();ctx.strokeStyle=PAL.gold;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(560,676,322,34,0,0,7);ctx.stroke();
glow(ctx,772,458,74);ctx.strokeStyle=PAL.ink;ctx.beginPath();ctx.moveTo(772,352);ctx.lineTo(772,428);ctx.stroke();ctx.fillStyle=PAL.ink;ctx.beginPath();ctx.moveTo(748,452);ctx.lineTo(796,452);ctx.lineTo(784,428);ctx.lineTo(760,428);ctx.fill();ctx.fillStyle=PAL.lampGlow;ctx.fillRect(764,450,16,7);
woodPlanks(ctx,560,500,420,90);miniClock(ctx,706,474,19,fixed?t:5.9);ctx.strokeStyle=PAL.gold;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(600,492);ctx.lineTo(626,478);ctx.moveTo(820,494);ctx.lineTo(848,494);ctx.stroke();ctx.fillStyle=PAL.ink;ctx.fillRect(846,488,16,7);gear(ctx,922,482,11,fixed?t:0.7);ctx.fillStyle='#8a6a3a';ctx.fillRect(580,470,44,26);
drawOdile(ctx,420,580,{frame:t});sign(ctx,690,80,"ODILE'S CLOCKS",20);if(hasMoth(view,'moth-clock-shop'))mothDraw(ctx,890,230,t);vignette(ctx)}
