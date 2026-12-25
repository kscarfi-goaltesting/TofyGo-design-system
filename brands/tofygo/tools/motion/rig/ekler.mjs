import {PAW,E,C,ell,GROUND,CX} from './anim.mjs';
const cl=u=>Math.max(0,Math.min(1,u));let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const PAR=[...Array(26)].map((_,i)=>({a:-Math.PI/2+(i/25-.5)*2.5+(rnd()-.5)*.2,v:1150+rnd()*900,r:40+rnd()*34,s:(rnd()-.5)*9,c:[C.sari,C.krem,C.dusk,C.mercan][i%4],d:rnd()*60}));
const pl=(d,x,y,s,a,sy=1)=>{const c=Math.cos(a),q=Math.sin(a),o=[];for(let i=0;i<d.length;i+=2){const X=d[i]*s,Y=d[i+1]*s*sy;o.push(x+X*c-Y*q,y+X*q+Y*c)}return o};
const isin=(o,key,cx,cy,t,dur,dirs,r,w,col)=>{if(t<0||t>dur)return;const u=t/dur,a=E.yuk(Math.min(1,u*1.5)),b=E.yuk(cl((u-.3)/.7));if(a-b<.02)return;dirs.forEach((d,i)=>{const p=[cx+Math.cos(d)*(r+b*110),cy+Math.sin(d)*(r+b*110)],q=[cx+Math.cos(d)*(r+a*130),cy+Math.sin(d)*(r+a*130)];o.push({d:[...p,...p,...q,...q],stroke:col,w,open:1,key:key+i})})};
export function ekler(c,T){const on=[],arka=[];
 if(c.imza&&T>=430){const s=T<600?1+.16*(1-E.otur(cl((T-330)/220))):1;PAW.forEach((d,i)=>on.push({d:pl(d,1303,1310,325*s*.98,.17),fill:C.sari,key:'iz'+i}));}
 if(c.imza){const d=T-330;if(d>0&&d<420)for(let i=0;i<10;i++){const a=i/10*6.28+.3,u=E.yuk(d/420),R=360+u*230,s=(1-u)*30;if(s>1)on.push({d:pl(ell(0,0,1,1.25),1303+Math.cos(a)*R,1310+Math.sin(a)*R,s,a+1.57),fill:C.sari,key:'damla'+i})}}
 if(c.konfeti){const d=T-c.konfeti-230;if(d>0&&d<1100)PAR.forEach((q,i)=>{const u=(d-q.d)/1000;if(u<=0)return;const X=CX+Math.cos(q.a)*q.v*u*(1-u*.25)*.95,Y=GROUND-120+Math.sin(q.a)*q.v*u+1500*u*u,s=Math.min(1,u*8)*Math.max(0,1-Math.max(0,u-.55)/.4);if(s>.03&&Y<GROUND+40)arka.push({d:pl(ell(0,0,1,1.3),X,Y,q.r*s,q.s*u),fill:q.c,key:'damla'+i})})}
 if(c.ses)for(let i=0;i<2;i++){const d=(T%1200)-i*600;isin(on,'ses'+i,1190,470,d<0?d+1200:d,620,[-.95,-.5,-.05],190,30,C.sari)}
 if(c.id=='cak')isin(on,'isin',1165,930,T-1050,360,[-2.5,-1.9,-1.3,-.7,-.1,.5],240,34,C.mor);
 if(c.id=='sasir')isin(on,'isin',652,330,T-130,380,[-2.35,-1.95,-1.57,-1.19,-.79],470,34,C.sari);
 if(c.kart){const ey=1560;on.push({d:[-900,ey,-900,ey,2200,ey,2200,ey,2200,ey,2200,2800,2200,2800,2200,2800,-900,2800,-900,2800,-900,2800,-900,ey,-900,ey],fill:C.mor,key:'kart'});const a=E.otur(cl((T-300)/220));if(T>300)[160,1144].forEach((p,i)=>{const y=ey+(1-a)*170+20;on.push({d:ell(p,y,112,96),stroke:C.krem,w:60,key:'uckenar'+i});on.push({d:ell(p,y,112,96),fill:C.koyu,key:'uc'+i})})}
 return{on,arka}}
export const tam=(c,T,L)=>{const{on,arka}=ekler(c,T),n=arka.length;const M=L.map(e=>e.clip!=null?{...e,clip:e.clip+n}:e);if(c.imza&&T<520){const k=M.findIndex(e=>e.key.startsWith('patiR'));if(k>=0)return[...arka,...M.slice(0,k),...on,...M.slice(k)]}return[...arka,...M,...on]};
