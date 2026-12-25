import {build,buildSide,draw,C,DEF,SDEF,ell,PADS,PADM,smooth,path,GROUND,CX} from './rig.mjs';
export const bz=(x1,y1,x2,y2)=>x=>{if(x<=0)return 0;if(x>=1)return 1;let a=0,b=1,t=x;const X=t=>3*(1-t)*(1-t)*t*x1+3*(1-t)*t*t*x2+t*t*t,Y=t=>3*(1-t)*(1-t)*t*y1+3*(1-t)*t*t*y2+t*t*t;for(let i=0;i<24;i++){t=(a+b)/2;X(t)<x?a=t:b=t}return Y(t)};
// marka eğrileri
export const E={kaldir:bz(.3,0,.2,1),bas:bz(.6,0,1,.6),otur:bz(.2,1.4,.4,1),ak:bz(.45,0,.2,1),nefes:x=>.5-.5*Math.cos(Math.PI*x),duz:x=>x,dus:x=>x*x,yuk:x=>1-(1-x)*(1-x)};
export const track=(k,t)=>{if(typeof k=='number')return k;if(typeof k=='function')return k(t);if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<=k[i][0]){const a=k[i-1],b=k[i],u=(t-a[0])/(b[0]-a[0]||1);return a[1]+(b[1]-a[1])*E[b[2]||'ak'](u)}return k[k.length-1][1]};
const blinkAt=(L,t)=>{let m=1;for(const b of L){const d=t-b;if(d>-70&&d<=0)m=Math.min(m,1-E.bas((d+70)/70));else if(d>0&&d<50)m=0;else if(d>=50&&d<190)m=Math.min(m,E.kaldir((d-50)/140))}return m};
export function sampler(c){ // yaylı ikincil hareketi önceden çözer
  const D=c.dur,side=c.view=='side',def=side?SDEF:DEF;const raw=t=>{const p={};for(const k in c.k)p[k]=Array.isArray(def[k])&&!Array.isArray(c.k[k]?.[0])?(typeof c.k[k]=='function'?c.k[k](t):c.k[k]):track(c.k[k],t);if(c.fn)Object.assign(p,c.fn(t,p));if(c.blink){const b=blinkAt(c.blink,t);if(side)p.lid=(p.lid??1)*b;else{p.lidL=(p.lidL??1)*b;p.lidR=(p.lidR??1)*b}}return p};
  const dt=1000/240,n=Math.round(D/dt),wrap=t=>c.loop?((t%D)+D)%D:Math.max(0,Math.min(D,t));
  const pos=t=>{const p=raw(wrap(t));return[(c.scroll?0:(p.x||0))+(p.lean||0)*.8+(p.hx||0)+Math.sin(p.hr||0)*700,(p.y||0)+((p.sq??1)-1)*1900-(p.hy||0)]};
  let a=0,va=0,b=0,vb=0;const A=new Float32Array(n+1),B=new Float32Array(n+1);const w=2*Math.PI*(c.spring||3.1),z=.24,h=dt/1000;const rep=c.loop?3:1;
  for(let r=0;r<rep;r++)for(let i=0;i<=n;i++){const t=i*dt,p0=pos(t-dt*3),p1=pos(t),p2=pos(t+dt*3),q=(dt*3/1000)**2;const ax=Math.max(-30000,Math.min(30000,(p0[0]-2*p1[0]+p2[0])/q)),ay=Math.max(-40000,Math.min(40000,(p0[1]-2*p1[1]+p2[1])/q));
    va+=(-w*w*a-2*z*w*va-ax*.0042)*h;a+=va*h;vb+=(-w*w*b-2*z*w*vb-ay*.0034)*h;b+=vb*h;A[i]=a;B[i]=b}
  const at=(Ar,t)=>{const x=Math.max(0,Math.min(n,t/dt)),i=Math.floor(x);return Ar[i]+(Ar[Math.min(n,i+1)]-Ar[i])*(x-i)};
  return t=>{t=wrap(t);const p=raw(t),k=c.soft??1,aa=Math.max(-.34,Math.min(.34,at(A,t)*k)),bb=Math.max(-.3,Math.min(.3,at(B,t)*k));if(side){p.ear=(p.ear||0)+aa*.7+bb*.5;p.tu=(p.tu||0)+aa+bb*.5;p.tail=(p.tail||0)+bb*.9}else{p.eL=(p.eL||0)+aa*.6-(-bb)*.8;p.eR=(p.eR||0)+aa*.6-bb*.8;p.tu=(p.tu||0)+aa*1.1}return p}}
export const frame=(c,t,S)=>{const p=(S||(c._s??=sampler(c)))(t);return c.view=='side'?buildSide(p):build(p)};
// pati izi (yerel birim yarıçap 1, dik)
export const PAW=[...PADS.map(u=>ell(0,0,u[2]*1.3,u[3]*1.3).map((v,i,a)=>v).reduce((o,v,i,a)=>{if(i%2==0){const x=a[i],y=a[i+1],c=Math.cos(u[4]),s=Math.sin(u[4]);o.push(u[0]*1.12+x*c-y*s,u[1]*1.18-.02+x*s+y*c)}return o},[])),PADM.map((v,i)=>i%2?(v-.3)*1.28+.36:v*1.28)];
export const paw=(ctx,x,y,r,a,fill,sy=1,al=1)=>{ctx.save();ctx.globalAlpha*=al;ctx.translate(x,y);ctx.scale(1,sy);ctx.rotate(a);ctx.scale(r,r);ctx.fillStyle=fill;for(const d of PAW){path(ctx,d);ctx.closePath();ctx.fill()}ctx.restore()};
export {draw,C,path,ell,smooth,GROUND,CX,build,buildSide};
