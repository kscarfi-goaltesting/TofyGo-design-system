import { useEffect, useRef, useState } from 'react';
import { branded } from '@ds/brand';
import { Button, SegmentedControl } from '@ds/react';
import { CheckCircleIcon, CopyIcon } from '@ds/icons';
import type { ExampleCode } from './data.ts';
import { usePlatform } from './scope.tsx';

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

/** Derleme sırasında renklendirilmiş kod. */
export function CodeBlock({ html, text }: { html: string; text: string }) {
  return (
    // Kod kutusu iki temada da koyudur: rengini koyu temanın kendisinden alır.
    <div className="doc-source" data-theme="dark">
      <div dangerouslySetInnerHTML={{ __html: branded(html) }} />
      <div className="doc-source__copy">
        <CopyButton text={text} />
      </div>
    </div>
  );
}

/** Aynı örnek, iki paket. Seçilen sekme bütün sayfalarda hatırlanır. */
export function CodeTabs({ code, web = true, native = true }: { code: ExampleCode; web?: boolean; native?: boolean }) {
  const [shown, setPlatform] = usePlatform({ web, native, first: localStorage.getItem('ds-docs-platform') ?? undefined });
  return (
    <div className="doc-tabs">
      {web && native && (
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
            { value: 'web', label: 'React (web)' },
            { value: 'native', label: 'React Native' },
          ]}
        />
      )}
      <CodeBlock {...code[shown as 'web' | 'native']} />
    </div>
  );
}
