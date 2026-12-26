// Hazır metinleri bileşen başına böler ve bileşenleri `useMessages(XTexts)` biçimine çevirir. Bir kez koşulur.
import { createRequire } from 'node:module'; import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs'; import path from 'node:path';
const R='/home/user/tofygo-design-system/'; const ts=createRequire(R+'packages/core/package.json')('typescript');
const M=R+'packages/core/src/messages/'; const groups=[];
for (const lang of ['en','tr']) {
  const file=M+lang+'.ts'; const text=readFileSync(file,'utf8'); const sf=ts.createSourceFile(file,text,99,true,1);
  const st=sf.statements.find(s=>ts.isVariableStatement(s)&&s.declarationList.declarations[0].name.text===lang+'Messages'); const decl=st.declarationList.declarations[0]; const obj=decl.initializer;
  const parts=[]; const names=[];
  for (const p of obj.properties) {
    const name=p.name.text; names.push(name); if(lang==='en') groups.push(name);
    const lead=text.slice(p.getFullStart(),p.getStart(sf)).split('\n').map(l=>l.replace(/^  /,'')).join('\n').replace(/^,/,'').trim();
    const init=text.slice(p.initializer.getStart(sf),p.initializer.end).split('\n').map((l,i)=>i?l.replace(/^  /,''):l).join('\n');
    parts.push((lead?lead+'\n':'')+`export const ${name}${lang==='tr'?`: Messages['${name}']`:''} = ${init};`);
  }
  const doc=text.slice(st.getFullStart(),st.getStart(sf)).trim(); const before=text.slice(0,st.getFullStart()).trimEnd(); const after=text.slice(st.end).trim();
  const all=`${doc}\nexport const ${lang}Messages${lang==='tr'?': Messages':''} = {\n  ${names.join(', ').replace(/(.{1,140})(, |$)/g,'$1,\n  ').trim()}\n};`;
  writeFileSync(file,`${before}\n\n${parts.join('\n\n')}\n\n${all}\n${after?'\n'+after+'\n':''}`);
}
writeFileSync(M+'texts.ts',`import * as en from './en.ts';
import type { Messages } from './en.ts';
import * as tr from './tr.ts';
import type { Locale } from '../logic/locale.ts';

/** Bir bileşenin bütün dillerdeki hazır metinleri. */
export type Texts<Group extends keyof Messages = keyof Messages> = { readonly group: Group } & Readonly<Record<Locale, Messages[Group]>>;

// Her bileşen yalnızca kendi satırını alır: \`useMessages(ButtonTexts)\`. Öbürlerinin metni uygulamaya girmez.
${groups.map(g=>`export const ${g}Texts: Texts<'${g}'> = { group: '${g}', en: en.${g}, tr: tr.${g} };`).join('\n')}
`);
writeFileSync(M+'index.ts',`export { enMessages, type Messages } from './en.ts';
export * from './provider.tsx';
export * from './texts.ts';
export { trMessages } from './tr.ts';
`);
let p=readFileSync(M+'provider.tsx','utf8'); const from=p.indexOf('/** Sağlayıcının taşıdığı değer. */'), to=p.indexOf('const LocaleContext'); 
p=p.slice(0,from)+`/** Sağlayıcının taşıdığı değer. Hazır metinler burada durmaz, her bileşen kendi metnini getirir. */
export interface LocaleValue extends LocaleInfo {
  overrides?: MessageOverrides | undefined;
}

const given = (values: object) => Object.fromEntries(Object.entries(values).filter(([, text]) => text !== undefined));

/** İki değişikliği birleştirir. İçteki kazanır; verilmeyen ve boş bırakılan anahtar olduğu gibi kalır. */
export function mergeOverrides(outer: MessageOverrides | undefined, inner: MessageOverrides | undefined): MessageOverrides | undefined {
  if (!outer || !inner) return outer ?? inner;
  const merged: Record<string, object> = { ...outer };
  for (const [group, values] of Object.entries(inner)) if (values) merged[group] = { ...merged[group], ...given(values) };
  return merged;
}

/** Aynı değişiklik için hep aynı nesne döner, yoksa her çizim yeni metin sayılır. */
const written = new WeakMap<object, WeakMap<object, object>>();

/** Bileşenin geçerli dildeki metni, uygulamanın değişiklikleriyle. */
export function textsFor<Group extends keyof Messages>(texts: Texts<Group>, { locale, overrides }: LocaleValue): Messages[Group] {
  const base = texts[locale];
  const changes = overrides?.[texts.group];
  if (!changes) return base;
  const known = written.get(changes) ?? new WeakMap<object, object>();
  written.set(changes, known);
  const merged = known.get(base) ?? { ...base, ...given(changes) };
  known.set(base, merged);
  return merged as Messages[Group];
}

/** Sağlayıcı yokken dil İngilizcedir. */
export const defaultLocale: LocaleValue = { locale: 'en', tag: localeTag.en };

/**
 * İçteki sağlayıcının değeri. En yakın olan kazanır.
 * Dil aynıysa dıştaki değişiklikler sürer. Dil değişirse yeni dilin hazır metninden başlanır:
 * Türkçe ekranın içindeki İngilizce çocuk bölümüne Türkçe söz karışmaz.
 */
export function nestLocale(outer: LocaleValue, locale: Locale = outer.locale, overrides?: MessageOverrides): LocaleValue {
  if (locale !== outer.locale) return { locale, tag: localeTag[locale], overrides };
  return overrides === undefined ? outer : { ...outer, overrides: mergeOverrides(outer.overrides, overrides) };
}

`+p.slice(to);
p=p.replace("import { enMessages, type Messages } from './en.ts';\nimport { trMessages } from './tr.ts';","import type { Messages } from './en.ts';\nimport type { Texts } from './texts.ts';")
 .replace(/\/\*\* Bileşenin göstereceği hazır metinler[\s\S]*?\n}\n/,`/** Bileşenin göstereceği hazır metinler: \`useMessages(TooltipTexts).label\`. */
export function useMessages<Group extends keyof Messages>(texts: Texts<Group>): Messages[Group] {
  return textsFor(texts, useContext(LocaleContext));
}
`);
writeFileSync(M+'provider.tsx',p);
// Bileşenler
const walk=d=>readdirSync(d).flatMap(f=>{const q=path.join(d,f);return statSync(q).isDirectory()?walk(q):/\.tsx?$/.test(q)&&!/\.d\.ts$/.test(q)?[q]:[]});
const files=['packages/react/src','packages/react-native/src','apps/docs/src','apps/docs-native'].flatMap(d=>walk(R+d).filter(f=>!f.includes('node_modules')));
const low=s=>s[0].toLowerCase()+s.slice(1); let n=0; const left=[];
for (const f of files) {
  let s=readFileSync(f,'utf8'); if(!/useMessages\(\)/.test(s)) continue; const used=new Set(); const own=path.basename(f).replace(/\.tsx?$/,'');
  s=s.replace(/^( *)const \{ (\w+): (\w+), (\w+): (\w+) \} = useMessages\(\);/gm,(_,i,a,b,c,d)=>{used.add(a);used.add(c);return `${i}const ${b} = useMessages(${a}Texts);\n${i}const ${d} = useMessages(${c}Texts);`});
  s=s.replace(/useMessages\(\)\.(\w+)/g,(_,g)=>{used.add(g);return `useMessages(${g}Texts)`});
  const lines=s.split('\n'); const out=[];
  for (let i=0;i<lines.length;i++) {
    const m=lines[i].match(/^( *)const (\w+) = useMessages\(\);$/); if(!m){out.push(lines[i]);continue;}
    let e=i+1; while(e<lines.length&&lines[e]!=='}'&&lines[e]!=='};') e++;
    const region=lines.slice(i+1,e).join('\n'); const v=m[2]; const gs=[...new Set([...region.matchAll(new RegExp(`\\b${v}\\.(\\w+)`,'g'))].map(x=>x[1]).filter(g=>groups.includes(g)))];
    const main=gs.includes(own)?own:gs.find(g=>g!=='common')??gs[0]; const name=Object.fromEntries(gs.map(g=>[g,g===main?v:g==='common'?'common':low(g)+'Messages']));
    for(const g of gs){used.add(g);out.push(`${m[1]}const ${name[g]} = useMessages(${g}Texts);`);}
    for(let k=i+1;k<e;k++) lines[k]=lines[k].replace(new RegExp(`\\b${v}\\.(${gs.join('|')})\\b`,'g'),(_,g)=>'\u0001'+name[g]).replaceAll('\u0001','');
    if(new RegExp(`\\b${v}\\b(?!\\.)`).test(region)) left.push(f.replace(R,'')+' '+v);
  }
  s=out.join('\n'); const names=[...used].map(g=>g+'Texts').sort();
  const imp=s.match(/import \{([^}]*)\} from '@tofygo\/core';/); if(!imp) {left.push('import yok '+f); continue;}
  const list=imp[1].split(',').map(x=>x.trim()).filter(Boolean); const key=x=>x.replace(/^type /,'').toLowerCase(); const next=[...new Set([...list,...names])].sort((a,b)=>key(a)<key(b)?-1:1);
  s=s.replace(imp[0],`import { ${next.join(', ')} } from '@tofygo/core';`); writeFileSync(f,s); n++;
}
console.log(groups.length,'öbek',n,'dosya; elle bakılacak:',left);
