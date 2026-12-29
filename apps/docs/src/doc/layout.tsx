import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { stampBox, stampOutline, type SurfaceTone } from '@ds/core';
import { ChevronDownIcon, LinkIcon, type IconData } from '@ds/icons';
import { Icon, Surface } from '@ds/react';
import { site } from '../../../../docs/yayin.json';
import { goTo, sectionUrl, useArrival } from './anchor.ts';
import { plainCode } from './tables.tsx';
import { bookPath, bookRoot, pageUrl } from './urls.ts';

/** Uzun bileşen adı dar ekranda büyük harften önce bölünür: KeyboardAware / Form. */
const breakable = (title: string) => title.split(/(?<=[a-z])(?=[A-Z])/).flatMap((part, index) => (index === 0 ? [part] : [<wbr key={part} />, part]));

/** Açık sayfanın kitaptaki eşi. Site derlemesinde kitap yandadır; geliştirirken yayındaki kitaba gider. */
const bookUrl = (): string | null => {
  const path = bookPath(new URLSearchParams(location.search).get('id') ?? '');
  return path && `${import.meta.env.DEV ? `${site}/` : bookRoot(location.pathname)}${path}`;
};

export interface HeroProps {
  tone: SurfaceTone;
  group?: string | undefined;
  title: string;
  /** Sayfanın kendi damgası; bileşende grubunun damgası. Kitaptaki eşinde de aynı ikon durur. */
  icon?: IconData;
  children?: ReactNode;
  aside?: ReactNode;
  /** Alçak baş: altındaki canlı örnek de ilk ekrana sığar, yanında kısa bir kart durur. */
  compact?: boolean;
  /** İlk sayfa. Dev iz yalnız kapakta durur, öbür sayfaların kendi damgası vardır. */
  cover?: boolean;
}

/** Sayfanın büyük renkli başı: tek ton, kalın başlık ve sayfanın kendi damgası. */
export function Hero({ tone, group, title, icon, children, aside, compact, cover }: HeroProps) {
  const book = bookUrl();
  const stamp = icon && (
    <div className="doc-hero__stamp" style={{ '--doc-stamp': `var(--ds-tone-${tone}-emblem)` } as CSSProperties} aria-hidden="true">
      <svg viewBox={`0 0 ${stampBox} ${stampBox}`} focusable="false">
        <path d={stampOutline} />
      </svg>
      <Icon icon={icon} tone="inherit" />
    </div>
  );
  return (
    <Surface tone={tone} emblem={cover ? 'bottom-right' : 'none'} padding="none" className="doc-hero">
      <header className="doc-hero__in" data-compact={compact || undefined}>
        <div className="doc-hero__text">
          {compact && stamp}
          <p className="doc-hero__group">
            {group && <span>{group}</span>}
            {book && (
              <a href={book} target="_top" aria-label={`${title}: kitapta aç`}>
                Kitapta aç
              </a>
            )}
          </p>
          <h1 className="doc-h1">{breakable(title)}</h1>
          <div className="doc-hero__lead">{children}</div>
        </div>
        {aside}
        {!compact && stamp}
      </header>
    </Surface>
  );
}

export interface SectionProps {
  id: string;
  title: string;
  /** Bölüm şeridindeki kısa adı. Verilmezse başlığın kendisi. */
  short?: string;
  lead?: ReactNode;
  /** İçerik kendi kartını taşımıyorsa beyaz bir kâğıda konur. İlk bölüm kapağın üstüne bindiği için gerekir. */
  panel?: boolean;
  children: ReactNode;
}

/** Bölüm. Başlığının yanındaki bağlantı kalıcıdır: kopyalanır, gönderilir, sayfa o bölümde açılır. */
export function Section({ id, title, short, lead, panel, children }: SectionProps) {
  const body = (
    <>
      <div className="doc-section__head">
        <h2 className="doc-h2" id={`${id}-title`} tabIndex={-1}>
          {title}
        </h2>
        <a
          className="doc-anchor"
          href={sectionUrl(id)}
          target="_top"
          aria-label={`${title}: bölümün bağlantısı`}
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey) return;
            event.preventDefault();
            goTo(id);
          }}
        >
          <Icon icon={LinkIcon} tone="inherit" />
        </a>
      </div>
      {lead && <p className="doc-lead">{typeof lead === 'string' ? plainCode(lead) : lead}</p>}
      {children}
    </>
  );
  // Kapağın üstüne binen kâğıt başlığını da taşır: bölümün adı renkli zeminin kenarında asılı kalmaz.
  return (
    <section className="doc-section" id={id} aria-labelledby={`${id}-title`} data-short={short}>
      {panel ? <div className="doc-panel">{body}</div> : body}
    </section>
  );
}

