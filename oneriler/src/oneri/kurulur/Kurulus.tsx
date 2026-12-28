import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useReducedMotion } from '@ds/react';
import { useOyna } from '../../ortak/oyna.ts';

/** Telefonun altındaki söz. Sırası `Telefon`daki duraklarla aynıdır. */
const sozler = [
  'Sonunda bu ekran olacak.',
  '1. adım: ekran henüz boş.',
  '2. adım: ilerleme, soru ve üç şık geldi.',
  '3. adım: doğru şık kendini belli etti.',
  '4. adım: cevap çubuğu alttan geldi.',
  'Ekranın tamamı: ilerleme de saydı.',
];
/** Ekrana parça koyan satırlar. Yanlarındaki çizgi satırı telefondaki parçaya bağlar. */
const koyan = [undefined, /<(?:LessonProgress|QuestionHeader|AnswerGroup)/, /useAnswerFlow|<AnswerGroup/, /<FeedbackBar/];
/** Dar ekranda kodun altında duran görüntüler: aynı ekranın o adımda değişen yeri. 2. adımda üç şık da görünür, resim bu yüzden uzundur. */
const boy = [undefined, 367, 240, 240];
const goruntu = (adim: number, tema: 'acik' | 'koyu') => new URL(`goruntu/kurulur-adim-${adim}${tema === 'koyu' ? '-koyu' : ''}.webp`, document.baseURI).href;

export function Kurulus({ sayfa }: { sayfa: Document }) {
  const view = sayfa.defaultView!;
  const [steps] = useState(() => [...sayfa.querySelectorAll<HTMLElement>('.adimlar > li')]);
  const [hosts] = useState(() => ({
    phone: Object.assign(sayfa.createElement('div'), { className: 'on-kurulur' }),
    now: steps.map(() => Object.assign(sayfa.createElement('div'), { className: 'on-kurulur__yer' })),
  }));
  const [durak, setDurak] = useState(0);
  const [genis, setGenis] = useState(false);
  const calm = useReducedMotion();
  const frame = useRef<HTMLIFrameElement>(null);

  useLayoutEffect(() => {
    sayfa.querySelector('.icindekiler')!.before(hosts.phone);
    steps.forEach((step, at) => {
      step.querySelector('.kod')!.after(hosts.now[at]!);
      for (const line of step.querySelectorAll('.satir')) line.classList.toggle('on-kurulur__koyan', koyan[at]?.test(line.textContent) ?? false);
    });
    return () => [hosts.phone, ...hosts.now].forEach((host) => host.remove());
  }, [sayfa, hosts, steps]);

  // Adımın başlığı ekranın üst yarısına girince sıra ondadır. Birinci adım, "Sonunda elinizde bu ekran olacak" sözü üst çubuğun altına girene kadar bekler: o söz okunurken telefonda bitmiş ekran durur.
  useLayoutEffect(() => {
    const heads = [...steps.map((step) => step.firstElementChild!), sayfa.getElementById('ekranin-tamami')!];
    const bar = sayfa.querySelector('.ust')!;
    const promise = sayfa.querySelector('.gorsel[data-tur="ekran"]')!.previousElementSibling!;
    const look = () => {
      const [first, ...rest] = heads.map((head) => head.getBoundingClientRect().top <= view.innerHeight / 2);
      setDurak([first && promise.getBoundingClientRect().bottom <= bar.getBoundingClientRect().bottom, ...rest].lastIndexOf(true) + 1);
      setGenis(hosts.phone.offsetWidth > 0);
    };
    look();
    view.addEventListener('scroll', look, { passive: true });
    view.addEventListener('resize', look);
    return () => {
      view.removeEventListener('scroll', look);
      view.removeEventListener('resize', look);
    };
  }, [sayfa, view, hosts, steps]);

  // Telefon hazır olunca sorar; o ana kadar kaydırılmışsa durağı yine doğru bulur.
  const tell = useEffectEvent(() => frame.current?.contentWindow?.postMessage({ durak }, location.origin));
  useEffect(() => tell(), [durak]);
  useEffect(() => {
    const asked = ({ data, origin }: MessageEvent) => origin === location.origin && data?.telefon && tell();
    view.addEventListener('message', asked);
    return () => view.removeEventListener('message', asked);
  }, [view]);

  // “Oynat”: sayfa birinci adıma döner, sonra okunuyormuş gibi adım adım kayar. Okuyan kaydırırsa bırakır.
  const timers = useRef<number[]>([]);
  const stop = () => timers.current.forEach(clearTimeout);
  useEffect(() => {
    const calls = ['wheel', 'touchstart', 'keydown'] as const;
    calls.forEach((name) => view.addEventListener(name, stop, { passive: true }));
    return () => {
      stop();
      calls.forEach((name) => view.removeEventListener(name, stop));
    };
  }, [view]);
  useOyna(() => {
    stop();
    // Birinci adım başlığına bağlantıyla gelinmiş gibi üst çubuğun altından başlar: telefon orada boştur.
    const edge = Number.parseFloat(view.getComputedStyle(sayfa.documentElement).scrollPaddingBlockStart);
    const go = (at: number, behavior: ScrollBehavior) => view.scrollBy({ top: steps[at]!.getBoundingClientRect().top - (at ? view.innerHeight * 0.3 : edge), behavior });
    go(0, 'instant');
    // token-dışı: her adımda kodu ve telefonu görecek kadar durur
    timers.current = [1, 2, 3].map((at) => window.setTimeout(() => go(at, calm ? 'instant' : 'smooth'), 400 + (at - 1) * 1900));
  });

  /** Telefonun içi: aynı ekran adresi, sessiz. Durak sonradan söylenir, adres değişmez. */
  const [src] = useState(() => {
    const url = new URL(location.href);
    for (const [name, value] of Object.entries({ hal: 'sonra', ses: '0', durak: String(durak) })) url.searchParams.set(name, value);
    return url.href;
  });

  return (
    <>
      {createPortal(
        <>
          <div className="on-kurulur__telefon">{genis && <iframe ref={frame} src={src} title="Adımların kurduğu ekranın şimdiki hâli" tabIndex={-1} />}</div>
          <p className="on-kurulur__soz">{sozler[durak]}</p>
        </>,
        hosts.phone,
      )}
      {hosts.now.map((host, at) =>
        createPortal(
          at === 0 ? (
            <p className="on-kurulur__simdi">Şimdi böyle: ekran henüz boş.</p>
          ) : (
            <figure className="on-kurulur__simdi">
              <figcaption>Şimdi böyle</figcaption>
              {(['acik', 'koyu'] as const).map((tema) => (
                <img key={tema} className={tema} src={goruntu(at + 1, tema)} width="342" height={boy[at]} loading="lazy" decoding="async" alt={sozler[at + 1]!.slice(9)} />
              ))}
            </figure>
          ),
          host,
          at,
        ),
      )}
    </>
  );
}
