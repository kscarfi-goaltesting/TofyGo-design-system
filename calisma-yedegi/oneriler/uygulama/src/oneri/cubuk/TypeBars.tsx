import { useLayoutEffect, useRef, type CSSProperties } from 'react';
import { Text, useMoment, VisuallyHidden } from '@ds/ui';
import type { ClassChild, QuestionType } from './TeacherPanel.tsx';

const byName = (type: QuestionType, people: ClassChild[]) => people.filter(({ id }) => type.children.includes(id)).sort((a, b) => a.name.localeCompare(b.name));

export interface TypeBarsProps {
  caption: string;
  items: QuestionType[];
  people: ClassChild[];
  /** Basılı satır. Dar düzende yeniden basınca kapanır, o zaman boştur. */
  value: string | null;
  onChange: (id: string | null) => void;
  /** Adlar yandaki kartta mı? Değilse basılan satırın altında açılır. */
  beside: boolean;
}

/** ReportBars'ın basılan hâli: ölçüleri ve renkleri onunkidir. */
export function TypeBars({ caption, items, people, value, onChange, beside }: TypeBarsProps) {
  const moment = useMoment();
  const longest = Math.max(...items.map(({ children }) => children.length));
  // Dar düzende üstteki liste kapanınca basılan satır parmağın altından kaçmaz: sayfa o kadar kayar.
  const held = useRef<{ row: Element; top: number } | null>(null);
  useLayoutEffect(() => {
    if (held.current) scrollBy({ top: held.current.row.getBoundingClientRect().top - held.current.top, behavior: 'instant' });
    held.current = null;
  }, [value]);
  const open = items.find(({ id }) => id === value);
  return (
    <div className="on-cubuk__chart">
      <Text size="helper" tone="soft">
        {caption}
      </Text>
      <ul className="on-cubuk__types" role="list" aria-label="Question types">
        {items.map((item, index) => {
          const { id, label, children } = item;
          const on = id === value;
          return (
            <li key={id}>
              <button
                type="button"
                className="ds-press on-cubuk__row"
                data-selected={on || undefined}
                aria-label={`${label}, ${children.length} ${children.length === 1 ? 'child' : 'children'}`}
                {...(beside ? { 'aria-pressed': on } : { 'aria-expanded': on })}
                onClick={({ currentTarget }) => {
                  moment('select');
                  if (!beside) held.current = { row: currentTarget, top: currentTarget.getBoundingClientRect().top };
                  onChange(on && !beside ? null : id);
                }}
              >
                <span className="ds-state" data-under data-visible={on || undefined} />
                <span className="on-cubuk__label">{label}</span>
                <span className="on-cubuk__track">
                  {/* Basılı çubuk mordur. Hiçbiri basılı değilse bugünkü gibi en uzunu mordur. */}
                  <span className="on-cubuk__bar" data-lead={(value === null ? index === 0 : on) || undefined} style={{ '--_ratio': children.length / longest, '--_index': index } as CSSProperties} />
                </span>
                <span className="on-cubuk__value">{children.length}</span>
              </button>
              {on && !beside && <Names type={item} people={people} />}
            </li>
          );
        })}
      </ul>
      {/* Adlar yandaki kartta değişince ekran okuyucu da duyar. */}
      {beside && (
        <VisuallyHidden live="polite">
          {open &&
            `${open.label}: ${byName(open, people)
              .map(({ name }) => name)
              .join(', ')}`}
        </VisuallyHidden>
      )}
    </div>
  );
}

/** Adlar alfabe sırasındadır, puan yoktur: sıralama ve kıyas doğmaz. Çubuk değişince yalnızca bu liste solarak yenilenir. */
export function Names({ type, people }: { type: QuestionType; people: ClassChild[] }) {
  return (
    <ul key={type.id} className="on-cubuk__names" role="list" aria-label="Children">
      {byName(type, people).map(({ id, name, lastTask, words }) => (
        <li key={id} className="on-cubuk__name">
          <strong>{name}</strong>
          <span className="on-cubuk__note">
            {lastTask}
            {type.showsWords && words !== 'None' && (
              <>
                {' · '}
                <span className="on-cubuk__words">{words}</span>
              </>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}
