import { useState } from 'react';
import { NumberInput, SegmentedControl, Select, Switch, TextField } from '@tofygo/react';
import { CodeText, CopyButton } from './code.tsx';
import { defaultOf, type PropApi, type TypeApi } from './data.ts';
import { useDocGlobals } from './scope.tsx';
import { Stage, type StageProps } from './stage.tsx';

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

/** Seçilenlerden kopyalanacak JSX. Varsayılan değerler yazılmaz. */
function toJsx(name: string, props: PropApi[], args: Args, audience: 'child' | 'adult'): string {
  const lines: string[] = [];
  for (const prop of props) {
    const key = prop.name;
    const fallback = defaultOf(prop, audience);
    const value = args[key];
    if (value === undefined || value === false || key === 'children' || (fallback !== undefined && unquote(fallback) === String(value))) continue;
    if (value === true) lines.push(key);
    else if (typeof value === 'string') lines.push(`${key}="${value}"`);
    else if (typeof value === 'number') lines.push(`${key}={${value}}`);
    else if (typeof value === 'function') lines.push(`${key}={() => {}}`);
    else if (value && typeof value === 'object' && 'paths' in value) lines.push(`${key}={${toPascal((value as unknown as { name: string }).name)}Icon}`);
  }
  const children = typeof args.children === 'string' ? args.children : undefined;
  const inline = lines.length ? ` ${lines.join(' ')}` : '';
  const open = inline.length > 60 ? `\n  ${lines.join('\n  ')}\n` : inline;
  return children === undefined ? `<${name}${open}${open.endsWith('\n') ? '' : ' '}/>` : `<${name}${open}>${open.endsWith('\n') ? `\n  ${children}\n` : children}</${name}>`;
}
const toPascal = (name: string) => name.replace(/(?:^|-)(\w)/g, (_, letter: string) => letter.toUpperCase());

/** Canlı örnek ve prop paneli. Seçilenler hem örneği hem altındaki kodu değiştirir. */
export function Playground({ part, ...stage }: Omit<StageProps, 'args' | 'children'> & { part: TypeApi }) {
  const { story } = stage;
  const [changes, setChanges] = useState<Args>({});
  const args = { ...story.args, ...changes };
  const props = story.fixed ? [] : editable(part.props, story.args);
  const set = (key: string, value: unknown) => setChanges((current) => ({ ...current, [key]: value }));
  const globals = useDocGlobals();
  const audience = story.audience ?? stage.audience ?? globals.audience;
  const code = toJsx(part.name, part.props, args, audience);
  return (
    <Stage {...stage} args={changes}>
      {props.length > 0 && (
        <div className="doc-play">
          <div className="doc-play__props">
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
              const pick = (next: string) => set(prop.name, next === '' ? undefined : prop.values!.includes(next) ? Number(next) : next);
              return options.length > 5 ? (
                <Select key={prop.name} label={prop.name} size="sm" options={options} value={String(value ?? '')} onChange={pick} />
              ) : (
                <SegmentedControl key={prop.name} label={prop.name} size="sm" options={options} value={String(value ?? '')} onChange={pick} />
              );
            })}
          </div>
          <div className="doc-play__code">
            <CodeText text={code} />
            <CopyButton text={code} />
          </div>
        </div>
      )}
    </Stage>
  );
}
