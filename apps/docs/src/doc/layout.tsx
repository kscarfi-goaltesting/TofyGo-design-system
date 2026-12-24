import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { SurfaceTone } from '@tofygo/core';
import { Surface } from '@tofygo/react';
import { plainCode } from './tables.tsx';

/** Sayfanın büyük renkli başı: tek ton, köşeden taşan dev pati, kalın başlık. */
/** Uzun bileşen adı dar ekranda büyük harften önce bölünür: KeyboardAware / Form. */
const breakable = (title: string) => title.split(/(?<=[a-z])(?=[A-Z])/).flatMap((part, index) => (index === 0 ? [part] : [<wbr key={part} />, part]));

export function Hero({ tone, group, title, children, aside }: { tone: SurfaceTone; group?: string | undefined; title: string; children?: ReactNode; aside?: ReactNode }) {
  return (
    <Surface tone={tone} paw="bottom-right" padding="none" className="doc-hero">
      <header className="doc-hero__in">
        <div className="doc-hero__text">
          {group && <p className="doc-hero__group">{group}</p>}
          <h1 className="doc-h1">{breakable(title)}</h1>
          <div className="doc-hero__lead">{children}</div>
        </div>
        {aside}
      </header>
    </Surface>
  );
}

export interface SectionProps {
  id: string;
  title: string;
  lead?: ReactNode;
  /** İçerik kendi kartını taşımıyorsa beyaz bir kâğıda konur. İlk bölüm kapağın üstüne bindiği için gerekir. */
  panel?: boolean;
  children: ReactNode;
}

export function Section({ id, title, lead, panel, children }: SectionProps) {
  return (
    <section className="doc-section" id={id} aria-labelledby={`${id}-title`}>
      <h2 className="doc-h2" id={`${id}-title`} tabIndex={-1}>
        {title}
      </h2>
      {lead && <p className="doc-lead">{typeof lead === 'string' ? plainCode(lead) : lead}</p>}
      {panel ? <div className="doc-panel">{children}</div> : children}
    </section>
  );
}

/** Sayfanın içindekiler listesi. Okunan bölüm işaretlenir. */
export function Contents() {
  const box = useRef<HTMLElement>(null);
  const [items, setItems] = useState<{ id: string; title: string }[]>([]);
  const [current, setCurrent] = useState('');
  useEffect(() => {
    const sections = [...(box.current?.closest('.doc-page')?.querySelectorAll<HTMLElement>('.doc-section') ?? [])];
    setItems(sections.map((section) => ({ id: section.id, title: section.querySelector('.doc-h2')?.textContent ?? '' })));
    // Okunan bölüm, başı ekranın üst çeyreğine girmiş son bölümdür; sayfa başında ilk bölüm.
    const observer = new IntersectionObserver(() => setCurrent((sections.filter((section) => section.getBoundingClientRect().top < window.innerHeight / 4).at(-1) ?? sections[0])?.id ?? ''), { rootMargin: '0px 0px -75% 0px' });
    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);
  return (
    <nav className="doc-contents" aria-label="Bu sayfada" ref={box}>
      <p className="doc-contents__title">Bu sayfada</p>
      <ul>
        {items.map(({ id, title }) => (
          <li key={id}>
            <button
              type="button"
              className="doc-contents__link"
              aria-current={current === id || undefined}
              onClick={() => {
                document.getElementById(id)?.scrollIntoView();
                document.getElementById(`${id}-title`)?.focus({ preventScroll: true });
              }}
            >
              {title}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Belge sayfasının iskeleti: başlık yüzeyi, bölümler, geniş ekranda içindekiler. */
export function Page({ hero, children }: { hero: ReactNode; children: ReactNode }) {
  return (
    <article className="doc-page">
      {hero}
      <div className="doc-body">
        <div className="doc-main">{children}</div>
        <Contents />
      </div>
    </article>
  );
}

/** Storybook içindeki başka bir sayfaya bağlantı. */
export function DocLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <a className="doc-link" href={`./?path=/docs/${to}`} target="_top">
      {children}
    </a>
  );
}
