// paint-tide-gate.js — tide-gate painter, wheel and gate
import {PAL} from './palette.js';import {skyGrad,rain,water,stoneWall,vignette,mothDraw,hasMoth,flag,glow,stars,moon,sign,rng} from './paint-helpers.js';
import {drawGull} from './characters.js';
export function paintTideGate(ctx,view){const t=view.t;skyGrad(ctx);stars(ctx,17,34,180);moon(ctx,150,74,22);const open=flag(view,'gateOpen');stoneWall(ctx,80,200,1120,360,PAL.stoneDark);
// gate leaves, chains and counterweights (landmark: gate 440..840)
ctx.fillStyle='#20293e';const gy=open?430:270;ctx.fillRect(440,gy,400,290-(open?160:0));ctx.strokeStyle=PAL.ink;ctx.lineWidth=8;for(let x=470;x<840;x+=60){ctx.beginPath();ctx.moveTo(x,gy);ctx.lineTo(x,560);ctx.stroke()}ctx.strokeStyle=PAL.gold;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(470,200);ctx.quadraticCurveTo(540,268,612,282);ctx.moveTo(1068,200);ctx.quadraticCurveTo(760,268,668,282);ctx.stroke();ctx.fillStyle=PAL.ink;ctx.fillRect(596,262,26,34);ctx.fillRect(658,262,26,34);
// stone apron and puddles catching lamplight, foam when the sea is let through
ctx.fillStyle=PAL.stoneDark;ctx.fillRect(0,560,1280,240);ctx.fillStyle='rgba(180,225,235,.20)';ctx.beginPath();ctx.ellipse(300,648,110,15,0,0,7);ctx.ellipse(1010,676,130,17,0,0,7);ctx.fill();if(open){const fr=rng(8);ctx.fillStyle='#eaf7ff';for(let i=0;i<6;i++){ctx.globalAlpha=.3+.5*Math.abs(Math.sin(t*3+i));ctx.fillRect(452+fr()*370,566+fr()*26,4,3)}ctx.globalAlpha=1}
water(ctx,580,t,220);
// great wheel (landmark 1020,340) with rim bolts, hub and crank socket
ctx.strokeStyle=PAL.gold;ctx.lineWidth=9;ctx.beginPath();ctx.arc(1020,340,64,0,7);ctx.stroke();for(let i=0;i<4;i++){const a=i*Math.PI/4+(open?t*.4:0);ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(1020,340);ctx.lineTo(1020+Math.cos(a)*64,340+Math.sin(a)*64);ctx.stroke()}ctx.fillStyle=PAL.ink;ctx.beginPath();ctx.arc(1020,340,13,0,7);ctx.fill();ctx.fillStyle=PAL.gold;ctx.fillRect(1013,333,14,14);if(flag(view,'tideChartRead'))glow(ctx,1020,340,54,'rgba(255,217,138,.28)');
// lantern post by the path, gull on the wall, warning sign
ctx.fillStyle=PAL.ink;ctx.fillRect(238,428,7,132);glow(ctx,242,420,46);ctx.fillStyle=PAL.lampGlow;ctx.fillRect(236,412,13,16);ctx.strokeStyle=PAL.ink;ctx.strokeRect(236,412,13,16);drawGull(ctx,876,196,t);sign(ctx,180,640,'TIDE-GATE',14);
if(open)glow(ctx,640,420,110,'rgba(255,200,120,.5)');if(hasMoth(view,'moth-tide-gate'))mothDraw(ctx,200,260,t);rain(ctx,t,17);vignette(ctx)}
