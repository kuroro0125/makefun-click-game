import {PAL} from './palette.js';import {skyGrad,glow,vignette,mothDraw,hasMoth,flag,gear,rng,moon} from './paint-helpers.js';
// Sef the keeper, drawn ~1.4x up from his old spiral-blob self: domed patterned
// shell with a rim, a head with an eye and a smile, little legs, and his lantern
// on a pole. Anchored at (x, y) = floor point; spans x-48..x+69, y-110..y,
// which stays inside his hotspot box (230..380, 500..630) at (300, 620).
function drawSefBig(ctx,x,y){ctx.save();ctx.translate(x,y);
ctx.fillStyle='#3c6647';for(const lx of [-30,-12,14,32]){ctx.beginPath();ctx.ellipse(lx,-4,9,5,0,0,7);ctx.fill()}
ctx.fillStyle=PAL.green;ctx.beginPath();ctx.ellipse(0,-34,48,30,0,0,7);ctx.fill();
ctx.strokeStyle=PAL.woodDark;ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(0,-34,48,30,0,0,7);ctx.stroke();
ctx.strokeStyle='#8a7a4a';ctx.lineWidth=2;for(const r of [34,20]){ctx.beginPath();ctx.ellipse(0,-34,r,r*.62,0,0,7);ctx.stroke()}
ctx.beginPath();ctx.moveTo(-48,-34);ctx.lineTo(48,-34);ctx.stroke();
ctx.fillStyle='#6a9a72';ctx.beginPath();ctx.arc(56,-42,13,0,7);ctx.fill();ctx.fillStyle=PAL.ink;ctx.beginPath();ctx.arc(60,-45,2.6,0,7);ctx.fill();ctx.strokeStyle=PAL.ink;ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(58,-38,5,0.3,1.9);ctx.stroke();
ctx.strokeStyle=PAL.woodDark;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-38,-52);ctx.lineTo(-38,-96);ctx.stroke();ctx.fillStyle=PAL.lampGlow;ctx.fillRect(-45,-110,14,14);ctx.strokeStyle=PAL.gold;ctx.lineWidth=2;ctx.strokeRect(-45,-110,14,14);
ctx.restore()}
export function paintLampRoom(ctx,view){const t=view.t;skyGrad(ctx);moon(ctx,268,168,16);ctx.fillStyle=PAL.water;ctx.fillRect(0,398,1280,74);ctx.strokeStyle=PAL.waterHi;ctx.beginPath();for(let i=0;i<10;i++){const yy=420+(i%3)*16;ctx.moveTo(200+i*95,yy);ctx.lineTo(240+i*95,yy)}ctx.stroke()
// side-window dressing: stars, a distant ship on each horizon, gulls. Drawn
// before the wall frame, which clips all of it to the window slits; the
// centre window (behind the lamp) is left exactly as it was.
{const sr=rng(23);ctx.fillStyle='#dfe7ee';for(const wx of [[196,436],[844,1084]]){for(let i=0;i<16;i++){ctx.globalAlpha=.3+.6*sr();ctx.fillRect(wx[0]+sr()*(wx[1]-wx[0]),130+sr()*230,2,2)}}ctx.globalAlpha=1;
const ship=(sx,s)=>{ctx.fillStyle='#141c2e';ctx.beginPath();ctx.moveTo(sx-26*s,392);ctx.lineTo(sx+26*s,392);ctx.lineTo(sx+18*s,398);ctx.lineTo(sx-18*s,398);ctx.fill();ctx.fillRect(sx-1,392-34*s,2,34*s);ctx.beginPath();ctx.moveTo(sx+3,392-32*s);ctx.lineTo(sx+3,392-4*s);ctx.lineTo(sx+20*s,392-4*s);ctx.fill();ctx.beginPath();ctx.moveTo(sx-3,392-28*s);ctx.lineTo(sx-3,392-4*s);ctx.lineTo(sx-16*s,392-4*s);ctx.fill()};
ship(310,1);ship(962,.8);
ctx.strokeStyle='#cfe0ee';ctx.lineWidth=2;const gull=(gx,gy,s)=>{ctx.beginPath();ctx.moveTo(gx-9*s,gy);ctx.quadraticCurveTo(gx-4*s,gy-6*s,gx,gy);ctx.quadraticCurveTo(gx+4*s,gy-6*s,gx+9*s,gy);ctx.stroke()};gull(238,238,1);gull(392,196,.8);gull(902,224,.9);gull(1036,268,.7)}
// wall frame leaving window slits open to sea/sky
ctx.fillStyle='#232b40';ctx.fillRect(0,0,180,560);ctx.fillRect(1100,0,180,560);ctx.fillRect(0,0,1280,118);ctx.fillRect(452,0,44,560);ctx.fillRect(784,0,44,560);ctx.fillRect(0,472,1280,88);
const lit=flag(view,'lampLit');
if(lit){const a=Math.sin(t*.6)*.7;ctx.save();ctx.translate(640,300);ctx.rotate(a);const g=ctx.createLinearGradient(0,0,620,0);g.addColorStop(0,'rgba(255,217,138,.75)');g.addColorStop(1,'rgba(255,217,138,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,-16);ctx.lineTo(620,-110);ctx.lineTo(620,110);ctx.lineTo(0,16);ctx.fill();const dr=rng(8);ctx.fillStyle='#ffe9a8';for(let i=0;i<14;i++){const mx=90+((dr()*520+t*14)%540);ctx.globalAlpha=.3+.5*Math.abs(Math.sin(t*2+i));ctx.fillRect(mx,(dr()-0.5)*mx*0.32,3,3)}ctx.globalAlpha=1;ctx.restore();glow(ctx,640,300,170)}
// great lamp: brass housing, concentric lens rings, glow core
ctx.fillStyle='#8a6a3a';ctx.beginPath();ctx.moveTo(566,182);ctx.lineTo(714,182);ctx.lineTo(686,216);ctx.lineTo(594,216);ctx.fill();ctx.beginPath();ctx.moveTo(594,384);ctx.lineTo(686,384);ctx.lineTo(714,418);ctx.lineTo(566,418);ctx.fill();ctx.fillStyle=PAL.ink;ctx.fillRect(540,212,200,176);ctx.strokeStyle=PAL.gold;ctx.lineWidth=5;ctx.strokeRect(540,212,200,176);
ctx.fillStyle=lit?PAL.lampGlow:'#33405e';ctx.beginPath();ctx.arc(640,300,56,0,7);ctx.fill();ctx.strokeStyle=lit?'#fff3cf':PAL.gold;for(const r of [46,34,22]){ctx.globalAlpha=.65;ctx.lineWidth=3;ctx.beginPath();ctx.arc(640,300,r,0,7);ctx.stroke()}ctx.globalAlpha=1;if(lit){ctx.fillStyle='#fff8e2';ctx.beginPath();ctx.arc(640,300,15,0,7);ctx.fill()}
// gears + chains at the housing sides
gear(ctx,478,238,19,lit?t:0.3);gear(ctx,802,238,19,lit?-t:0.8);ctx.strokeStyle=PAL.gold;ctx.lineWidth=2;ctx.setLineDash([4,5]);ctx.beginPath();ctx.moveTo(560,182);ctx.lineTo(492,224);ctx.moveTo(720,182);ctx.lineTo(788,224);ctx.stroke();ctx.setLineDash([]);
// floor, railing arc, floor grate
ctx.fillStyle=PAL.stoneDark;ctx.fillRect(0,560,1280,240);ctx.strokeStyle=PAL.ink;ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(640,512,318,52,0,0.15,Math.PI-0.15);ctx.stroke();for(const px of [392,500,640,780,888]){ctx.beginPath();ctx.moveTo(px,540);ctx.lineTo(px,592);ctx.stroke()}ctx.fillStyle='#20263a';ctx.fillRect(548,652,184,84);ctx.strokeStyle=PAL.stone;for(let x=568;x<724;x+=22){ctx.beginPath();ctx.moveTo(x,658);ctx.lineTo(x,730);ctx.stroke()}
if(lit)drawSefBig(ctx,300,620);if(hasMoth(view,'moth-lamp-room'))mothDraw(ctx,1100,160,t);vignette(ctx)}
