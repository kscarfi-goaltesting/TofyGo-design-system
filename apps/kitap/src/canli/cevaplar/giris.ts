// Açılır katman sayfasında koşan küçük betik: basılan durumun cevabını yazar, sınıf ekranına söyler.
import { choices } from './veri.ts';

const box = document.querySelector<HTMLElement>('.cevaplar')!;
const stage = box.querySelector<HTMLElement>('.cevaplar__sahne')!;
const frame = box.querySelector('iframe')!;
const link = box.querySelector('a')!;
const answer = box.querySelector('[aria-live]')!;
const buttons = [...box.querySelectorAll<HTMLElement>('[data-cevap]')];
let turn = 0;

box.addEventListener('click', ({ target }) => {
  const button = (target as Element).closest<HTMLElement>('[data-cevap]');
  if (!button) return;
  const { id, name, why } = choices.find((one) => one.id === button.dataset.cevap)!;
  for (const one of buttons) one.setAttribute('aria-pressed', String(one === button));
  answer.replaceChildren(Object.assign(document.createElement('strong'), { textContent: name }), ` ${why}`);
  link.href = `../${id}/`;
  link.setAttribute('aria-label', `Sayfasını aç: ${name}`);
  frame.title = `Sınıf listesi ekranı, ${name} açık`;
  // Sayı, aynı duruma ikinci basışı da yeni istek yapar.
  stage.dataset.ac = `${id}:${++turn}`;
});

const near = new IntersectionObserver(
  ([seen]) => {
    if (!seen?.isIntersecting) return;
    near.disconnect();
    frame.src = frame.dataset.adres!;
  },
  { rootMargin: '50% 0px' }, // token-dışı: yarım ekran önce
);
near.observe(stage);
