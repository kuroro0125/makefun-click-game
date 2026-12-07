import {PAL} from './palette.js';import {skyGrad,rain,water,glow,vignette,mothDraw,hasMoth,flag,woodPlanks,stars,moon,crate,barrel,rng} from './paint-helpers.js';
import {drawBram,drawGull} from './characters.js';
export function paintDock(ctx,view){const t=view.t;skyGrad(ctx);stars(ctx,9,30,200);moon(ctx,1128,88,24);water(ctx,560,t,240);
// moon reflection path on the water
const rr=rng(21);ctx.strokeStyle=PAL.lampGlow;ctx.lineWidth=3;for(let i=0;i<12;i++){const yy=584+i*17,xx=1128+(rr()-0.5)*70*(1+i*0.14);ctx.globalAlpha=.16+.2*Math.abs(Math.sin(t*1.8+i));ctx.beginPath();ctx.moveTo(xx-16-i*1.6,yy);ctx.lineTo(xx+16+i*1.6,yy);ctx.stroke()}ctx.globalAlpha=1;
// ferry silhouette, bobbing on the swell
ctx.save();ctx.translate(0,Math.sin(t*1.3)*3);ctx.fillStyle='#131c2e';ctx.beginPath();ctx.moveTo(168,642);ctx.lineTo(442,642);ctx.lineTo(404,672);ctx.lineTo(204,672);ctx.fill();ctx.fillRect(252,604,120,38);ctx.fillRect(292,584,10,22);ctx.fillStyle=PAL.lampGlow;ctx.fillRect(268,616,16,12);ctx.fillRect(300,616,16,12);ctx.fillRect(332,616,16,12);ctx.restore();
// buoys
for(const [bx,by,ph] of [[540,706,0],[768,748,2]]){const bob=Math.sin(t*2+ph)*3;ctx.fillStyle=PAL.red;ctx.beginPath();ctx.ellipse(bx,by+bob,17,11,0,0,7);ctx.fill();ctx.fillStyle=PAL.white;ctx.fillRect(bx-17,by-4+bob,34,6);ctx.fillStyle=PAL.ink;ctx.fillRect(bx-2,by-16+bob,4,12)}
woodPlanks(ctx,0,480,1280,110,PAL.wood);
// mooring posts with rope coils; gulls perched on two
ctx.fillStyle=PAL.woodDark;for(let i=0;i<6;i++)ctx.fillRect(60+i*210,470,18,130);ctx.strokeStyle='#c9b18a';ctx.lineWidth=3;for(let i=0;i<6;i++){const px=69+i*210;for(let k=0;k<3;k++){ctx.beginPath();ctx.ellipse(px,488+k*7,14,5,0,0,7);ctx.stroke()}}drawGull(ctx,279,456,t);drawGull(ctx,699,456,t);
crate(ctx,128,436,44);crate(ctx,140,392,44);barrel(ctx,238,434);crate(ctx,806,436,44);
ctx.fillStyle=PAL.woodDark;ctx.fillRect(920,300,14,190);
if(!view.state||!view.state.inventory||!view.state.inventory.includes('lantern')){ctx.strokeStyle=PAL.ink;ctx.strokeRect(898,268,58,52);if(flag(view,'lanternLit'))glow(ctx,927,294,60);else{ctx.fillStyle='#aab6c4';ctx.fillRect(908,278,38,32)}}
ctx.fillStyle='#4a3120';ctx.beginPath();ctx.ellipse(1060,590,150,26,0,0,7);ctx.fill();drawBram(ctx,1060,500,{frame:t});
if(hasMoth(view,'moth-dock'))mothDraw(ctx,200,350,t);rain(ctx,t,3);vignette(ctx)}