/**
 * Sayfanın içindekileri. Okunan bölüm işaretlenir. Dar yerde başlığın altına yapışan açılır tek satırdır.
 * Geniş yerde yan sütun; `strip` verilirse yapışan tek satırda bütün bölümler yan yana.
 */
export function Contents({ strip }: { strip?: boolean | undefined }) {
  const box = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [items, setItems] = useState<{ id: string; title: string; short: string }[]>([]);
  const [current, setCurrent] = useState('');
  const [open, setOpen] = useState(false);
  useEffect(() => {
    // Kapağın içindeki bölüm sayfanın başıdır, listede yinelenmez.
    const sections = [...(box.current?.closest('.doc-page')?.querySelectorAll<HTMLElement>('.doc-section') ?? [])].filter((section) => !section.closest('.doc-hero'));
    setItems(sections.map((section) => { const title = section.querySelector('.doc-h2')?.textContent ?? ''; return { id: section.id, title, short: section.dataset.short ?? title }; }));
    // Okunan bölüm, başı ekranın üst çeyreğine girmiş son bölümdür; sayfa başında ilk bölüm.
    const observer = new IntersectionObserver(() => setCurrent((sections.filter((section) => section.getBoundingClientRect().top < window.innerHeight / 4).at(-1) ?? sections[0])?.id ?? ''), { rootMargin: '0px 0px -75% 0px' });
    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (event: Event) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [open]);
  // Tanıtım balonu tarayıcının en üst katmanındadır, hiçbir katman sırası onu çubuğun altına almaz. Çubuğa değince gizlenir.
  useEffect(() => {
    const layers = new Set<HTMLElement>();
    const look = () => {
      const bar = box.current?.getBoundingClientRect();
      for (const layer of bar ? layers : []) {
        const { left, right, top, bottom } = layer.getBoundingClientRect();
        layer.toggleAttribute('data-doc-under', left < bar!.right && right > bar!.left && top < bar!.bottom && bottom > bar!.top);
        if (!layer.matches(':popover-open')) layers.delete(layer);
      }
    };
    // Balon kaydırılınca kendi karesinde yer değiştirir; ona o kareden sonra bakılır.
    const follow = () => void (layers.size && requestAnimationFrame(look));
    const track = ({ target }: Event) => {
      if (!(target instanceof HTMLElement) || !target.matches('.doc-live :popover-open')) return;
      layers.add(target);
      follow();
    };
    // `toggle` köpürmez, yakalanır.
    document.addEventListener('toggle', track, true);
    document.addEventListener('scroll', follow, { passive: true });
    return () => {
      document.removeEventListener('toggle', track, true);
      document.removeEventListener('scroll', follow);
    };
  }, []);
  const at = items.findIndex(({ id }) => id === current);
  return (
    <nav
      className="doc-contents"
      aria-label="Bu sayfada"
      data-strip={strip || undefined}
      ref={box}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return;
        setOpen(false);
        toggle.current?.focus();
      }}
    >
      <p className="doc-contents__title">Bu sayfada</p>
      <button type="button" className="doc-contents__toggle" ref={toggle} aria-expanded={open} aria-controls="doc-contents-list" onClick={() => setOpen(!open)}>
        <span className="doc-contents__label">Bu sayfada</span>
        <span className="doc-contents__now">{at >= 0 && `${items[at]!.title}, ${at + 1}/${items.length}`}</span>
        <Icon icon={ChevronDownIcon} tone="inherit" />
      </button>
      <ul id="doc-contents-list" data-open={open || undefined}>
        {items.map(({ id, title, short }) => (
          <li key={id}>
            <button
              type="button"
              className="doc-contents__link"
              aria-current={current === id || undefined}
              onClick={() => {
                setOpen(false);
                goTo(id);
              }}
            >
              {strip ? short : title}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Belge sayfasının iskeleti: başlık yüzeyi, içindekiler, bölümler. `strip`: içindekiler yan sütun yerine yapışan satırdır, bölümler bütün genişliği kullanır. */
export function Page({ hero, strip, children }: { hero: ReactNode; strip?: boolean; children: ReactNode }) {
  useArrival();
  return (
    <main className="doc-page" data-strip={strip || undefined}>
      {hero}
      <div className="doc-body">
        <Contents strip={strip} />
        <div className="doc-main">{children}</div>
      </div>
    </main>
  );
}

/** Storybook içindeki başka bir sayfaya bağlantı. */
export function DocLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <a className="doc-link" href={pageUrl(to)} target="_top">
      {children}
    </a>
  );
}
