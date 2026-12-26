import {ac,sayfa,OUT} from './film.mjs';
import { readFileSync } from 'node:fs';
const b=await ac(); const S={Istanbul:'istanbul-109155',London:'london-96640','New York':'new-york-114903',Tokyo:'tokyo-113823'}; const sv=Object.fromEntries(Object.entries(S).map(([k,v])=>[k,readFileSync(`_art/${v}.svg`,'utf8')]));
const kut=[206,538,101,111];
try{
  const p=await sayfa(b,'ekranlar-karsilama--default',{wait:4300});
  await p.evaluate(({sv,kut})=>{
    const st=document.createElement('style'); st.textContent=`#o{position:fixed;inset:0;z-index:99;perspective:1500px;overflow:hidden} #o .sayfa,#o .kapak{position:absolute;left:0;top:0;width:390px;height:844px;transform-origin:0 0}
      #o .sayfa{background:#fff4e0;padding:24px;box-sizing:border-box} #o .sayfa h1{margin:0;font:700 36px/1.1 "Baloo 2";color:#3a2462} #o .kart{position:relative;height:156px;border-radius:24px;overflow:hidden;margin-top:14px} #o .kart:first-of-type{margin-top:26px} #o .kart svg{position:absolute;inset:0;width:100%;height:100%} #o .kart b{position:absolute;left:12px;bottom:12px;background:#fff;color:#3a2462;border-radius:16px;padding:6px 14px;font:700 22px/1.25 "Baloo 2"}
      #o .kapak{background:#8350da;display:grid;place-items:center} #o .kapak svg{width:150px;height:auto} #o .sirt{position:absolute;left:18px;top:0;bottom:0;width:6px;background:#fff4e0}`; document.head.appendChild(st);
    const o=document.createElement('div'); o.id='o'; o.style.display='none'; const s=document.createElement('div'); s.className='sayfa'; s.innerHTML='<h1>Where first?</h1>'+Object.entries(sv).map(([n,h])=>`<div class="kart">${h.replace('<svg','<svg preserveAspectRatio="xMidYMid slice"')}<b>${n}</b></div>`).join('');
    const k=document.createElement('div'); k.className='kapak'; k.innerHTML='<span class="sirt"></span><svg viewBox="0 0 280 224"><g fill="#fff4e0"><ellipse cx="44" cy="88" rx="26" ry="34" transform="rotate(-18 44 88)"/><ellipse cx="106" cy="45" rx="26" ry="34" transform="rotate(-4 106 45)"/><ellipse cx="174" cy="45" rx="26" ry="34" transform="rotate(4 174 45)"/><ellipse cx="236" cy="88" rx="26" ry="34" transform="rotate(18 236 88)"/><path d="M140 97c58 0 94 38 94 72 0 30-22 42-48 42-18 0-30-6-46-6s-28 6-46 6c-26 0-48-12-48-42 0-34 36-72 94-72z"/></g></svg>';
    o.append(s,k); document.body.appendChild(o); const [x,y,w,h]=kut; const bas=`translate(${x}px,${y}px) scale(${w/390},${h/844})`, son='translate(0px,0px) scale(1,1)'; const ea='cubic-bezier(.2,.8,.2,1)';
    const A=[s.animate([{transform:bas,borderRadius:'60px'},{transform:son,borderRadius:'0px'}],{duration:340,easing:ea,fill:'both'}),k.animate([{transform:bas,borderRadius:'60px'},{transform:son,borderRadius:'0px'}],{duration:340,easing:ea,fill:'both'}),k.animate([{transform:'rotateY(0deg)'},{transform:'rotateY(-92deg)'}],{duration:480,delay:340,easing:'cubic-bezier(.45,0,.25,1)',fill:'forwards'})]; A.forEach(a=>a.pause());
    window.__t=t=>{ o.style.display=t<0?'none':'block'; A.forEach(a=>a.currentTime=t); k.style.visibility=t>=820?'hidden':'visible'; }; },{sv,kut});
  let i=0; for(const t of [-1,40,110,340,520,600,680,820]){ await p.evaluate(t=>window.__t(t),t); await p.waitForTimeout(250); await p.screenshot({path:OUT+`_pf${i++}.png`}); }
} catch(e){console.log('HATA',String(e).slice(0,400));} finally { await b.close(); }
