import {CLIPS} from '/home/user/tofygo-design-system/packages/motion/rig/clips.mjs';
import {frame} from '/home/user/tofygo-design-system/packages/motion/rig/anim.mjs';
import {tam} from '/home/user/tofygo-design-system/packages/motion/rig/ekler.mjs';
for(const c of CLIPS){const L=tam(c,c.dur*.4,frame(c,c.dur*.4));console.log(c.id,c.dur,L.length,'öğe',L.reduce((s,e)=>s+e.d.length,0),'sayı')}
const c=CLIPS.find(c=>c.id=='merhaba');for(const e of tam(c,500,frame(c,500)))console.log(e.key,e.d.length,(e.d.length-2)/6,e.fill||'stroke '+e.stroke+' '+e.w.toFixed(0),e.clip??'',e.open||'');
