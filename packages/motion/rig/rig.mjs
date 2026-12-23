// TofyGo hareket iskeleti. Ölçüler onaylı ön görünüşten (R2) alındı: zemin y=2043, orta x=652.
export const C={kahve:'#CF8B5C',koyu:'#3A2462',mercan:'#F2695A',krem:'#FFF4E0',mor:'#8350DA',sari:'#FFD966',dusk:'#B596E9',yesil:'#57B269',morning:'#F7F5FF'};
export const GROUND=2043, CX=652;
const lerp=(a,b,t)=>a+(b-a)*t, clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const rot=(x,y,a,cx=0,cy=0)=>{const c=Math.cos(a),s=Math.sin(a);x-=cx;y-=cy;return[cx+x*c-y*s,cy+x*s+y*c]};
// yol: [x,y, x1,y1,x2,y2,x,y, ...]
const mirror=(p)=>{ // yarım yol (alttan üste) -> kapalı simetrik yol
  const q=p.slice(), n=p.length; for(let i=n-2;i>=2;i-=6){ const e=i-6; q.push(1304-p[i-2],p[i-1],1304-p[i-4],p[i-3],1304-p[e],p[e+1]); } return q; };
export const ell=(cx,cy,rx,ry)=>{const k=.5523;return[cx-rx,cy,cx-rx,cy-ry*k,cx-rx*k,cy-ry,cx,cy-ry,cx+rx*k,cy-ry,cx+rx,cy-ry*k,cx+rx,cy,cx+rx,cy+ry*k,cx+rx*k,cy+ry,cx,cy+ry,cx-rx*k,cy+ry,cx-rx,cy+ry*k,cx-rx,cy]};
const HEAD=mirror([652,1068, 520,1068,420,1052,340,1026, 235,990,170,918,146,848, 139,853,128,858,113,858, 88,858,78,835,81,812, 84,785,100,758,119,741, 113,743,106,743,98,742, 76,740,64,722,67,702, 71,668,105,648,138,630, 163,568,190,520,228,470, 300,378,390,310,495,280, 548,262,600,254,652,254]);
const TUFT_L=[492,310, 480,200,512,78,592,78, 652,78,668,165,652,254, 648,310,610,345,570,345, 530,345,500,330,492,310];
const TUFT_R=[652,254, 680,190,728,84,790,84, 852,84,868,185,806,292, 800,320,770,345,735,345, 690,345,655,310,652,254];
const MUZZLE=[449,838, 449,740,540,660,668,660, 796,660,885,745,885,838, 885,930,790,992,667,992, 545,992,449,930,449,838];
const NOSE=[597,720, 597,697,632,685,672,685, 712,685,747,697,747,720, 747,745,705,783,672,783, 640,783,597,745,597,720];
const TORSO=mirror([652,1776, 612,1778,560,1838,470,1838, 380,1838,330,1810,312,1765, 296,1725,290,1690,290,1645, 290,1450,362,1262,424,1126, 420,1090,402,1060,394,1036, 440,1000,540,980,652,980]);
const FOOT=[-178,0, -178,-50,-125,-77,-65,-77, 30,-77,132,-50,170,-6, 180,24,160,64,112,70, 40,76,-30,76,-80,73, -146,68,-178,44,-178,0];
const BELLY=[656,1108, 525,1108,414,1290,414,1460, 414,1620,520,1728,656,1728, 790,1728,894,1620,894,1455, 894,1285,785,1108,656,1108];
export const PADS=[[-.62,-.13,.19,.225,-.35],[-.23,-.55,.2,.245,-.1],[.25,-.55,.2,.245,.1],[.63,-.13,.19,.225,.35]];
export const PADM=[-.5,.34, -.5,.1,-.26,-.08,0,-.08, .26,-.08,.5,.1,.5,.34, .5,.56,.34,.64,.2,.62, .08,.6,-.08,.6,-.2,.62, -.34,.64,-.5,.56,-.5,.34];
// noktalardan pürüzsüz kapalı/açık yol
export const smooth=(P,closed)=>{const n=P.length,g=i=>closed?P[(i+n)%n]:P[clamp(i,0,n-1)],o=[P[0][0],P[0][1]];for(let i=0;i<(closed?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);o.push(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,c[0],c[1])}return o};
const bez=(a,b,c,d,t)=>{const u=1-t;return[u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]]};
const samplePath=(p,step=8)=>{const o=[[p[0],p[1]]];let x=p[0],y=p[1];for(let i=2;i<p.length;i+=6){for(let k=1;k<=step;k++)o.push(bez([x,y],[p[i],p[i+1]],[p[i+2],p[i+3]],[p[i+4],p[i+5]],k/step));x=p[i+4];y=p[i+5]}return o};
// değişken kalınlıkta şerit (kâğıt boşluğu)
export const join=(a,b)=>{const p=smooth(a,false),q=smooth(b,false);const f=[q[0],q[1]];const c=[p[p.length-2],p[p.length-1]];return[...p,...(Math.hypot(c[0]-f[0],c[1]-f[1])<.01?[]:[...c,...f,...f]),...q.slice(2)]};
export const ribbon=(P,w)=>{const L=[],R=[],n=P.length;for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1];const m=Math.hypot(dx,dy)||1;dx/=m;dy/=m;const h=w(i/(n-1))/2;L.push([P[i][0]-dy*h,P[i][1]+dx*h]);R.unshift([P[i][0]+dy*h,P[i][1]-dx*h])}return smooth([...L,...R],true)};
// uzuv: S omuz, H el; kavis b (px), yarıçap r(t)
const tube=(S,H,ctrl,r,N=8,cap=5)=>{const[c1,c2]=ctrl,P=[],T=[];for(let i=0;i<=N;i++){const t=i/N;P.push(bez(S,c1,c2,H,t));}for(let i=0;i<=N;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(N,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1];const m=Math.hypot(dx,dy)||1;T.push([dx/m,dy/m])}
  const L=[],R=[];for(let i=0;i<=N;i++){const h=r(i/N);L.push([P[i][0]+T[i][1]*h,P[i][1]-T[i][0]*h]);R.push([P[i][0]-T[i][1]*h,P[i][1]+T[i][0]*h])}
  const Z=[],z=T[0],hz=r(0);{const b0=Math.atan2(z[0],-z[1])+Math.PI;for(let k=1;k<cap;k++){const a=b0+Math.PI*k/cap*1;Z.push([S[0]+Math.cos(a+Math.PI)*hz,S[1]+Math.sin(a+Math.PI)*hz])}}
  const E=[],e=T[N],h=r(1);const a0=Math.atan2(-e[0],e[1]);for(let k=1;k<cap;k++){const a=a0+Math.PI*k/cap;E.push([H[0]+Math.cos(a)*h,H[1]+Math.sin(a)*h])}
  return{L,R,E,P,T,end:e,all:[...L,...E,...R.slice().reverse(),...Z]}};
