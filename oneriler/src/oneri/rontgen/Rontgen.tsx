import { Fragment, useEffectEvent, useLayoutEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Switch, useReducedMotion } from '@ds/react';
import { kebab } from '@belge/kebab.ts';
import { useOyna } from '../../ortak/oyna.ts';
import { bastan, cevapla } from './ekran.ts';
import { altindaki, useParcalar, type Bakilan, type Kutu } from './parcalar.ts';
import { cerceve, yandaMi, yerlestir, type Isaret } from './yerlesim.ts';

/**
 * Canlı ekranın üstüne numara, yanlarına bileşen adı koyar. Ekran çalışmaya devam eder: basılan şık yine cevap verir,
 * gelen çubuk da numarasını alır.
 */
export function Rontgen({ sahne }: { sahne: HTMLElement }) {
  const [acik, setAcik] = useState(true);
  const [secili, setSecili] = useState<string>();
  const [bakilan, setBakilan] = useState<Bakilan>();
  // Fare ekrandaki bir parçanın üstüne gelince adı da işaretlenir.
  const gorunus = useParcalar(sahne, (hedef) => setBakilan(hedef && acik ? altindaki(sahne, hedef, adlar) : undefined));
  const calm = useReducedMotion();
  const katman = useYer(sahne, 'on-rontgen', (yer) => sahne.append(yer));
  const ust = useYer(sahne, 'on-rontgen__ust', (yer) => sahne.before(yer));
  const alt = useYer(sahne, 'on-rontgen__alt', (yer) => sahne.after(yer));
  const isaretler = useMemo(() => (gorunus ? yerlestir(gorunus, 3 * gorunus.rem) : []), [gorunus]);
  const adlar = isaretler.map(({ ad }) => ad);
  const yanda = !!gorunus && yandaMi(gorunus);
  // Native önizlemede bileşenler sınıf taşımaz: adı bulunan parça yoksa anahtar da yoktur.
  const bos = !!gorunus?.hazir && !isaretler.length;
  const etkin = acik ? [bakilan, secili ? { ad: secili } : undefined].find((bir) => bir && adlar.includes(bir.ad)) : undefined;

  useLayoutEffect(() => {
    for (const yer of [katman, ust, alt]) {
      yer.toggleAttribute('data-acik', acik);
      yer.toggleAttribute('data-sakin', calm);
    }
  }, [acik, calm, katman, ust, alt]);

  useOyna(async () => {
    setSecili(undefined);
    setAcik(false);
    await Promise.all([bastan(sahne), new Promise((bitti) => setTimeout(bitti, 400))]);
    setAcik(true);
    setTimeout(() => cevapla(sahne), 1600);
  });

  const secim = (
    <div className="on-rontgen__anahtar">
      <Switch label="Parçaları göster" checked={acik} onChange={setAcik} />
    </div>
  );
  const satirlar = (
    <ol className="on-rontgen__adlar" data-yanda={yanda || undefined}>
      {isaretler.map(({ ad, satir }, sira) => (
        <li
          key={ad}
          data-etkin={etkin?.ad === ad || undefined}
          data-secili={secili === ad || undefined}
          style={satir && ({ '--_x': `${satir.x}px`, '--_y': `${satir.y}px`, '--_en': `${satir.en}px`, '--_boy': `${satir.boy}px` } as CSSProperties)}
          onPointerEnter={() => setBakilan({ ad })}
          onPointerLeave={() => setBakilan(undefined)}
        >
          {!yanda && (
            <span className="doc-anatomy__number" aria-hidden="true">
              {sira + 1}
            </span>
          )}
          <a {...bag(ad)} onFocus={() => setBakilan({ ad })} onBlur={() => setBakilan(undefined)}>
            {kirilir(ad)}
          </a>
        </li>
      ))}
    </ol>
  );
  return (
    <>
      {createPortal(
        <>
          {gorunus?.cihazlar.map(({ x, y, en, boy }, at) => {
            const kose = { x: x + cerceve, y: y + cerceve, en: en - cerceve * 2, boy: boy - cerceve * 2 };
            return (
              <span key={at} className="on-rontgen__ekran" style={{ left: kose.x, top: kose.y, width: kose.en, height: kose.boy }}>
                {isaretler.map(({ ad, ornekler, yerler }) => {
                  const secilen = etkin?.ad === ad;
                  // Farenin altındaki örnek çerçevelenir, numaralı olan değil: üçüncü şıkka gelince üçüncü şık.
                  const kutu = (secilen && etkin.cihaz === at && ornekler[at]?.[etkin.kacinci!]) || yerler[at]?.ornek;
                  return (
                    kutu &&
                    (secilen || kutu.grup) && (
                      <Fragment key={ad}>
                        <span className="doc-ring" data-dashed={!secilen || undefined} style={halka(kutu, kose)} />
                        {secilen && !yanda && <Etiket ad={ad} kutu={kutu} kose={kose} sagda={yerler[at]?.yan === 'sag'} basilir={secili === ad && !bakilan} />}
                      </Fragment>
                    )
                  );
                })}
              </span>
            );
          })}
          {yanda && <Cizgiler isaretler={isaretler} />}
          {yanda && !bos && secim}
          {yanda && satirlar}
          {isaretler.map(({ ad, yerler }, sira) => (
            <Fragment key={ad}>
              {yerler.map(
                (yer, at) =>
                  yer && (
                    <button
                      key={at}
                      type="button"
                      className="doc-anatomy__number on-rontgen__numara"
                      style={{ '--_x': `${yer.x}px`, '--_y': `${yer.y}px` } as CSSProperties}
                      aria-pressed={secili === ad}
                      aria-label={`${sira + 1}, ${ad}: yerini göster`}
                      onClick={() => setSecili(secili === ad ? undefined : ad)}
                      onPointerEnter={(event) => event.pointerType === 'mouse' && setBakilan({ ad })}
                      onPointerLeave={() => setBakilan(undefined)}
                    >
                      {sira + 1}
                    </button>
                  ),
              )}
            </Fragment>
          ))}
        </>,
        katman,
      )}
      {gorunus && !yanda && !bos && createPortal(secim, ust)}
      {!yanda && isaretler.length > 0 && createPortal(satirlar, alt)}
    </>
  );
}

