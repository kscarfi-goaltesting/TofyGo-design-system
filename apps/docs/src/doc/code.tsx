import { useEffect, useRef, useState } from 'react';
import { Button, SegmentedControl } from '@ds/react';
import { CheckCircleIcon, CopyIcon } from '@ds/icons';
import { branded } from './branded.ts';
import type { ExampleCode } from './data.ts';
import { usePlatform } from './scope.tsx';
import { useWide } from './wide.ts';

// Depoda kod tarafsız adlarla yazılır; okuyan, kurduğu paketteki adı görür: `@ds/react` → markanın kapsamı.

/** Kopyala. Kopyalandığını yazıyla söyler, ekran okuyucu da duyar. */
export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const back = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(back);
  }, [copied]);
  return (
    <span className="doc-copy">
      <Button size="sm" variant="quiet" icon={copied ? CheckCircleIcon : CopyIcon} onPress={() => void navigator.clipboard.writeText(branded(text)).then(() => setCopied(true))}>
        {copied ? 'Kopyalandı' : 'Kopyala'}
      </Button>
      <span className="ds-hidden" aria-live="polite">
        {copied && 'Kod kopyalandı'}
      </span>
    </span>
  );
}

/** Yana kayan kod klavyeyle de kaydırılır. Sığan kod sekme durağı olmaz. */
export function CodeText({ text, className }: { text: string; className?: string }) {
  const box = useRef<HTMLPreElement>(null);
  const [scrolls, setScrolls] = useState(false);
  useEffect(() => {
    const measure = new ResizeObserver(([entry]) => entry && setScrolls(entry.target.scrollWidth > entry.target.clientWidth));
    measure.observe(box.current!);
    return () => measure.disconnect();
  }, [text]);
  return (
    <pre ref={box} className={className} {...(scrolls && { tabIndex: 0, role: 'group', 'aria-label': 'Kod' })}>
      <code>{branded(text)}</code>
    </pre>
  );
}

/** Satırlardan öbür platformda bulunmayanlar. Yan yana duran iki kodda işaretlenirler. */
const ownLines = (text: string, other: string): ReadonlySet<number> => {
  const lines = new Set(other.split('\n').map((line) => line.trim()));
  return new Set(text.split('\n').flatMap((line, index) => (line.trim() && !lines.has(line.trim()) ? [index] : [])));
};
/** Satırlar blok olur: uzun satır kendi girintisinin içinde alta iner, farklı satır işaretlenir. */
function lined(html: string, text: string, own: ReadonlySet<number> | undefined): string {
  const lines = text.split('\n');
  let at = -1;
  return html.replaceAll('</span>\n<span class="line">', '</span><span class="line">').replaceAll('<span class="line">', () => {
    const indent = lines[++at]?.search(/\S/) ?? 0;
    return `<span class="line" style="--doc-code-indent:${Math.max(0, indent)}"${own?.has(at) ? ' data-own' : ''}>`;
  });
}

/** Bundan uzun kod `folded` verilince kısa gelir. Kopyalanan her zaman tamamıdır. */
const longest = 20;

/** Derleme sırasında renklendirilmiş kod. `own`: öbür platformdan farklı satırlar. `folded`: uzun kodun yalnızca başı görünür, kalanı düğmeyle. */
export function CodeBlock({ html, text, title, own, folded }: { html: string; text: string; title?: string; own?: ReadonlySet<number>; folded?: boolean }) {
  const [all, setAll] = useState(false);
  const count = text.split('\n').length;
  const cut = !!folded && !all && count > longest;
  return (
    // Kod kutusu iki temada da koyudur: rengini koyu temanın kendisinden alır.
    <div className="doc-source" data-theme="dark" data-cut={cut || undefined}>
      {title && <h3 className="doc-source__title">{title}</h3>}
      <div dangerouslySetInnerHTML={{ __html: branded(lined(html, text, own)) }} />
      {cut && (
        <div className="doc-source__more">
          <Button size="sm" variant="quiet" onPress={() => setAll(true)}>
            {`Kodun tamamı, ${count} satır`}
          </Button>
        </div>
      )}
      <div className="doc-source__copy">
        <CopyButton text={text} />
      </div>
    </div>
  );
}

const names = { web: 'React (web)', native: 'React Native' } as const;
/** İki kod yan yana ancak bu genişlikte rahat okunur. Daha darda sekme olur. */
const pairFrom = 1000;

/** Aynı örnek, iki paket: geniş yerde yan yana, darda sekmeyle. Seçilen sekme bütün sayfalarda hatırlanır. */
export function CodeTabs({ code, web = true, native = true }: { code: ExampleCode; web?: boolean; native?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const wide = useWide(box, pairFrom);
  const [shown, setPlatform] = usePlatform({ web, native, first: localStorage.getItem('ds-docs-platform') ?? undefined });
  const both = web && native;
  return (
    <div className="doc-tabs" data-pair={(both && wide) || undefined} ref={box}>
      {both && wide ? (
        <>
          <CodeBlock title={names.web} {...code.web} own={ownLines(code.web.text, code.native.text)} />
          <CodeBlock title={names.native} {...code.native} own={ownLines(code.native.text, code.web.text)} />
        </>
      ) : (
        <>
          {both && (
            <SegmentedControl
              label="Platform"
              hideLabel
              size="sm"
              value={shown}
              onChange={(next) => {
                setPlatform(next);
                localStorage.setItem('ds-docs-platform', next);
              }}
              options={[
                { value: 'web', label: names.web },
                { value: 'native', label: names.native },
              ]}
            />
          )}
          <CodeBlock key={shown} {...code[shown as 'web' | 'native']} folded={!wide} />
        </>
      )}
    </div>
  );
}
