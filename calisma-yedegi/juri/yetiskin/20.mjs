import {ac,git,sayfa,D,tik,metin} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const ids=process.argv[3].split(','); const w=+process.argv[2]; const h=w===390?844:w===820?1180:800; const g=Object.fromEntries((process.argv[4]||'theme:light').split(';').map(x=>x.split(':'))); const ek=process.argv[5]||''
try{
  const p=await sayfa(b,w,h); p.setDefaultTimeout(8000)
  for(const id of ids){
    await git(p,id,g); await p.waitForTimeout(400)
    await p.screenshot({path:`${D}/c-${id.replace('--','_')}-${w}${ek}.png`, fullPage:true})
    const m=await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.scrollHeight]); log(id,w,JSON.stringify(m))
  }
}finally{await b.close()}
