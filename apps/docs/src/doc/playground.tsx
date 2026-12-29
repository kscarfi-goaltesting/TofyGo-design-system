import { useRef, useState } from 'react';
import { Button, NumberInput, SegmentedControl, Select, Switch, TextField } from '@ds/react';
import type { ComponentDoc } from '../doc.ts';
import { CodeText, CopyButton } from './code.tsx';
import { defaultOf, kebab, type PropApi, type TypeApi } from './data.ts';
import { toJsx } from './jsx.ts';
import { useDocGlobals } from './scope.tsx';
import { Stage, type StageProps } from './stage.tsx';
import type { LiveStory } from './story.tsx';
import { useTokenTrace } from './token-trace.tsx';

type Args = Record<string, unknown>;
const unquote = (value: string) => value.replace(/^'|'$/g, '');
const kinds: Record<string, string> = { string: 'string', TextContent: 'string', number: 'number', 'number | null': 'number' };

/** Panelde değiştirilebilen prop'lar: seçenekli, açık/kapalı, yazı ve sayı olanlar. */
function editable(props: PropApi[], args: Args): PropApi[] {
  // Değerini kendi değiştiren bileşende `value` dışarıdan verilirse örnek kilitlenir.
  const own = props.some(({ name }) => name === 'onChange');
  return props.filter(({ name, type, values, only }) => {
    if (only || /^(?:testID|accessibilityLabel|open|default.*)$/.test(name) || (own && name === 'value')) return false;
    return !!values || type === 'boolean' || (type in kinds && typeof args[name] === kinds[type]);
  });
}

/** Telefonda açık duran ayar sayısı. Kalanı bir düğmeyle açılır; sayfa ilk ekranda uzamaz. */
const few = 4;

/** Canlı örnek ve altındaki panel: prop'lar ya da token izi. Prop'lar hem örneği hem altındaki kodu değiştirir. */
export function Playground({ part, anatomy, retired, ...stage }: Omit<StageProps, 'args' | 'children' | 'cover'> & { part: TypeApi; retired: ComponentDoc['retired']; /** Token izinde parçaların adları. İlk örnekte görünmüyorlarsa (kapalı pencere) parça çiziminin örneği açılır. */ anatomy: ComponentDoc['anatomy'] & { live: LiveStory } }) {
  const { story } = stage;
  const box = useRef<HTMLDivElement>(null);
  const [changes, setChanges] = useState<Args>({});
  const args = { ...story.args, ...changes };
  // Kendi çizimi olan hikâyede yalnızca çizimin okuduğu prop'lar değişir. Eski seçenek seçilmez.
  const props = editable(part.props, story.args)
    .filter(({ name }) => !story.fixed || story.reads.includes(name))
    .map((prop) => ({ ...prop, values: prop.values?.filter((value) => !retired?.[prop.name]?.[unquote(value)]) }));
  const set = (key: string, value: unknown) => setChanges((current) => ({ ...current, [key]: value }));
  const globals = useDocGlobals();
  const audience = story.audience ?? stage.audience ?? globals.audience;
  const code = toJsx(part.name, part.props, args, audience);
  const [all, setAll] = useState(false);
  const [tracing, setTracing] = useState(false);
  const [other, setOther] = useState(false);
  const trace = useTokenTrace({ id: kebab(part.name), parts: anatomy.parts, on: tracing });
  const toggle = (on: boolean) => {
    const live = box.current?.querySelector('.doc-live');
    setOther(on && !anatomy.parts.some(({ selector }) => (live?.querySelector(selector)?.getClientRects().length ?? 0) > 0));
    setTracing(on);
  };
  return (
    <div ref={box}>
      <Stage {...stage} {...(other ? { story: anatomy.live, args: anatomy.args } : { args: changes })} cover={trace.veil}>
        <div className="doc-play">
          {stage.web && (
            <div className="doc-play__trace">
              <Switch label="Token izi" description="Açın, bir parçaya dokunun: her değerin nereden geldiği görünür." size="sm" checked={tracing} onChange={toggle} />
            </div>
          )}
          {tracing
            ? trace.panel
            : props.length > 0 && (
            <div className="doc-play__props" data-all={all || undefined}>
              {props.map((prop) => {
                const fallback = defaultOf(prop, audience);
                // Varsayılan sabit değilse (başka prop'tan hesaplanıyorsa) seçenekler arasında yoktur; o da "verilmedi" sayılır.
                const known = fallback !== undefined && (!prop.values || prop.values.includes(fallback));
                const value = args[prop.name] ?? (known ? unquote(fallback) : undefined);
                if (prop.type === 'boolean') return <Switch key={prop.name} label={prop.name} size="sm" checked={value === true || value === 'true'} onChange={(next) => set(prop.name, next)} />;
                if (kinds[prop.type] === 'number') return <NumberInput key={prop.name} label={prop.name} size="sm" value={value as number} onChange={(next) => next !== null && set(prop.name, next)} />;
                if (!prop.values) return <TextField key={prop.name} label={prop.name} size="sm" value={String(value ?? '')} onChange={(next) => set(prop.name, next)} />;
                // Varsayılanı olmayan prop'un "verilmedi" hâli de seçilebilir: panelde seçilisi olmayan satır kalmaz.
                const optional = !prop.required && !known;
                const options = [...(optional ? [{ value: '', label: 'verilmedi' }] : []), ...prop.values.map((option) => ({ value: unquote(option), label: unquote(option) }))];
                const choose = (next: string) => set(prop.name, next === '' ? undefined : prop.values!.includes(next) ? Number(next) : next);
                return options.length > 5 ? (
                  <Select key={prop.name} label={prop.name} size="sm" options={options} value={String(value ?? '')} onChange={choose} />
                ) : (
                  <SegmentedControl key={prop.name} label={prop.name} size="sm" options={options} value={String(value ?? '')} onChange={choose} />
                );
              })}
              {props.length > few && !all && (
                <div className="doc-play__more">
                  <Button size="sm" variant="quiet" onPress={() => setAll(true)}>
                    {`Kalan ${props.length - few} ayar`}
                  </Button>
                </div>
              )}
            </div>
          )}
          {props.length > 0 && (
            <div className="doc-play__code">
              <CodeText text={code} />
              <CopyButton text={code} />
            </div>
          )}
        </div>
      </Stage>
    </div>
  );
}
