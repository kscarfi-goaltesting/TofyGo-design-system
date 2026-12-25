import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronDownIcon } from '@ds/icons';
import { Button, Icon } from '@ds/react';
import { useWide } from './wide.ts';

/** Açılır ikincil bilgi. Kapalıyken de sayfadadır: tarayıcının sayfada araması içini bulur ve açar. */
export function More({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="doc-more">
      <summary>
        <Icon icon={ChevronDownIcon} tone="inherit" />
        {title}
      </summary>
      {children}
    </details>
  );
}

/** Listelerin ve sahnelerin kısaldığı en geniş kap. */
const folding = 600;
/** Bundan uzun örnek bir telefon ekranını aşar, px. */
const highest = 900;

/** Telefonda listenin başı açık, kalanı açılır bölümde durur. Kapalıyken de sayfada aranınca bulunur. Tek satır için bölüm açılmaz. */
export function Folded<T>({ items, open, title, children }: { items: T[]; open: number; title: (rest: T[]) => string; children: (items: T[]) => ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const wide = useWide(box, folding);
  const [high, setHigh] = useState(false);
  useLayoutEffect(() => setHigh((box.current?.firstElementChild?.firstElementChild?.getBoundingClientRect().height ?? 0) > highest), []);
  // Tam ekran bileşenin tek örneği bile bir ekrandan uzundur: birincisi görünür.
  const first = high ? 1 : open;
  const shown = wide || items.length < first + (high ? 1 : 2) ? items.length : first;
  return (
    <div className="doc-folded" ref={box}>
      {children(items.slice(0, shown))}
      {shown < items.length && <More title={title(items.slice(shown))}>{children(items.slice(shown))}</More>}
    </div>
  );
}

/** Telefonda uzun sahnenin görünen boyu, px. `doc.css` içindeki `.doc-peek` ile aynıdır. */
const peek = 480;

/** Uzun sahne. Geniş yerde tamamı görünür, telefonda başı. Kalanı bir dokunuşla açılır; içine klavyeyle girilince kendiliğinden. */
export function Peek({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const wide = useWide(box, folding);
  const [tall, setTall] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const scene = box.current!.firstElementChild!.firstElementChild!;
    const observer = new ResizeObserver(() => setTall(scene.getBoundingClientRect().height > peek * 2));
    observer.observe(scene);
    return () => observer.disconnect();
  }, []);
  const cut = tall && !open && !wide;
  return (
    <div className="doc-peek" ref={box} data-cut={cut || undefined}>
      <div onFocus={() => setOpen(true)}>{children}</div>
      {cut && (
        <Button size="sm" variant="secondary" icon={ChevronDownIcon} onPress={() => setOpen(true)}>
          Tamamını göster
        </Button>
      )}
    </div>
  );
}
