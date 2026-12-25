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

/** Figma değişkenleri: her eksen bir koleksiyon, her mod bir sütun. Takma adlar korunur. */
export function buildFigma(table: TokenTable): unknown {
  const kinds: Record<string, 'COLOR' | 'FLOAT' | 'STRING'> = { color: 'COLOR', dimension: 'FLOAT', number: 'FLOAT', duration: 'FLOAT', fontWeight: 'FLOAT', string: 'STRING', fontFamily: 'STRING' };
  const scalar = (t: TokenRecord, key: ModeKey): string | number => {
    const v = t.values[key];
    if (t.type === 'color') return hexOf(v as Parameters<typeof hexOf>[0]);
    if (t.type === 'dimension' || t.type === 'duration') return (v as { value: number }).value;
    if (t.type === 'fontFamily') return (v as string[])[0]!;
    return v as string | number;
  };
  const collection = (name: string, tokens: TokenRecord[], modes: { name: string; key: ModeKey }[]) => ({
    name,
    modes: modes.map((m) => m.name),
    variables: tokens
      .filter((t) => kinds[t.type])
      .map((t) => ({
        name: t.id.replace(/\./g, '/'),
        type: kinds[t.type],
        ...(t.description ? { description: t.description } : {}),
        values: Object.fromEntries(modes.map((m) => [m.name, t.alias[m.key] ? { alias: t.alias[m.key]!.replace(/\./g, '/') } : scalar(t, m.key)])),
      })),
  });
  const of = (layer: TokenRecord['layer'], dependsOn?: TokenRecord['dependsOn']) => table.tokens.filter((t) => t.layer === layer && (!dependsOn || t.dependsOn === dependsOn));
  const single = [{ name: 'Değer', key: 'light|child' as ModeKey }];
  const color = [
    { name: 'Açık', key: 'light|child' as ModeKey },
    { name: 'Koyu', key: 'dark|child' as ModeKey },
    { name: 'Açık, yüksek kontrast', key: 'light-high|child' as ModeKey },
    { name: 'Koyu, yüksek kontrast', key: 'dark-high|child' as ModeKey },
  ];
  const audience = [
    { name: 'Çocuk', key: 'light|child' as ModeKey },
    { name: 'Yetişkin', key: 'light|adult' as ModeKey },
  ];
  // Yazı stilleri Figma'da değişken değil stildir.
  const styles = table.tokens
    .filter((t) => t.type === 'typography' && t.layer === 'semantic')
    .flatMap((t) =>
      (t.dependsOn === 'audience' ? audience : single).map((m) => {
        const v = t.values[m.key] as Typography;
        return { name: `${t.id.slice(5).replace(/\./g, '/')}${t.dependsOn === 'audience' ? `/${m.name}` : ''}`, fontFamily: v.fontFamily[0], fontWeight: v.fontWeight, fontSize: v.fontSize.value, lineHeight: v.lineHeight, letterSpacing: v.letterSpacing.value };
      }),
    );
  return {
    $description: 'Figma değişken koleksiyonları. Kaynak packages/tokens/tokens; elle değiştirilmez.',
    collections: [
      collection('1 Ham', of('ref'), single),
      collection('2 Anlamsal renk', of('semantic', 'color'), color),
      collection('2 Anlamsal ölçü', of('semantic', 'none'), single),
      collection('2 Kitle', of('semantic', 'audience'), audience),
      collection('3 Bileşen', of('component'), single),
    ],
    textStyles: styles,
  };
}
