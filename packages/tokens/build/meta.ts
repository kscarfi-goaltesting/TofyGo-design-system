// Belge tabloları, denetim kuralları ve MCP sunucusu için tek liste. Figma için mod dosyaları.
import { audiences, colorModes, type ModeKey, type TokenRecord, type TokenTable } from './load.ts';
import { hexOf, inCss, type Transition, type Typography } from './css.ts';
import { cssName, jsPath } from './names.ts';

/** İnsan okusun diye kısa değer: `#1f6feb`, `56 px`, `280 ms flow`. */
export function display(token: TokenRecord, key: ModeKey, table: TokenTable): string {
  const v = token.values[key];
  switch (token.type) {
    case 'color':
      return hexOf(v as Parameters<typeof hexOf>[0]);
    case 'dimension':
      return `${(v as { value: number }).value} px`;
    case 'duration':
      return `${(v as { value: number }).value} ms`;
    case 'typography': {
      const t = v as Typography;
      return `${t.fontFamily[0]} ${t.fontWeight}, ${t.fontSize.value}/${t.lineHeight}`;
    }
    case 'transition': {
      const t = v as Transition;
      const curve = table.tokens.find((c) => c.id.startsWith('ease.') && JSON.stringify(c.values[key]) === JSON.stringify(t.timingFunction));
      return `${t.duration.value} ms ${curve?.id.slice(5) ?? t.timingFunction.join(' ')}${t.delay.value ? `, ${t.delay.value} ms sonra` : ''}`;
    }
    case 'cubicBezier':
    case 'fontFamily':
      return (v as (string | number)[]).join(', ');
    default:
      return String(v);
  }
}

export interface TokenMeta {
  id: string;
  type: string;
  layer: TokenRecord['layer'];
  file: string;
  description?: string;
  /** Yalnızca CSS'e yazılanlarda */
  css?: string;
  js: string;
  dependsOn: TokenRecord['dependsOn'];
  /** Moda bağlı değilse tek değer, bağlıysa mod adıyla değerler */
  value: string | Record<string, string>;
  /** Gösterdiği tokenlar, en yakından en uzağa (varsayılan modda) */
  chain: string[];
}

export function buildMeta(table: TokenTable): TokenMeta[] {
  return table.tokens.map((t) => {
    const chain: string[] = [];
    for (let next = t.alias['light|child']; next && !chain.includes(next); next = table.byId.get(next)?.alias['light|child']) chain.push(next);
    const value =
      t.dependsOn === 'color'
        ? Object.fromEntries(colorModes.map((m) => [m, display(t, `${m}|child`, table)]))
        : t.dependsOn === 'audience'
          ? Object.fromEntries(audiences.map((a) => [a, display(t, `light|${a}`, table)]))
          : display(t, 'light|child', table);
    return { id: t.id, type: t.type, layer: t.layer, file: t.file, ...(t.description ? { description: t.description } : {}), ...(inCss(t) ? { css: cssName(t.id) } : {}), js: jsPath(t.id).join('.'), dependsOn: t.dependsOn, value, chain };
  });
}

type FigmaKind = 'COLOR' | 'FLOAT' | 'STRING' | 'TIMING' | 'EASING';
export interface FigmaVariable {
  name: string;
  type: FigmaKind;
  description?: string;
  /** Hangi seçicide çıkar. Boşsa gizlidir. Süre ve eğride Figma kapsam kabul etmez, alan yazılmaz. */
  scopes?: string[];
  hidden?: true;
  code: { WEB: string; ANDROID: string; iOS: string };
  values: Record<string, unknown>;
}
export interface FigmaTextStyle {
  name: string;
  description: string;
  /** Bağlanan alan → değişkenin adı */
  bind: Record<'fontFamily' | 'fontSize' | 'fontWeight' | 'lineHeight' | 'letterSpacing', string>;
  /** Yazı tipini yüklemek için */
  font: { family: string; weight: number };
}
export interface FigmaFile {
  $description: string;
  collections: { name: string; modes: string[]; variables: FigmaVariable[] }[];
  textStyles: FigmaTextStyle[];
}

