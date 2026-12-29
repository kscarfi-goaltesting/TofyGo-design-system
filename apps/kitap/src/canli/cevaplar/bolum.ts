// Açılır katman sayfasının "Hangisini seçmeli" bölümü: yedi durum butonu ve cevabın açıldığı sınıf ekranı. Tablo altta, kapanan satırdadır.
import { choices, opening } from './veri.ts';

export function answered(html: string, { sheet, script, screen }: { sheet: string; script: string; screen: string }): string {
  const { id, name, why } = choices.find((one) => one.id === opening)!;
  const live = `<link rel="stylesheet" href="${sheet}"><div class="cevaplar yalniz-js"><p>Durumu seçin, cevabı ekranda görün.</p>
<ul class="cevaplar__durumlar">${choices.map((one) => `<li><button type="button" aria-pressed="${one.id === id}" data-cevap="${one.id}">${one.when}</button></li>`).join('')}</ul>
<div class="cevaplar__sahne" data-ac="${id}:0"><div class="cevaplar__cevap"><a class="dugme" href="../${id}/" aria-label="Sayfasını aç: ${name}">Sayfasını aç</a><p aria-live="polite"><strong>${name}</strong> ${why}</p></div><iframe data-adres="${screen}" title="Sınıf listesi ekranı, ${name} açık"></iframe></div></div>`;
  // Tablo ilk karede kapanır. Betik inmezse yeniden açılır, çalışmayan butonlar kalkar.
  const close = `<script>document.currentScript.previousElementSibling.open=false</script><script type="module" src="${script}" onerror="document.querySelector('.cevaplar').remove();this.closest('.bolum').querySelector('details').open=true"></script>`;
  const next = html.replace(/(<h2 id="hangisini-secmeli">.*?<\/h2>\s*)(<details open>.*?<\/details>)/s, (_, head: string, table: string) => `${head}${live}${table}${close}`);
  if (next === html) throw new Error('grup-acilir-katman.md: "Hangisini seçmeli" bölümünde açık duran tablo yok');
  return next;
}
