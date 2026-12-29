// "30 dakikada soru ekranı" sayfasında koşan küçük betik: okunan adımı bulur, yandaki telefona söyler.
import { stops } from './adimlar.ts';

const phone = document.querySelector<HTMLElement>('.telefon')!;
const box = phone.querySelector<HTMLElement>('.telefon__kutu')!;
const frame = box.querySelector('iframe')!;
const words = JSON.parse(phone.dataset.sozler!) as string[];
const bar = document.querySelector('.ust')!;
const promise = document.querySelector('.govde > .gorsel')!.previousElementSibling!;
const heads = stops.slice(1).map(({ heading }) => document.getElementById(heading!)!);

/** Başlığı pencerenin üst yarısına giren son adım okunuyordur. */
function look() {
  const passed = heads.map((head) => head.getBoundingClientRect().top <= innerHeight / 2);
  // "Sonunda bu ekran olacak" sözü okunurken telefonda bitmiş ekran durur; ilk adım onu ancak söz çubuğun altına girince boşaltır.
  passed[0] &&= promise.getBoundingClientRect().bottom <= bar.getBoundingClientRect().bottom;
  const at = String(passed.lastIndexOf(true) + 1);
  if (box.dataset.durak === at) return;
  box.dataset.durak = at;
  phone.querySelector('p')!.textContent = words[Number(at)]!;
}
look();
addEventListener('scroll', look, { passive: true });
addEventListener('resize', look);

// Ekran yalnızca sağ sütun açıkken iner: telefonda ve tablette bu kutu yoktur.
new ResizeObserver((_, eye) => {
  if (phone.offsetWidth === 0) return;
  eye.disconnect();
  frame.src = frame.dataset.adres!;
}).observe(phone);