/** Anlamsal token hangi Figma seçicisinde çıkar? Boş liste: Figma'da bağlanacağı alan yok, yalnızca listede durur. */
function scopesOf(id: string, type: string): string[] {
  const group = id.split('.')[0]!;
  if (type === 'color') {
    if (group === 'text') return ['TEXT_FILL'];
    if (group === 'border') return ['STROKE_COLOR'];
    if (group === 'icon') return ['SHAPE_FILL'];
    return ['FRAME_FILL', 'SHAPE_FILL'];
  }
  const known: Record<string, string[]> = { space: ['GAP'], inner: ['GAP'], pill: ['GAP'], radius: ['CORNER_RADIUS'], size: ['WIDTH_HEIGHT'], breakpoint: ['WIDTH_HEIGHT'], 'line-width': ['STROKE_FLOAT'], opacity: ['OPACITY'] };
  return known[group] ?? [];
}

/**
 * Figma'ya giden değişkenler ve yazı stilleri (karar 0024). Takma adlar korunur: bileşen → anlamsal → ham.
 * Yalnızca açık ve koyu mod vardır. Yetişkinin değeri açıklamada yazar.
 * Figma'nın birimleri başkadır: süre saniye, saydamlık yüzde, satır aralığı piksel.
 */
export function buildFigma(table: TokenTable): FigmaFile {
  const kinds: Record<string, FigmaKind> = { color: 'COLOR', dimension: 'FLOAT', number: 'FLOAT', fontWeight: 'FLOAT', string: 'STRING', fontFamily: 'STRING', duration: 'TIMING', cubicBezier: 'EASING' };
  const slashed = (id: string) => id.replace(/\./g, '/');
  const round = (n: number) => +n.toFixed(4);
  /** Zincirin ucu ham saydamlıksa değer yüzdedir. */
  const isOpacity = (t: TokenRecord, key: ModeKey): boolean => {
    for (let at: TokenRecord | undefined = t; at; at = at.alias[key] ? table.byId.get(at.alias[key]) : undefined) if (/^(?:ref\.)?opacity\./.test(at.id)) return true;
    return false;
  };
  const scalar = (t: TokenRecord, key: ModeKey): unknown => {
    const v = t.values[key];
    if (t.type === 'color') return hexOf(v as Parameters<typeof hexOf>[0]);
    if (t.type === 'dimension') return (v as { value: number }).value;
    if (t.type === 'duration') return round((v as { value: number }).value / 1000);
    if (t.type === 'fontFamily') return (v as string[])[0]!;
    if (t.type === 'number' && isOpacity(t, key)) return round((v as number) * 100);
    return v;
  };
  const codeOf = (t: TokenRecord): FigmaVariable['code'] => {
    const js = `tokens.${jsPath(t.id).join('.')}`;
    const source = `{${t.id}}`;
    return t.layer === 'ref' ? { WEB: source, ANDROID: source, iOS: source } : { WEB: inCss(t) ? `var(${cssName(t.id)})` : js, ANDROID: js, iOS: js };
  };
  const child = 'light|child' as ModeKey;
  const adult = 'light|adult' as ModeKey;
  const single = [{ name: 'Değer', key: child }];
  const themes = [
    { name: 'Açık', key: child },
    { name: 'Koyu', key: 'dark|child' as ModeKey },
  ];
  const note = (...lines: (string | undefined)[]) => {
    const description = lines.filter(Boolean).join('\n');
    return description ? { description } : {};
  };
  const base = (t: TokenRecord, type: FigmaKind, scopes: string[], suffix = '') => ({
    name: `${slashed(t.id)}${suffix}`,
    type,
    ...(type === 'TIMING' || type === 'EASING' ? {} : { scopes: t.layer === 'semantic' ? scopes : [] }),
    ...(t.layer === 'semantic' ? {} : { hidden: true as const }),
    code: codeOf(t),
  });
  const simple = (t: TokenRecord, modes: typeof single): FigmaVariable => ({
    ...base(t, kinds[t.type]!, scopesOf(t.id, t.type)),
    ...note(t.description ?? (t.layer === 'component' ? `${t.id.split('.')[0]} bileşeninin değeri` : 'Ham değer'), t.dependsOn === 'audience' ? `Yetişkin: ${display(t, adult, table)}` : undefined),
    values: Object.fromEntries(modes.map((m) => [m.name, t.alias[m.key] ? { alias: slashed(t.alias[m.key]!) } : scalar(t, m.key)])),
  });
  const partOf = (t: TokenRecord, key: ModeKey, part: string, value: unknown) => ({ Değer: t.parts?.[key]?.[part] ? { alias: slashed(t.parts[key][part]) } : value });
  /** Hareket tek token'dır; Figma'da süre, gecikme ve eğri ayrı değişken olur. */
  const transition = (t: TokenRecord): FigmaVariable[] => {
    const v = t.values[child] as Transition;
    const about = `${t.description ?? ''} (${display(t, child, table)})`.trim();
    return [
      { ...base(t, 'TIMING', [], '/duration'), ...note(about), values: partOf(t, child, 'duration', round(v.duration.value / 1000)) },
      { ...base(t, 'TIMING', [], '/delay'), ...note(about), values: partOf(t, child, 'delay', round(v.delay.value / 1000)) },
      { ...base(t, 'EASING', [], '/ease'), ...note(about), values: partOf(t, child, 'timingFunction', v.timingFunction) },
    ];
  };
  /** Yazı token'ının kitle hâlleri: çocuk ve yetişkin aynıysa tek stil. */
  const typeSides = (t: TokenRecord) => (t.dependsOn === 'audience' ? [{ key: child, path: '/child', word: 'Çocuk' }, { key: adult, path: '/adult', word: 'Yetişkin' }] : [{ key: child, path: '', word: undefined }]);
  const typography = (t: TokenRecord): FigmaVariable[] =>
    typeSides(t).flatMap(({ key, path, word }) => {
      const v = t.values[key] as Typography;
      const about = [t.description, word].filter(Boolean).join('. ');
      const leading = round(v.fontSize.value * v.lineHeight);
      return [
        { ...base(t, 'STRING', ['FONT_FAMILY'], `${path}/family`), ...note(about), values: partOf(t, key, 'fontFamily', v.fontFamily[0]) },
        { ...base(t, 'FLOAT', ['FONT_SIZE'], `${path}/size`), ...note(about), values: partOf(t, key, 'fontSize', v.fontSize.value) },
        { ...base(t, 'FLOAT', ['FONT_WEIGHT'], `${path}/weight`), ...note(about), values: partOf(t, key, 'fontWeight', v.fontWeight) },
        // Oran değil piksel: Figma satır aralığı değişkenini piksel okur, takma ad oranı gösterirdi.
        { ...base(t, 'FLOAT', ['LINE_HEIGHT'], `${path}/line-height`), ...note(about, `Hesap: ${v.fontSize.value} × ${v.lineHeight}. Oran ${t.parts?.[key]?.lineHeight ?? ''} token’ındadır.`), values: { Değer: leading } },
        { ...base(t, 'FLOAT', ['LETTER_SPACING'], `${path}/letter-spacing`), ...note(about), values: partOf(t, key, 'letterSpacing', v.letterSpacing.value) },
      ];
    });
  const variablesOf = (tokens: TokenRecord[], modes = single) => tokens.flatMap((t) => (t.type === 'transition' ? transition(t) : t.type === 'typography' ? typography(t) : [simple(t, modes)]));
  const of = (layer: TokenRecord['layer'], wanted: (t: TokenRecord) => boolean = () => true) => table.tokens.filter((t) => t.layer === layer && wanted(t));
  const isMotion = ({ type }: TokenRecord) => ['duration', 'cubicBezier', 'transition'].includes(type);
  const collection = (name: string, variables: FigmaVariable[], modes = single) => ({ name, modes: modes.map((m) => m.name), variables });
  return {
    $description: 'Figma değişkenleri ve yazı stilleri. Kaynak packages/tokens/tokens; elle değiştirilmez.',
    collections: [
      collection('1 Ham', variablesOf(of('ref'))),
      collection('2 Renk', variablesOf(of('semantic', (t) => t.type === 'color'), themes), themes),
      collection('2 Ölçü', variablesOf(of('semantic', (t) => t.type !== 'color' && t.type !== 'typography' && !isMotion(t)))),
      collection('2 Hareket', variablesOf(of('semantic', isMotion))),
      collection('2 Yazı', variablesOf(of('semantic', (t) => t.type === 'typography'))),
      // Bileşenin yazı token'ı değişken değildir: gösterdiği anlamsal yazının stili kullanılır.
      collection('3 Bileşen', variablesOf(of('component', (t) => t.type !== 'typography'))),
    ],
    textStyles: of('semantic', (t) => t.type === 'typography').flatMap((t) =>
      typeSides(t).map(({ key, path, word }) => {
        const v = t.values[key] as Typography;
        const at = `${slashed(t.id)}${path}`;
        return {
          name: at.replace(/^type\//, ''),
          description: [t.description, word].filter(Boolean).join('. '),
          bind: { fontFamily: `${at}/family`, fontSize: `${at}/size`, fontWeight: `${at}/weight`, lineHeight: `${at}/line-height`, letterSpacing: `${at}/letter-spacing` },
          font: { family: v.fontFamily[0]!, weight: v.fontWeight },
        };
      }),
    ),
  };
}
