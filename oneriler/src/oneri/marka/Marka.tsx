import { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useOyna } from '../../ortak/oyna.ts';

const markalar = [
  { id: 'tofygo', ad: 'TofyGo', klasor: '', karakter: 'Tofy' },
  { id: 'kerte', ad: 'Kerte', klasor: 'marka/kerte/', karakter: 'Kerte' },
  { id: 'pirpir', ad: 'Pırpır', klasor: 'marka/pirpir/', karakter: 'Fırıl' },
] as const;
type Id = (typeof markalar)[number]['id'];
const bul = (id: Id) => markalar.find((one) => one.id === id)!;

/** "Önce ürüne bakın" bölümündeki üç ekran. Kitabın kendi kutuları durur: üstlerine seçilen markanın aynı boydaki kapağı gelir. */
function ekranlar(sayfa: Document) {
  return [...sayfa.getElementById('once-urune-bakin')!.parentElement!.querySelectorAll<HTMLElement>('.canli')].map((kutu) => {
    const adres = (kutu.dataset.adres ?? '').replace(/^marka\/\w+\//, '');
    const dar = kutu.querySelector<HTMLElement>('.dar')!;
    return { kutu, dar, adres, ekran: /ekranlar-(\w+)--/.exec(adres)![1]!, bugun: [...dar.querySelectorAll<HTMLImageElement>(':scope > img')].map(({ src }) => src) };
  });
}

export function Marka({ sayfa }: { sayfa: Document }) {
  const [secili, setSecili] = useState<Id>('tofygo');
  const [ekran] = useState(() => ekranlar(sayfa));
  const [yer] = useState(() => ({ secim: Object.assign(sayfa.createElement('div'), { className: 'on-marka__secim' }), soz: Object.assign(sayfa.createElement('div'), { className: 'on-marka__soz' }) }));
  const [soz] = useState(() => [...sayfa.getElementById('once-urune-bakin')!.parentElement!.querySelectorAll('p')].find((one) => one.textContent!.startsWith('Tofy ')));
  const istek = useRef(0);
  const saatler = useRef<number[]>([]);

  const kapak = (id: Id, sira: number) => (id === 'tofygo' ? ekran[sira]!.bugun : ['', '-koyu'].map((tema) => new URL(`goruntu/marka-${id}-${ekran[sira]!.ekran}${tema}.webp`, document.baseURI).href));
  const koyu = () => sayfa.defaultView!.getComputedStyle(ekran[0]!.dar.querySelector('.koyu')!).display !== 'none';
  /** Görsel istenince iner. Üçü birden hazır olmadan hiçbiri değişmez. */
  const indir = (id: Id) =>
    Promise.all(
      ekran.map((_, sira) => {
        const resim = new Image();
        resim.src = kapak(id, sira)[koyu() ? 1 : 0]!;
        return resim.decode().catch(() => undefined);
      }),
    );

  const sec = async (id: Id) => {
    const bu = ++istek.current;
    setSecili(id);
    await indir(id);
    if (bu !== istek.current) return;
    // "Tofy pasaportu verir" sözü de ekrandaki karakteri söyler.
    if (soz) soz.textContent = soz.textContent!.replace(/^\S+/, bul(id).karakter);
    ekran.forEach(({ kutu, dar, adres }, sira) => {
      // Açık duran canlı ekran da yeni markaya geçer: kutu kapağına döner, basınca o markanın önizlemesi açılır.
      kutu.querySelector('iframe')?.remove();
      delete kutu.dataset.hal;
      kutu.dataset.adres = bul(id).klasor + adres;
      kutu.dataset.ad = bul(id).ad;
      kutu.querySelector('a')!.href = new URL(bul(id).klasor + adres, sayfa.baseURI).href;
      const kat = Object.assign(sayfa.createElement('span'), { className: 'on-marka__kat' });
      kat.style.setProperty('--sira', String(sira));
      kat.append(...kapak(id, sira).map((src, tema) => Object.assign(sayfa.createElement('img'), { src, alt: '', width: 357, height: 759, className: tema ? 'koyu' : 'acik' })));
      kat.addEventListener('animationend', () => {
        while (kat.previousElementSibling?.classList.contains('on-marka__kat')) kat.previousElementSibling.remove();
      });
      dar.append(kat);
    });
  };

  useLayoutEffect(() => {
    const baslik = sayfa.getElementById('once-urune-bakin')!;
    const bolum = baslik.parentElement!;
    const ilkSoz = baslik.nextElementSibling!;
    const satir = (...parca: Element[]) => {
      const kutu = Object.assign(sayfa.createElement('div'), { className: 'on-marka__satir' });
      parca[0]!.before(kutu);
      kutu.append(...parca);
      return kutu;
    };
    bolum.classList.add('on-marka');
    const satirlar = [satir(baslik, yer.secim), satir(ilkSoz, yer.soz)];
    return () => {
      bolum.classList.remove('on-marka');
      yer.secim.remove();
      yer.soz.remove();
      for (const kutu of satirlar) kutu.replaceWith(...kutu.children);
    };
  }, [sayfa, yer]);

  const dur = () => saatler.current.splice(0).forEach(clearTimeout);
  useLayoutEffect(() => dur, []);
  useOyna(() => {
    dur();
    void sec('tofygo');
    (['kerte', 'pirpir'] as const).forEach((id, at) => {
      void indir(id);
      saatler.current.push(window.setTimeout(() => void sec(id), 800 + at * 1800));
    });
  });

  return (
    <>
      {createPortal(
        <div role="group" aria-label="Ekranların markası">
          {markalar.map(({ id, ad }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === secili}
              onPointerEnter={() => void indir(id)}
              onClick={() => {
                dur();
                void sec(id);
              }}
            >
              {ad}
            </button>
          ))}
        </div>,
        yer.secim,
      )}
      {createPortal(
        <>
          <span role="status" className="on-marka__rozet">
            {secili === 'tofygo' ? 'Ürünün markası' : 'Deneme markası'}
          </span>
          <p>
            Kod aynı, değişen yalnızca marka klasörü. <a href="baslangic/yeni-marka/">Yeni marka çıkarma</a>
          </p>
        </>,
        yer.soz,
      )}
    </>
  );
}