/** Satırın telefona bakan kenarından numaraya. Sıra korunduğu için iki çizgi kesişmez. */
function Cizgiler({ isaretler }: { isaretler: Isaret[] }): ReactNode {
  return (
    <svg className="on-rontgen__cizgiler" aria-hidden="true">
      {isaretler.map(({ ad, satir, yerler: [yer] }) => satir && yer && <path key={ad} d={`M${yer.yan === 'sol' ? satir.x + satir.en : satir.x} ${satir.y + satir.boy / 2}L${yer.x} ${yer.y}`} />)}
    </svg>
  );
}

/** Adlar cihazın altındayken basılan parçanın adı yanında da yazar: listeye kadar inmek gerekmez. Parçanın altında yer yoksa üstüne gelir. */
function Etiket({ ad, kutu, kose, sagda, basilir }: { ad: string; kutu: Kutu; kose: Kutu; sagda: boolean; basilir: boolean }): ReactNode {
  const altta = kutu.y + kutu.boy - kose.y + 64 < kose.boy;
  const style = {
    ...(altta ? { top: kutu.y + kutu.boy - kose.y + 8 } : { bottom: kose.y + kose.boy - kutu.y + 8 }),
    ...(sagda ? { right: Math.max(8, kose.x + kose.en - kutu.x - kutu.en - 5) } : { left: Math.max(8, kutu.x - kose.x - 5) }),
  };
  // Aynı bağ aşağıdaki listede de var: ekran okuyucu ve klavye onu kullanır.
  return (
    <a {...bag(ad)} className="on-rontgen__etiket" data-basilir={basilir || undefined} tabIndex={-1} aria-hidden="true" style={style}>
      {ad}
    </a>
  );
}

const halka = (kutu: Kutu, kose: Kutu) => ({ '--_left': `${kutu.x - kose.x}px`, '--_top': `${kutu.y - kose.y}px`, '--_right': `${kutu.x + kutu.en - kose.x}px`, '--_bottom': `${kutu.y + kutu.boy - kose.y}px` }) as CSSProperties;

const bag = (ad: string) => ({ href: `./?path=/docs/${kebab(ad)}--belge`, target: '_top' });

/** Uzun ad büyük harften önce bölünebilir. */
const kirilir = (ad: string) => ad.split(/(?<=[a-z])(?=[A-Z])/).flatMap((parca, at) => (at ? [<wbr key={at} />, parca] : [parca]));

/** Belgenin içinde portalın gireceği yer. */
function useYer(sahne: HTMLElement, sinif: string, yerlestirici: (yer: HTMLElement) => void): HTMLElement {
  const [yer] = useState(() => Object.assign(sahne.ownerDocument.createElement('div'), { className: sinif }));
  const yerineKoy = useEffectEvent(yerlestirici);
  useLayoutEffect(() => {
    yerineKoy(yer);
    return () => yer.remove();
  }, [yer]);
  return yer;
}
