// item-icons.js — inventory icons for every item id plus moth
import {PAL} from './palette.js';
function box(ctx,x,y,s){ctx.save();ctx.translate(x,y)}
function end(ctx){ctx.restore()}
export const itemIcons={
'parcel':(c,x,y,s)=>{box(c,x,y,s);c.fillStyle=PAL.paper;c.fillRect(2,6,s-4,s-12);c.strokeStyle=PAL.woodDark;c.strokeRect(2,6,s-4,s-12);c.fillStyle=PAL.red;c.beginPath();c.arc(s/2,s/2,6,0,7);c.fill();c.strokeStyle=PAL.gold;c.beginPath();c.moveTo(2,s/2);c.lineTo(s-2,s/2);c.stroke();end(c)},
'brass-key':(c,x,y,s)=>{box(c,x,y,s);c.strokeStyle=PAL.gold;c.lineWidth=4;c.beginPath();c.arc(12,s/2,7,0,7);c.stroke();c.beginPath();c.moveTo(18,s/2);c.lineTo(s-4,s/2);c.moveTo(s-10,s/2);c.lineTo(s-10,s/2+7);c.moveTo(s-4,s/2);c.lineTo(s-4,s/2+7);c.stroke();end(c)},
'matches':(c,x,y,s)=>{box(c,x,y,s);c.fillStyle=PAL.red;c.fillRect(4,10,s-8,s-20);c.fillStyle=PAL.paper;c.fillRect(8,14,s-16,10);c.strokeStyle=PAL.wood;c.beginPath();c.moveTo(10,6);c.lineTo(16,s-6);c.stroke();end(c)},
'shiny-button':(c,x,y,s)=>{box(c,x,y,s);c.fillStyle='#c0d6e8';c.beginPath();c.arc(s/2,s/2,s/3,0,7);c.fill();c.strokeStyle='#fff';c.stroke();c.fillStyle=PAL.ink;c.fillRect(s/2-5,s/2-2,3,3);c.fillRect(s/2+2,s/2-2,3,3);c.fillRect(s/2-5,s/2+3,3,3);c.fillRect(s/2+2,s/2+3,3,3);end(c)},
'oil-flask':(c,x,y,s)=>{box(c,x,y,s);c.fillStyle=PAL.teal;c.fillRect(s/2-9,12,18,s-18);c.fillStyle=PAL.gold;c.fillRect(s/2-4,4,8,10);c.fillStyle='rgba(255,217,138,.7)';c.fillRect(s/2-6,s/2,12,10);end(c)},
'lantern':(c,x,y,s)=>{box(c,x,y,s);c.strokeStyle=PAL.ink;c.lineWidth=3;c.strokeRect(10,10,s-20,s-14);c.fillStyle=PAL.lampGlow;c.fillRect(14,16,s-28,s-26);c.beginPath();c.arc(s/2,6,6,3,0);c.stroke();end(c)},
'tide-chart':(c,x,y,s)=>{box(c,x,y,s);c.fillStyle=PAL.paper;c.fillRect(4,4,s-8,s-8);c.strokeStyle=PAL.teal;c.beginPath();c.moveTo(6,s/2);c.bezierCurveTo(s/3,6,s*2/3,s-8,s-6,s/3);c.stroke();c.fillStyle=PAL.red;c.beginPath();c.arc(s/2,s/2,3,0,7);c.fill();end(c)},
'small-gear':(c,x,y,s)=>{box(c,x,y,s);c.fillStyle=PAL.gold;c.beginPath();c.arc(s/2,s/2,11,0,7);c.fill();for(let i=0;i<8;i++){const a=i*Math.PI/4;c.fillRect(s/2+Math.cos(a)*11-3,s/2+Math.sin(a)*11-3,6,6)}c.fillStyle=PAL.ink;c.beginPath();c.arc(s/2,s/2,4,0,7);c.fill();end(c)},
'gate-crank':(c,x,y,s)=>{box(c,x,y,s);c.strokeStyle=PAL.gold;c.lineWidth=4;c.beginPath();c.moveTo(8,s/2);c.lineTo(s-14,s/2);c.lineTo(s-14,10);c.stroke();c.fillStyle=PAL.woodDark;c.fillRect(s-20,6,12,8);end(c)},
'bell-rope':(c,x,y,s)=>{box(c,x,y,s);c.strokeStyle='#c9a86a';c.lineWidth=5;c.beginPath();c.moveTo(s/2,4);c.quadraticCurveTo(8,s/2,s/2,s-6);c.stroke();end(c)},
'bell-clapper':(c,x,y,s)=>{box(c,x,y,s);c.fillStyle=PAL.gold;c.fillRect(s/2-3,4,6,s-16);c.beginPath();c.arc(s/2,s-8,8,0,7);c.fill();end(c)},
'moth':(c,x,y,s)=>{box(c,x,y,s);c.fillStyle=PAL.moth;c.beginPath();c.ellipse(s/2-8,s/2,9,6,-.5,0,7);c.ellipse(s/2+8,s/2,9,6,.5,0,7);c.fill();end(c)},
};
