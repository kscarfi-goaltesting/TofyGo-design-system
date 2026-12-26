import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
  for(const [w,h,g] of [[1280,800,{theme:'light'}],[1280,800,{theme:'dark'}],[820,1180,{theme:'light'}],[390,844,{theme:'light'}]]){
    const p=await sayfa(b,w,h,{deviceScaleFactor:2}); p.setDefaultTimeout(5000)
    await git(p,'ekranlar-ogretmen-paneli--default',g)
    const c=p.getByRole('checkbox',{name:'Select Bora'}); const l=await c.evaluate(e=>{const r=e.closest('label').getBoundingClientRect(); return [r.x,r.y,r.width,r.height]})
    await p.mouse.move(l[0]+l[2]/2,l[1]+l[3]/2); await p.waitForTimeout(400)
    const n=await p.evaluate(()=>{const e=[...document.querySelectorAll('#storybook-root th[scope=row], #storybook-root .ds-table__name')].find(x=>x.textContent.trim()==='Bora'); const r=document.createRange(); r.selectNodeContents(e); const q=r.getBoundingClientRect(); return [q.x,q.width]})
    log(w,g.theme,'etiket',JSON.stringify(l.map(Math.round)),'ad metni x',JSON.stringify(n.map(Math.round)),'ortusme',Math.round(l[0]+l[2]-n[0]))
    await p.screenshot({path:`${D}/h-${w}-${g.theme}.png`,clip:{x:l[0]-16,y:l[1]-70,width:330,height:190}})
    await p.context().close()
  }
}finally{await b.close()}
