// paint-far-shore.js — far shore approach painter
import {PAL} from './palette.js';import {skyGrad,rain,stoneFloor,vignette,mothDraw,hasMoth,sign,stoneWall,stars,moon,glow,crate,barrel,rng,water} from './paint-helpers.js';
import {drawGull} from './characters.js';
export function paintFarShore(ctx,view){const t=view.t;skyGrad(ctx);stars(ctx,23,40,240);moon(ctx,1130,80,23);
// distant lighthouse silhouette on the headland, its beam sweeping
ctx.fillStyle='#141c2e';ctx.fillRect(1186,150,34,120);ctx.beginPath();ctx.moveTo(1180,150);ctx.lineTo(1226,150);ctx.lineTo(1203,128);ctx.fill();glow(ctx,1203,140,40+Math.sin(t*1.4)*8);
// hills (landmark silhouette) and the sea lapping the shore at left
ctx.fillStyle='#2a3448';ctx.beginPath();ctx.moveTo(0,480);ctx.lineTo(340,300);ctx.lineTo(700,430);ctx.lineTo(1280,260);ctx.lineTo(1280,620);ctx.lineTo(0,620);ctx.fill();water(ctx,742,t,58);
ctx.fillStyle='#8a93a8';ctx.beginPath();ctx.ellipse(240,600,180,50,0,0,7);ctx.ellipse(1080,610,200,46,0,0,7);ctx.fill();
// warehouse (landmark 820,330) with lit window, crates, barrel and door lantern
stoneWall(ctx,820,330,260,220);ctx.fillStyle='#ffd98a';ctx.fillRect(846,366,34,44);ctx.strokeStyle=PAL.woodDark;ctx.lineWidth=3;ctx.strokeRect(846,366,34,44);ctx.beginPath();ctx.moveTo(863,366);ctx.lineTo(863,410);ctx.stroke();crate(ctx,1096,496,44);crate(ctx,1108,452,40);barrel(ctx,786,500);ctx.fillStyle=PAL.woodDark;ctx.fillRect(910,410,90,140);ctx.fillStyle=PAL.ink;ctx.beginPath();ctx.arc(985,485,5,0,7);ctx.fill();glow(ctx,1092,398,40);ctx.fillStyle=PAL.ink;ctx.fillRect(1086,382,5,26);ctx.fillStyle=PAL.lampGlow;ctx.fillRect(1081,374,15,15);
// fence posts and rope along the path, gulls, grass tufts
ctx.fillStyle=PAL.woodDark;for(const fx of [60,300,560,820,1120])ctx.fillRect(fx-4,556,8,52);drawGull(ctx,300,540,t);drawGull(ctx,700,470,t);ctx.strokeStyle=PAL.green;ctx.lineWidth=2;const gr=rng(14);for(let i=0;i<8;i++){const gx=gr()*1240+20,gy=636+gr()*90;ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(gx-4,gy-11);ctx.lineTo(gx+4,gy-13);ctx.stroke()}
sign(ctx,520,430,'FAR SHORE',18);ctx.strokeStyle=PAL.woodDark;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(520,450);ctx.lineTo(520,560);ctx.stroke();sign(ctx,300,520,'RIGGING LOFT',13);sign(ctx,760,520,'TIDE-GATE',13);stoneFloor(ctx,640);if(hasMoth(view,'moth-far-shore'))mothDraw(ctx,950,350,t);rain(ctx,t,13);vignette(ctx)}