export const DEF={x:0,y:0,rot:0,sq:1,lean:0, hx:0,hy:0,hr:0,tx:0,ty:0,hs:1, eL:0,eR:0,tu:0, lidL:1,lidR:1,calm:0, px:0,py:0,ps:1, bL:0,bR:0,ba:0, mw:1,mo:0,ms:1,oo:0,mx:0, ck:1,
  aLx:200,aLy:1450,aLh:194,aLe:.95,aLp:0,aLs:1,aLf:0, aRx:1104,aRy:1450,aRh:166,aRe:.95,aRp:0,aRs:1,aRf:0, fLx:0,fLy:0,fLr:0,fRx:0,fRy:0,fRr:0, br:0, sit:0, sL:0, sR:0};
const ARM_L=430;
export function build(p0,opt={}){ // -> çizim listesi [{d,fill}|{d,stroke,w,open}]
  const p={...DEF,...p0}, out=[], B=opt.border??84, G=opt.gap??28, border=[];
  const sx=1/Math.sqrt(p.sq), br=p.br;
  // gövde dünyası: esneme, eğilme, dönme, taşıma
  const W=(x,y)=>{let h=(GROUND-y);const k=h/1965;let X=CX+(x-CX)*sx, Y=GROUND-h*p.sq; X+=p.lean*k*k*1; if(p.rot){[X,Y]=rot(X,Y,p.rot,CX,GROUND-700)} return[X+p.x,Y-p.y]};
  const map=(d,f)=>{const o=new Array(d.length);for(let i=0;i<d.length;i+=2){const q=f(d[i],d[i+1]);o[i]=q[0];o[i+1]=q[1]}return o};
  // baş: boyun etrafında
  const bodyUp=br*10;
  const sd=p.sit*262, seat=(x,y)=>{if(!p.sit)return[x,y];const k=y<1480?1:(1776-y)/296;const Y=y<1480?y+sd:lerp(2040,1480+sd,clamp(k));const w=1+p.sit*.16*clamp((y-1250)/400);return[CX+(x-CX)*w,lerp(y,Y,p.sit)]};
  const Hd=(x,y)=>{let X=CX+(x-CX)*(1/Math.sqrt(p.hs)),Y=1040-(1040-y)*p.hs;[X,Y]=rot(X,Y,p.hr,CX,1010);return W(X+p.hx,Y+p.hy-bodyUp+sd)};
  const face=(dep)=>(x,y)=>{const far=(x-CX)*Math.sign(p.tx||1)>0?1-Math.abs(p.tx)*.12*dep:1;const X=CX+(x-CX)*far+p.tx*78*dep,Y=y+p.ty*62*dep;return Hd(X,Y)};
  let sec='',nn=0;const S_=(q)=>{sec=q;nn=0};const push=(d,fill,o={})=>out.push({d,fill,...o,key:sec+nn++});
  const st=(d,w,col=C.krem,o={})=>out.push({d,stroke:col,w,...o,key:sec+nn++});
  // --- bacaklar
  const leg=(s)=>{const m=x=>s<0?x:1304-x, q=s<0?{x:p.fLx,y:p.fLy,r:p.fLr}:{x:p.fRx,y:p.fRy,r:-p.fRr};const f=(x,y)=>[x,y];
    const S=[m(462),1650], H=[m(470)+q.x,1914-q.y];const comp=Math.max(0,264-Math.hypot(H[1]-S[1],H[0]-S[0]));const c1=[lerp(S[0],H[0],.33)+(s*-1)*(-comp*.45),lerp(S[1],H[1],.33)],c2=[lerp(S[0],H[0],.7)+(s*-1)*(-comp*.45),lerp(S[1],H[1],.7)];
    const T=tube(S,H,[c1,c2],t=>lerp(167,126,t*t));
    const fc=[m(408)+q.x,1968-q.y], fr=q.r; const foot=map(FOOT,(x,y)=>{const a=rot(s<0?x:-x,y,fr);return[fc[0]+a[0],fc[1]+a[1]]});
    const gapP=[];for(let i=0;i<=10;i++){let x=lerp(-92,46,i/10),y=-84+Math.pow((x+60)/106,2)*(x>-60?16:18); if(s>0)x=-x;const r=rot(x,y,fr);gapP.push([fc[0]+r[0],fc[1]+r[1]])}
    return{tube:map(smooth(T.all,true),W),foot:map(foot,W),gap:map(ribbon(gapP,t=>t<.3?18:18*Math.pow(Math.max(0,1-(t-.3)/.7),.8)),W)}};
  const LG=leg(-1),RG=leg(1);
  // --- kollar
  const arm=(s)=>{const L=s<0;const S=[L?428:876,1122-bodyUp*.8+sd], T0=[L?p.aLx:p.aRx,L?p.aLy:p.aRy], hd=(L?p.aLh:p.aRh)*Math.PI/180, el=L?p.aLe:p.aRe, sc=L?p.aLs:p.aRs, palm=L?p.aLp:p.aRp;
    const up=[Math.sin(hd),-Math.cos(hd)], d=Math.hypot(T0[0]-S[0],T0[1]-S[1])||1, k2=lerp(150,185,palm)*el; // el yönü: 0 yukarı, 90 sağ
    const c2=[T0[0]-up[0]*k2,T0[1]-up[1]*k2]; const e1=Math.hypot(c2[0]-S[0],c2[1]-S[1])||1, k1=Math.min(150,e1*.55); const c1=[S[0]+(c2[0]-S[0])/e1*k1+s*18,S[1]+(c2[1]-S[1])/e1*k1];
    const wr=lerp(104,96,palm)*lerp(1,sc,.5); const T=tube(S,T0,[c1,c2],t=>lerp(64,wr,Math.sin(Math.min(1,t*1.04)*Math.PI/2)*.72+t*.28));
    const N=T.L.length; // manşet: uçtan geriye
    const ci=N-3, A=T.L[ci],Bp=T.R[ci]; const cuffC=[(A[0]+Bp[0])/2+T.end[0]*58,(A[1]+Bp[1])/2+T.end[1]*58]; const cu=[Bp];for(let k=1;k<6;k++){const t=k/6;const u=1-t;cu.push([u*u*Bp[0]+2*u*t*cuffC[0]+t*t*A[0],u*u*Bp[1]+2*u*t*cuffC[1]+t*t*A[1]])}
    cu.push(A);const ink=join([...T.L.slice(ci),...T.E,...T.R.slice(ci).reverse()],cu);
    const ang=hd; const R=lerp(98,140,palm)*sc; const pc=[T0[0]+up[0]*lerp(0,20,palm),T0[1]+up[1]*lerp(0,20,palm)];
    const loc=(x,y)=>{const a=rot(x*R,y*R,ang);return[pc[0]+a[0],pc[1]+a[1]]};
    const gp=[...T.L.slice(2),...T.E,...T.R.slice(2).reverse()];
    return{S,T0,d:map(smooth(T.all,true),W),ink:map(ink,W),disc:map(map(ell(0,0,1,1.02),loc),W),pads:palm>.02?[...PADS.map(a=>map(map(ell(0,0,a[2]*palm,a[3]*palm),(x,y)=>{const q=rot(x,y,a[4]);return loc(q[0]+a[0],q[1]+a[1])}),W)),map(map(PADM,(x,y)=>loc(x*palm,.3+(y-.3)*palm)),W)]:[],
      gap:map(ribbon(gp,t=>{const e=Math.min(t,1-t);return e<.03?0:30*Math.pow(clamp((e-.03)/.2),.8)}),W),palm,front:L?p.aLf:p.aRf}};
  const AL=arm(-1),AR=arm(1);
  // --- kulaklar ve tutamlar
  const ear=(s)=>{const cx=s<0?270:1032,cy=375,pv=s<0?[330,440]:[974,440],a=(s<0?p.eL:p.eR);const f=(x,y)=>{const q=rot(x,y,a,pv[0],pv[1]);return Hd(q[0]-p.tx*26,q[1]-p.ty*14)};return{o:map(ell(cx,cy,176,176),f),i:map(ell(cx+(s<0?2:2),cy+10,89,89),f)}};
  const EL=ear(-1),ER=ear(1);
  const tuft=(d,pv,a)=>map(d,(x,y)=>{const k=clamp((300-y)/220,0,1.2);const q=rot(x,y,a*k,pv[0],pv[1]);return Hd(q[0]+p.tx*12,q[1]+p.ty*6)});
  const TL=tuft(TUFT_L,[572,300],p.tu),TR=tuft(TUFT_R,[735,300],p.tu*1.15);
  const head=map(HEAD,Hd), torso=map(TORSO,(x,y)=>{const k=clamp((1800-y)/700);const q=seat(CX+(x-CX)*(1+br*.012*k),y-bodyUp*k);return W(q[0],q[1])});
  const sole=(s)=>{const a=(s<0?-.2+p.sL:.2+p.sR),c=[s<0?352:952,1860],f=(R)=>(x,y)=>{const q=rot(x*R,y*R,a);return W(c[0]+q[0],c[1]+q[1])};return{o:map(ell(0,0,158,180),f(1)),i:map(ell(0,4,130,152),f(1)),pads:[...PADS.map(u=>map(ell(0,0,u[2],u[3]),(x,y)=>{const q=rot(x,y,u[4]);return f(132)(q[0]+u[0],q[1]+u[1]-.02)})),map(PADM,f(132))]}};
  const SL=p.sit>.5?sole(-1):null,SR=p.sit>.5?sole(1):null, legs=p.sit>.5?[SL.o,SR.o]:[LG.tube,LG.foot,RG.tube,RG.foot];
  // --- dış kâğıt payı
  S_('sinir');for(const d of [EL.o,ER.o,TL,TR,head,torso,...legs,AL.d,AR.d,AL.disc,AR.disc]) st(d,B,C.krem,{border:1});
  S_('kulak');push(EL.o,C.kahve);push(EL.i,C.koyu);push(ER.o,C.kahve);push(ER.i,C.koyu);
  S_('govde');if(!SL){push(LG.tube,C.kahve);push(RG.tube,C.kahve)}push(torso,C.kahve);
  if(!SL)for(const g of[LG,RG]){push(g.gap,C.krem);push(g.foot,C.kahve)}
  if(!SL)push(map(ribbon([[600,1772],[626,1780],[652,1783],[678,1780],[704,1772]],t=>16*Math.sin(Math.PI*clamp(t,.02,.98))),W),C.krem);
  push(map(BELLY,(x,y)=>{const k=clamp((1800-y)/700);const q=seat(CX+(x-CX)*(1+br*.018),y-bodyUp*k);return W(q[0],q[1])}),C.krem);
  if(SL)for(const q of[SL,SR]){st(q.o,30);push(q.o,C.kahve);push(q.i,C.koyu);q.pads.forEach(d=>push(d,C.krem))}
  const drawArm=(A)=>{S_(A===AL?'kolL':'kolR');push(A.gap,C.krem);push(A.d,C.kahve);if(!(A.palm>.5&&!opt.noInk)||true)push(A.ink,C.koyu)};
  const drawPalm=(A)=>{if(A.palm>.02){S_(A===AL?'patiL':'patiR');st(A.disc,lerp(0,52,clamp(A.palm*2)));push(A.disc,C.koyu);A.pads.forEach(d=>push(d,C.krem))}};
  for(const A of[AL,AR]) if(A.front<2) drawArm(A);
  // baş boşluğu: çenede incelen şerit
  const hp=samplePath(HEAD,4), n=hp.length; const hw=hp.map(q=>{const y=q[1];if(y<1000)return G;const a=Math.abs(q[0]-CX);return G*clamp((a-118)/170)});
  const seq=[...hp.slice(0,-1)];const Lr=[],Rr=[];for(let i=0;i<seq.length;i++){const a=seq[(i-1+seq.length)%seq.length],b=seq[(i+1)%seq.length];let dx=b[0]-a[0],dy=b[1]-a[1];const m=Math.hypot(dx,dy)||1;const h=hw[i]/2;Lr.push([seq[i][0]-dy/m*h,seq[i][1]+dx/m*h]);Rr.push([seq[i][0]+dy/m*h,seq[i][1]-dx/m*h])}
  // dış kenar = baştan büyük olan
  const area=P=>{let s=0;for(let i=0;i<P.length;i++){const q=P[(i+1)%P.length];s+=P[i][0]*q[1]-q[0]*P[i][1]}return Math.abs(s)};
  S_('bas');push(map(smooth(area(Lr)>area(Rr)?Lr:Rr,true),Hd),C.krem);
  push(TL,C.kahve);st(TR,14,C.krem);push(TR,C.kahve);push(head,C.kahve);
  // --- yüz
  const E=[[465,637,97,103,490,650,68,74,512,616,22,p.lidL],[875,636,95,104,853,648,66,74,866,612,21,p.lidR]];
  const cheek=face(.62);for(const[cx,cy,rx,ry]of[[310,779,86,62],[1012,777,82,61]])push(map(ell(cx,cy-(1-Math.min(p.lidL,p.lidR))*6*(1-p.calm),rx*p.ck,ry*p.ck),cheek),C.mercan);
  const eye=face(.72);
  E.forEach((e,i)=>{const o=e[11];const cy=e[1]+(1-o)*20;
    if(o>.16){S_('gozA'+i);push(map(ell(e[0],cy,e[2]*(1+(1-o)*.04),e[3]*o),eye),C.krem,{});const id=out.length-1;
      const px=p.px*17,py=p.py*15,ps=p.ps;push(map(ell(e[4]+px,e[1]+(e[5]-e[1]+py)*o+(1-o)*20,e[6]*ps,e[7]*ps*Math.min(1,o*1.02)),eye),C.koyu,{clip:id});
      if(o>.45)push(map(ell(e[8]+px*.9,e[1]+(e[9]-e[1]+py*.9)*o+(1-o)*20,e[10],e[10]*o),eye),C.krem,{clip:id})}
    else{S_('gozK'+i);const y=e[1]+ (p.calm>.5?22:18), w=78, k=(p.calm>.5?1:-1)*lerp(58,20,clamp(o/.16));st(map([e[0]-w,y-k*.45,e[0]-w*.62,y+k*.75,e[0]+w*.62,y+k*.75,e[0]+w,y-k*.45],eye),30,C.koyu,{open:1})}
  });
  S_('kas');const brow=face(.66);
  const bw=(s)=>{const m=x=>s<0?x:1322-x, up=(s<0?p.bL:p.bR)*26,a=p.ba*14;return map([m(400),484-up+a,m(418),452-up+a*.6,m(454),442-up-a*.4,m(492),444-up-a],brow)};
  st(bw(-1),32,C.koyu,{open:1});st(bw(1),32,C.koyu,{open:1});
  const mz=face(.95), jaw=p.mo*34; push(map(MUZZLE,(x,y)=>mz(x,y>838?y+jaw*((y-838)/154):y)),C.krem);
  push(map(NOSE,face(1.18)),C.koyu);
  // --- ağız: tek parametrik biçim
  const mf=face(1.05), mc=668+p.mx*20, o=p.oo, w=lerp(100,50,o)*p.mw, yb=lerp(810,866,o);
  if(p.mo<.04){S_('agizK');const u=p.ms*56*(1-o);st(map([mc-w,yb,mc-w*.58,yb+u*1.33,mc+w*.58,yb+u*1.33,mc+w,yb],mf),30,C.koyu,{open:1})}
  else{S_('agizA');const wt=w*(1+p.mo*.26*(1-o)), dn=lerp(56*p.ms+p.mo*150,p.mo*66,o), tp=lerp(p.ms*44,-p.mo*66,o), cx=lerp(.5,.98,o);
    const M=[mc-wt,yb, mc-wt*cx,yb+tp,mc+wt*cx,yb+tp,mc+wt,yb, mc+wt*lerp(.86,1,o),yb+dn*lerp(.78,1.02,o),mc+wt*lerp(.6,.72,o),yb+dn*lerp(1,1.3,o),mc,yb+dn*lerp(1,1.3,o), mc-wt*lerp(.6,.72,o),yb+dn*lerp(1,1.3,o),mc-wt*lerp(.86,1,o),yb+dn*lerp(.78,1.02,o),mc-wt,yb];
    const dm=map(M,mf);st(dm,16,C.koyu);push(dm,C.koyu);const id=out.length-1,bt=yb+dn*lerp(1,1.3,o),ry=Math.max(6,dn*lerp(.4,.72,o));push(map(ell(mc,bt-ry+8,wt*lerp(.6,.62,o),ry),mf),C.mercan,{clip:id})}
  for(const A of[AL,AR]) if(A.front>=2) drawArm(A);
  for(const A of[AL,AR]) drawPalm(A);
  out.world=W; out.head=Hd; return out;
}
export function path(ctx,d){ctx.beginPath();ctx.moveTo(d[0],d[1]);for(let i=2;i<d.length;i+=6)ctx.bezierCurveTo(d[i],d[i+1],d[i+2],d[i+3],d[i+4],d[i+5])}
export function draw(ctx,list){ctx.lineJoin='round';ctx.lineCap='round';for(let i=0;i<list.length;i++){const e=list[i];if(e.clip!=null){ctx.save();path(ctx,list[e.clip].d);ctx.closePath();ctx.clip()}path(ctx,e.d);if(e.fill){ctx.closePath();ctx.fillStyle=e.fill;ctx.fill()}else{if(!e.open)ctx.closePath();ctx.strokeStyle=e.stroke;ctx.lineWidth=e.w*(e.s||1);if(e.w>0)ctx.stroke()}if(e.clip!=null)ctx.restore()}}

