// "30 dakikada soru ekranı" sayfasının çizilmiş hâline eklenenler: yeni satırların çubuğu ve sağ sütunda duran telefon.
import { stops } from './adimlar.ts';
import { newLines, type Version } from './kod.ts';

/** Bir dosyanın sonraki hâlinde değişen satırlar. Sayfadaki kutular kaynaktakilerle aynı sıradadır. */
export function barred(html: string, versions: Version[]): string {
  const before: Partial<Record<Version['file'], string>> = {};
  let at = 0;
  const next = html.replace(/(<figure class="kod"[^>]*><figcaption><span>)(questions\.ts|QuestionScreen\.tsx)(<\/span>.*?<pre><code>)(.*?)(<\/code>)/gs, (all, open: string, title: string, middle: string, body: string, close: string) => {
    const version = versions[at++];
    if (version?.file !== title) throw new Error(`İlk ekran sayfası: ${at}. kod kutusu kaynaktakiyle eşleşmedi`);
    if (version.whole) return all;
    const old = before[version.file];
    const fresh = newLines(old ?? '', version.code);
    before[version.file] = version.code;
    let line = 0;
    const marked = body.replace(/<span class="satir"/g, (span) => (fresh.has(line++) ? `${span} data-yeni` : span));
    return `${open}${title} <span class="kod__yeni">yeni</span>${middle}${marked}${close}`;
  });
  if (at !== versions.length) throw new Error(`İlk ekran sayfası: kaynakta ${versions.length}, sayfada ${at} kod kutusu var`);
  return next;
}

/** Her durakta telefonun altında yazan söz. Adımların sözü sayfadaki "Şimdi böyle" sözüdür, ikinci kez yazılmaz. */
export function wordsOf(html: string): string[] {
  const said = [...html.matchAll(/Şimdi böyle: ([^<]+)</g)].map(([, text]) => text!);
  const words = stops.map(({ text }, at) => text ?? (at < 5 ? `${at}. adım: ${said.shift()}` : (said.shift()?.replace(/^./, (letter) => letter.toLocaleUpperCase('tr')) ?? '')));
  if (said.length || words.some((text) => text === '' || text.includes('undefined'))) throw new Error('İlk ekran sayfası: "Şimdi böyle" sözleri duraklarla eşleşmedi');
  return words;
}

/**
 * Telefon içindekilerin üstüne gelir. İçindekileri sayfanın çatısı yazar; bu yüzden telefonu, çatı o satıra gelmeden sayfanın kendi betiği koyar.
 * Betik yoksa telefon da yoktur: bitmiş ekran ve "Şimdi böyle" resimleri sayfada kalır.
 */
export function withPhone(html: string, { sheet, script, phone }: { sheet: string; script: string; phone: string }): string {
  const words = wordsOf(html);
  const box = `<template id="telefon"><div class="telefon" aria-hidden="true" data-sozler='${JSON.stringify(words)}'><div class="telefon__kutu" data-durak="0"><iframe data-adres="${phone}" title="Adımların kurduğu ekran" tabindex="-1" inert></iframe></div><p>${words[0]}</p></div></template>`;
  const place = "<script>{const t=document.getElementById('telefon');t.closest('.govde').after(t.content)}</script>";
  const at = html.indexOf('<figure class="gorsel"');
  if (at < 0) throw new Error('İlk ekran sayfası: bitmiş ekranın resmi yok');
  // Resmi olmayan adımın sözü de telefonun altındadır: resimlerle birlikte çekilir.
  const rest = html.slice(at).replace(/<p>(?=Şimdi böyle: )/g, '<p data-simdi>');
  return `${html.slice(0, at)}<link rel="stylesheet" href="${sheet}">${rest}${box}${place}<script type="module" src="${script}"></script>`;
}
