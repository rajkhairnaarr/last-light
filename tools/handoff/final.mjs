import {createRequire} from 'module';const r=createRequire('/home/user/');const {chromium}=r('playwright');const sharp=r('sharp');
import http from 'http';import fs from 'fs';
const T={html:'text/html',js:'text/javascript',css:'text/css',json:'application/json',webp:'image/webp',png:'image/png'};const D=process.argv[2];
http.createServer((q,s)=>{let f=D+new URL(q.url,'http://x').pathname;if(f.endsWith('/'))f+='index.html';const t=T[f.split('.').pop()];if(!t||!fs.existsSync(f)){s.writeHead(415);return s.end()}s.writeHead(200,{'content-type':t});fs.createReadStream(f).pipe(s)}).listen(4143);
const b=await chromium.launch();const p=await b.newPage({viewport:{width:750,height:312},hasTouch:true,isMobile:true});const e=[];p.on('pageerror',x=>e.push(''+x));
await p.goto('http://localhost:4143/?touch=1&q=medium');await p.waitForFunction(()=>window.__game?.ready,null,{timeout:60000,polling:300});
await p.waitForTimeout(800);await p.getByText('Play').first().tap();await p.waitForTimeout(3000);
const c=[];const shot=async()=>c.push(await p.screenshot());
const L=[{}];
const V=[[7,27,50,.2,-.13],[-14,22,-70,-2.4,.1],[0,44,-10,.4,.08],[-14,3,10,.45,-.02],[4,30,-60,2.9,.2],[20,9,30,.3,-.1]];
const base=await p.evaluate(()=>({...__game.ctx.look}));
for(const l of L)for(const [x,y,z,w,t] of V){
await p.evaluate(([l,x,y,z,w,t])=>{Object.assign(__game.ctx.look,l);const P=__game.ctx.player;P.teleport(P.position.clone().set(x,y,z),w,t);P.soar()},[{...base,...l},x,y,z,w,t]);await p.waitForTimeout(1700);await shot()}
await sharp({create:{width:1500,height:936,channels:3,background:'#000'}}).composite(c.map((input,i)=>({input,left:(i%2)*750,top:(i>>1)*312}))).png().toFile(D+'/../grades.png');console.log(e);process.exit(0)
