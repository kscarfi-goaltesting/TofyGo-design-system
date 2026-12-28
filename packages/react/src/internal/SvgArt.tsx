import { useEffect, useState, type CSSProperties } from 'react';
import { cx } from './cx.ts';

export interface SvgArtProps {
  /** Hangi çizim. Değişince yenisi yüklenir. */
  name: string;
  load: () => Promise<string>;
  /** Çizim bilgi taşıyorsa anlatımı. Verilmezse süstür, ekran okuyucu atlar. */
  label?: string | undefined;
  className?: string | undefined;
  /** Yalnızca çizimin yeri, boyu ve oranı: `translate`, `scale`, `aspectRatio`. */
  place?: Pick<CSSProperties, 'translate' | 'scale' | 'aspectRatio'> | undefined;
}

/**
 * Marka çizimi. Yeri baştan ayrılır, çizim gelince 150 ms'de belirir; ekran zıplamaz.
 * Boyunu kabı verir. Rengi ve oranı değişmez. İçerik yalnızca `@ds/art` paketindendir, dışarıdan gelmez.
 */
export function SvgArt({ name, load, label, className, place }: SvgArtProps) {
  const [art, setArt] = useState<{ name: string; svg: string } | null>(null);
  useEffect(() => {
    let live = true;
    const ask = () =>
      load().then(
        (svg) => live && setArt({ name, svg }),
        // Bağlantı yokken inemeyen çizimin yeri boş kalır. Bağlantı gelince yeniden istenir.
        () => live && window.addEventListener('online', ask, { once: true }),
      );
    void ask();
    return () => {
      live = false;
      window.removeEventListener('online', ask);
    };
    // `load` her çizimde yeni bir işlevdir; neyin yükleneceğini `name` söyler.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name]);
  const ready = art?.name === name;
  return (
    <span
      className={cx('ds-art', className)}
      style={place}
      data-ready={ready || undefined}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      dangerouslySetInnerHTML={{ __html: ready ? art.svg : '' }}
    />
  );
}