// ---------------- yan görünüş (yürüyüş) ----------------
const SX=500;
const S_HEAD=[600,1050, 440,1056,320,1042,250,1010, 140,960,82,860,82,745, 82,600,140,480,232,408, 300,330,400,260,495,212, 560,196,640,226,706,292, 830,335,925,470,928,656, 990,640,1034,680,1030,735, 1022,830,950,920,850,975, 780,1010,690,1048,600,1050];
const S_FACE=[590,308, 520,410,450,520,375,628, 320,650,285,690,298,722, 305,740,330,738,345,732, 315,760,300,800,312,830, 325,852,360,845,378,828, 395,890,440,940,520,968, 600,1000,760,980,820,880, 900,700,880,520,700,330, 660,300,620,300,590,308];
const S_LINE=[590,308, 520,410,450,520,375,628, 320,650,285,690,298,722, 305,740,330,738,345,732, 315,760,300,800,312,830, 325,852,360,845,378,828, 395,890,440,940,520,968];
const S_TB=[500,330, 470,230,520,64,602,64, 652,64,662,130,636,208, 620,300,600,360,560,360, 530,360,510,350,500,330];
const S_TF=[636,208, 660,150,690,122,722,122, 764,122,770,215,712,298, 700,340,660,360,640,350, 610,330,620,260,636,208];
const S_MUZ=[930,651, 992,632,1042,676,1038,735, 1030,836,956,928,852,983, 800,960,782,905,782,860, 782,780,850,680,930,651];
const S_NOSE=[950,692, 952,668,980,660,1000,664, 1026,672,1034,700,1028,770, 1000,756,955,735,950,692];
const S_TORSO=[335,1040, 225,1190,180,1350,180,1480, 180,1620,235,1760,340,1800, 440,1840,600,1840,680,1760, 770,1660,803,1560,803,1430, 803,1330,780,1210,712,1122, 690,1080,660,1040,640,1010, 540,960,420,970,335,1040];
const S_BELLY=[712,1116, 680,1160,660,1330,660,1440, 660,1570,690,1670,728,1712, 780,1666,813,1560,813,1430, 813,1330,790,1206,712,1116];
const S_FOOT=[-140,-10, -150,40,-130,74,-60,75, 10,76,90,76,160,74, 220,72,252,44,252,0, 252,-46,214,-76,150,-76, 90,-76,60,-60,30,-50, -20,-60,-120,-80,-140,-10];
export const SDEF={x:0,y:0,sq:1,lean:0,hx:0,hy:0,hr:0,ear:0,tu:0,tail:0,lid:1,mo:0,ms:1,br:0, aN:[0,0,0],aF:[0,0,0], fN:[0,0,0],fF:[0,0,0], hipN:[0,0],hipF:[0,0]};
export function buildSide(p0){const p={...SDEF,...p0},out=[];let sec='',nn=0;const S_=(q)=>{sec=q;nn=0};const push=(d,fill,o={})=>out.push({d,fill,...o,key:sec+nn++}),st=(d,w,col=C.krem,o={})=>out.push({d,stroke:col,w,...o,key:sec+nn++});
  const sx=1/Math.sqrt(p.sq);const map=(d,f)=>{const o=new Array(d.length);for(let i=0;i<d.length;i+=2){const q=f(d[i],d[i+1]);o[i]=q[0];o[i+1]=q[1]}return o};
  const W=(x,y)=>{const h=GROUND-y,k=h/1965;return[SX+(x-SX)*sx+p.lean*k*k+p.x,GROUND-h*p.sq-p.y]}; const G=(x,y)=>[x+p.x,y]; // ayaklar yerde
  const Hd=(x,y)=>{const q=rot(x,y,p.hr,520,1010);return W(q[0]+p.hx,q[1]+p.hy)};
  const leg=(hx,f)=>{const S=W(hx,1680),fc=[448+f[0]+p.x,1968-f[1]],pv=f[2]>0?[170,74]:[-115,74],loc=(x,y)=>{const q=rot(x,y,f[2],pv[0],pv[1]);return[fc[0]+q[0],fc[1]+q[1]]},H=loc(-8,-54);const comp=Math.max(0,250-Math.hypot(H[0]-S[0],H[1]-S[1]));const c1=[lerp(S[0],H[0],.3)+comp*.6,lerp(S[1],H[1],.35)],c2=[lerp(S[0],H[0],.72)+comp*.45-Math.sin(f[2])*60,lerp(S[1],H[1],.68)];const T=tube(S,H,[c1,c2],t=>lerp(158,118,Math.pow(t,1.3)));
    const g=[];for(let i=0;i<=8;i++){const t=i/8;g.push(loc(lerp(178,42,t),-86+Math.pow(t,2)*34))}
    return{tube:smooth(T.all,true),foot:map(S_FOOT,loc),gap:ribbon(g,t=>t<.3?18:18*Math.pow(Math.max(0,1-(t-.3)/.7),.8))}};
  const N=leg(430+p.hipN[0],p.fN),F=leg(500+p.hipF[0],p.fF);
  const arm=(sx0,sy0,a)=>{const S=W(sx0,sy0),L=330,an=a[0],b=a[1];const H0=[S[0]+Math.sin(an)*L*(1-Math.abs(b)*.12),S[1]+Math.cos(an)*L*(1-Math.abs(b)*.12)];const nx=Math.cos(an),ny=-Math.sin(an);const c1=[lerp(S[0],H0[0],.35)-nx*b*90,lerp(S[1],H0[1],.35)-ny*b*90],c2=[lerp(S[0],H0[0],.75)-nx*b*110,lerp(S[1],H0[1],.75)-ny*b*110];
    const T=tube(S,H0,[c1,c2],t=>lerp(78,108,Math.sin(Math.min(1,t)*Math.PI/2)));const n=T.L.length,ci=n-3,A=T.L[ci],Bp=T.R[ci],cc=[(A[0]+Bp[0])/2+T.end[0]*58,(A[1]+Bp[1])/2+T.end[1]*58],cu=[Bp];for(let k=1;k<6;k++){const t=k/6,u=1-t;cu.push([u*u*Bp[0]+2*u*t*cc[0]+t*t*A[0],u*u*Bp[1]+2*u*t*cc[1]+t*t*A[1]])}cu.push(A);
    const gp=[...T.L.slice(2),...T.E,...T.R.slice(2).reverse()];return{d:smooth(T.all,true),ink:join([...T.L.slice(ci),...T.E,...T.R.slice(ci).reverse()],cu),gap:ribbon(gp,t=>{const e=Math.min(t,1-t);return e<.03?0:30*Math.pow(clamp((e-.03)/.2),.8)})}};
  const AN=arm(480,1150,p.aN),AF=arm(560,1150,p.aF);
  const torso=map(S_TORSO,W),head=map(S_HEAD,Hd),tail=map(ell(165,1645,103,103),(x,y)=>{const q=rot(x,y,p.tail,260,1640);return W(q[0],q[1])});
  const ear=(x,y)=>{const q=rot(x,y,p.ear,480,500);return Hd(q[0],q[1])},EO=map(ell(425,368,172,172),ear),EI=map(ell(455,385,88,96),ear);
  const tf=(d,px)=>map(d,(x,y)=>{const k=clamp((330-y)/240,0,1.2);const q=rot(x,y,p.tu*k,px,330);return Hd(q[0],q[1])}),TB=tf(S_TB,555),TF=tf(S_TF,680);
  for(const d of[EO,TB,TF,head,torso,tail,N.tube,N.foot,F.tube,F.foot,AN.d,AF.d])st(d,84,C.krem,{border:1});
  push(AF.d,C.kahve);push(AF.ink,C.koyu); push(F.tube,C.kahve);push(F.gap,C.krem);push(F.foot,C.kahve);
  st(N.tube,30);st(N.foot,30);push(tail,C.kahve);st(torso,30);
  push(torso,C.kahve);push(N.tube,C.kahve);push(N.gap,C.krem);push(N.foot,C.kahve);push(map(S_BELLY,W),C.krem);
  push(AN.gap,C.krem);push(AN.d,C.kahve);push(AN.ink,C.koyu);
  // baş
  const hp=samplePath(S_HEAD,4).slice(0,-1),n=hp.length,Lr=[],Rr=[];for(let i=0;i<n;i++){const a=hp[(i-1+n)%n],b=hp[(i+1)%n];let dx=b[0]-a[0],dy=b[1]-a[1];const m=Math.hypot(dx,dy)||1,q=hp[i];const w=q[1]<990?28:28*clamp((Math.abs(q[0]-600)-45)/130);Lr.push([q[0]-dy/m*w/2,q[1]+dx/m*w/2]);Rr.push([q[0]+dy/m*w/2,q[1]-dx/m*w/2])}
  const ar=P=>{let s=0;for(let i=0;i<P.length;i++){const q=P[(i+1)%P.length];s+=P[i][0]*q[1]-q[0]*P[i][1]}return Math.abs(s)};push(map(smooth(ar(Lr)>ar(Rr)?Lr:Rr,true),Hd),C.krem);
  push(TB,C.kahve);st(TF,14);push(TF,C.kahve);push(head,C.kahve);
  st(EO,28);push(EO,C.kahve);push(EI,C.koyu);
  push(map(ribbon(samplePath(S_LINE,5),t=>t<.7?34:34*Math.pow(Math.max(0,1-(t-.7)/.3),.8)),Hd),C.krem);push(map(S_FACE,Hd),C.kahve);
  push(map(ell(671,758,83,64),Hd),C.mercan);
  const o=p.lid,cy=616+(1-o)*20;if(o>.16){S_('gozA');push(map(ell(814,cy,82,103*o),Hd),C.krem);const id=out.length-1;push(map(ell(843,616+16*o+(1-o)*20,52,74*o),Hd),C.koyu,{clip:id});if(o>.45)push(map(ell(860,616-18*o+(1-o)*20,19,19*o),Hd),C.krem,{clip:id})}
  else{S_('gozK');st(map([750,644,770,596,858,596,880,640],Hd),30,C.koyu,{open:1})}
  S_('yuz');st(map([750,475,766,445,794,434,822,440],Hd),32,C.koyu,{open:1});
  push(map(S_MUZ,Hd),C.krem);push(map(S_NOSE,Hd),C.koyu);
  if(p.mo<.04){S_('agizK');st(map([878,798,892,842,936,860,984,846],Hd),30,C.koyu,{open:1})}
  else{S_('agizA');const m=p.mo,M=map([872,792, 900,820,950,826,1000,806, 1000,850,975,870+m*40,930,872+m*60, 895,870+m*40,872,830,872,792],Hd);st(M,16,C.koyu);push(M,C.koyu);const id=out.length-1;push(map(ell(930,872+m*36,46,30+m*8),Hd),C.mercan,{clip:id})}
  out.world=W;return out}
