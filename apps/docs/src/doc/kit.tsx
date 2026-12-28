import { useState, type ReactNode } from 'react';
import { CheckCircleIcon } from '@ds/icons';
import { Icon } from '@ds/react';
import { branded } from './branded.ts';
import type { RuleExamples } from '../doc.ts';
import { Rules } from './page.tsx';
import { plainCode } from './tables.tsx';

/** Sayfanın verdiği düz yazıda `kod` kod gibi görünür. Çizilmiş parça olduğu gibi kalır. */
const written = (content: ReactNode) => (typeof content === 'string' ? plainCode(content) : content);

/** Dokununca adını kopyalayan kutu: renk, ikon, token. Kopyalandığını kendi yazısı söyler. */
export function CopyTile({ text, label, className, children }: { text: string; label: string; className?: string; children: ReactNode }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={`doc-tile ${className ?? ''}`}
      aria-label={`${label}, kopyala`}
      onClick={() => {
        void navigator.clipboard.writeText(branded(text)).then(() => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        });
      }}
    >
      {children}
      <span className="doc-tile__done" data-shown={copied || undefined} role="status">
        {copied && (
          <>
            <Icon icon={CheckCircleIcon} tone="inherit" /> Kopyalandı
          </>
        )}
      </span>
    </button>
  );
}

export interface PageRule {
  do: string;
  dont: string;
  why: string;
  good: ReactNode;
  bad: ReactNode;
}
/** Temel sayfalarındaki doğru ve yanlış çiftleri. Bileşen sayfasındakiyle aynı görünür. */
export function PageRules({ rules, audience = 'child' }: { rules: PageRule[]; audience?: 'child' | 'adult' }) {
  const doc = rules.map((rule, index) => ({ id: String(index), do: rule.do, dont: rule.dont, why: rule.why }));
  const examples: RuleExamples = Object.fromEntries(rules.map((rule, index) => [String(index), { do: rule.good, dont: rule.bad }]));
  return <Rules doc={doc} examples={examples} audience={audience} />;
}

/** Kaydırılabilen tablo: dar ekranda sayfa taşmaz. */
export function Table({ title, head, rows }: { title: string; head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="doc-table" tabIndex={0} role="region" aria-label={title}>
      <table>
        <caption>{title}</caption>
        <thead>
          <tr>
            {head.map((text) => (
              <th key={text} scope="col">
                {text}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((cells, index) => (
            <tr key={index}>
              {cells.map((cell, column) => (column === 0 ? <th key={column} scope="row">{written(cell)}</th> : <td key={column} data-label={head[column]}>{written(cell)}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Büyük sayı ve ne olduğu. Sayılar koddan sayılır, elle yazılmaz. */
export function Facts({ items }: { items: { value: number | string; label: string }[] }) {
  return (
    <dl className="doc-numbers">
      {items.map(({ value, label }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="doc-list">
      {items.map((item, index) => (
        <li key={index}>{written(item)}</li>
      ))}
    </ul>
  );
}
