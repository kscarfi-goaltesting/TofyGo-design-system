/**
 * Öğenin görünüşünü hangi kural, hangi token'la veriyor? Tarayıcı bunu söylemez: `getComputedStyle` yalnızca sonucu verir.
 * Sayfadaki stil dosyaları okunur, öğeye uyan kurallar tarayıcının yaptığı gibi sıralanır, kazanan değerin içindeki
 * `var(--_height)` gibi ara duraklar `--ds-…` değişkenine kadar açılır.
 */

interface Sheet { selector: string; /** Öğede bulunması gereken sınıf: uymayan kurala hiç bakılmaz. */ name: string | undefined; pseudo: Pseudo; weight: number; order: number; when: ((element: Element) => boolean)[]; set: [property: string, value: string, important: boolean][] }
type Pseudo = '' | '::before' | '::after' | '::placeholder' | '::marker' | '::backdrop';

/** Ayracın parantez ve tırnak dışında kaldığı yerlerden böler. */
function split(text: string, mark: string): string[] {
  const parts = [''];
  let [depth, quote] = [0, ''];
  for (const letter of text) {
    if (quote) quote = letter === quote ? '' : quote;
    else if (letter === '"' || letter === "'") quote = letter;
    else if (letter === '(' || letter === '[') depth++;
    else if (letter === ')' || letter === ']') depth--;
    if (letter === mark && depth === 0 && !quote) parts.push('');
    else parts[parts.length - 1] += letter;
  }
  return parts.map((part) => part.trim()).filter(Boolean);
}

/** Seçicinin ağırlığı. `:where()` sıfırdır, `:is()`, `:not()` ve `:has()` içindekinin en ağırı kadardır. */
export function weigh(selector: string): number {
  let [left, sum] = [selector, 0];
  for (let match = /:(where|is|not|has)\(/.exec(left); match; match = /:(where|is|not|has)\(/.exec(left)) {
    const start = match.index + match[0].length;
    let [end, depth] = [start, 1];
    while (depth > 0 && end < left.length) depth += { '(': 1, ')': -1 }[left[end++]!] ?? 0;
    if (match[1] !== 'where') sum += Math.max(0, ...split(left.slice(start, end - 1), ',').map(weigh));
    left = `${left.slice(0, match.index)} ${left.slice(end)}`;
  }
  const count = (kind: RegExp) => (left.match(kind) ?? []).length;
  return sum + count(/#[\w-]+/g) * 10_000 + (count(/\.[\w-]+/g) + count(/\[[^\]]+\]/g) + count(/(?<!:):[\w-]+/g)) * 100 + count(/(?:^|[\s>+~])[a-z][\w-]*/gi) + count(/::[\w-]+/g);
}

/** Kap sorgusunu tarayıcıya soran bir yol yoktur: en yakın kabın boyuna bakılır. */
function fits(element: Element, query: string): boolean {
  const [, name, conditions = ''] = /^\s*([\w-]+(?=\s))?\s*(.*)$/s.exec(query)!;
  let box = element.parentElement;
  for (; box; box = box.parentElement) {
    const { containerType, containerName } = getComputedStyle(box);
    if (containerType !== 'normal' && (!name || containerName.split(' ').includes(name))) break;
  }
  if (!box) return false;
  const style = getComputedStyle(box);
  const room = { width: parseFloat(style.width), height: parseFloat(style.height) };
  if (style.boxSizing === 'border-box') {
    room.width -= parseFloat(style.paddingLeft) + parseFloat(style.paddingRight) + parseFloat(style.borderLeftWidth) + parseFloat(style.borderRightWidth);
    room.height -= parseFloat(style.paddingTop) + parseFloat(style.paddingBottom) + parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
  }
  const px = { px: 1, em: parseFloat(style.fontSize), rem: parseFloat(getComputedStyle(document.documentElement).fontSize) };
  const one = (text: string) => {
    const [, bound, axis, size, unit] = /\((min|max)-(width|height):\s*([\d.]+)(px|em|rem)\)/.exec(text) ?? [];
    if (!bound) return false;
    const limit = parseFloat(size!) * px[unit as 'px'];
    return bound === 'min' ? room[axis as 'width'] >= limit : room[axis as 'width'] <= limit;
  };
  return conditions.split(/\bor\b/).some((option) => option.split(/\band\b/).every(one));
}

let known: { count: number; rules: Sheet[] } | undefined;
/** Bileşen kuralları. Geliştirirken stil dosyası sonradan eklenebilir: sayısı değişince yeniden okunur. */
function rules(): Sheet[] {
  const count = [...document.styleSheets].reduce((sum, sheet) => sum + (open(sheet)?.length ?? 0), 0);
  if (known?.count === count) return known.rules;
  const found: Sheet[] = [];
  const walk = (list: CSSRuleList, when: Sheet['when'], parent: string) => {
    for (const rule of list) {
      if (rule instanceof CSSStyleRule) {
        const selector = parent ? rule.selectorText.replaceAll('&', `:is(${parent})`) : rule.selectorText;
        if (/ds-|data-(?:theme|audience|contrast)/.test(selector)) {
          const set = split(rule.style.cssText, ';').map((line): Sheet['set'][number] => {
            const at = line.indexOf(':');
            const value = line.slice(at + 1).trim();
            return [line.slice(0, at).trim(), value.replace(/\s*!important$/, ''), value.endsWith('!important')];
          });
          for (const one of split(selector, ',')) {
            const [, pseudo = ''] = /(::[\w-]+)$/.exec(one) ?? [];
            const own = one.slice(0, one.length - pseudo.length) || '*';
            const name = /\.([\w-]+)$/.exec(split(own, ' ').at(-1)!.replace(/[[:(].*$/s, ''))?.[1];
            found.push({ selector: own, name, pseudo: pseudo as Pseudo, weight: weigh(one), order: found.length, when, set });
          }
        }
        if (rule.cssRules?.length) walk(rule.cssRules, when, selector);
      } else if (rule instanceof CSSMediaRule) walk(rule.cssRules, [...when, () => matchMedia(rule.conditionText).matches], parent);
      else if (rule instanceof CSSSupportsRule) walk(rule.cssRules, [...when, () => CSS.supports(rule.conditionText)], parent);
      else if (rule instanceof CSSContainerRule) walk(rule.cssRules, [...when, (element) => fits(element, rule.conditionText)], parent);
      else if (rule instanceof CSSLayerBlockRule) walk(rule.cssRules, when, parent);
    }
  };
  for (const sheet of document.styleSheets) if (open(sheet)) walk(open(sheet)!, [], '');
  known = { count, rules: found };
  return found;
}
/** Başka adresten gelen stil dosyası okunamaz. */
function open(sheet: CSSStyleSheet): CSSRuleList | undefined {
  try {
    return sheet.cssRules;
  } catch {
    return undefined;
  }
}

const sides = ['block-start', 'inline-end', 'block-end', 'inline-start'];
const box = (kind: string) => ({
  [kind]: sides.map((side) => `${kind}-${side}`),
  [`${kind}-block`]: [`${kind}-block-start`, `${kind}-block-end`],
  [`${kind}-inline`]: [`${kind}-inline-start`, `${kind}-inline-end`],
});
/** Kısa yazımın dokunduğu özellikler. Kenarlığın dört yanı tek sayılır: çizimde ayrı ayrı gösterilmez. */
const wide: Record<string, string[]> = {
  ...box('padding'),
  ...box('margin'),
  gap: ['row-gap', 'column-gap'],
  background: ['background-color'],
  font: ['font-size', 'line-height', 'font-weight', 'font-family'],
  outline: ['outline'],
  inset: ['inset'],
  'border-start-start-radius': ['border-radius'],
  'border-end-start-radius': ['border-radius'],
  '-webkit-text-fill-color': ['color'],
};
for (const part of ['', '-color', '-width', '-block', '-inline', ...sides.map((side) => `-${side}`), ...sides.flatMap((side) => [`-${side}-color`, `-${side}-width`])]) wide[`border${part}`] = part.endsWith('color') ? ['border-color'] : part.endsWith('width') ? ['border-width'] : ['border-color', 'border-width'];

/** Birden çok değer alan kısa yazım: `padding: 8px 24px` dört yana üstten başlayıp dönerek dağılır. */
const listed = /^(?:padding|margin|gap)(?:-block|-inline)?$/;
function parts(property: string, value: string): string[] {
  if (!listed.test(property)) return [value];
  const [first = value, second = first, third = first, fourth = second] = split(value, ' ');
  return [first, second, third, fourth];
}

export interface Declared {
  value: string;
  /** Değerin içindeki `--ds-…` değişkenleri, yazıldıkları sırayla. */
  tokens: string[];
}
interface Won { value: string; element: Element; rank: number }

/** Öğeye uyan bütün bildirimler, kazananlarıyla. Özel değişkenler de içindedir. */
function winners(element: Element, pseudo: Pseudo): Map<string, Won> {
  const won = new Map<string, Won>();
  const put = (property: string, value: string, rank: number) => {
    const values = parts(property, value);
    for (const [index, name] of (wide[property] ?? [property]).entries()) if ((won.get(name)?.rank ?? -1) <= rank) won.set(name, { value: values[index] ?? value, element, rank });
  };
  for (const rule of rules()) {
    if (rule.pseudo !== pseudo || (rule.name && !element.classList.contains(rule.name)) || !element.matches(rule.selector) || !rule.when.every((ask) => ask(element))) continue;
    for (const [property, value, important] of rule.set) put(property, value, rule.weight * 100_000 + rule.order + (important ? 1e13 : 0));
  }
  if (!pseudo && element instanceof HTMLElement && element.getAttribute('style'))
    for (const line of split(element.style.cssText, ';')) put(line.slice(0, line.indexOf(':')).trim(), line.slice(line.indexOf(':') + 1).trim(), 1e12);
  return won;
}

/** Bir ölçüm boyunca aynı öğeye bir kez bakılır. */
export class Cascade {
  private readonly seen = new Map<Element, Map<Pseudo, Map<string, Won>>>();

  private of(element: Element, pseudo: Pseudo = ''): Map<string, Won> {
    const mine = this.seen.get(element) ?? new Map<Pseudo, Map<string, Won>>();
    this.seen.set(element, mine);
    const list = mine.get(pseudo) ?? winners(element, pseudo);
    mine.set(pseudo, list);
    return list;
  }

  /** Özel değişken miras kalır: öğenin kendisinde yoksa atalarına bakılır. */
  private variable(name: string, element: Element | null, pseudo: Pseudo): Won | undefined {
    for (let holder = element, part = pseudo; holder; part ? (part = '') : (holder = holder.parentElement)) {
      const found = this.of(holder, part).get(name);
      if (found) return found;
    }
    return undefined;
  }

  private tokens(value: string, element: Element, pseudo: Pseudo, deep = 0): string[] {
    const start = value.indexOf('var(');
    if (start < 0 || deep > 12) return [];
    let [end, open] = [start + 4, 1];
    while (open > 0 && end < value.length) open += { '(': 1, ')': -1 }[value[end++]!] ?? 0;
    const [name = '', ...spare] = split(value.slice(start + 4, end - 1), ',');
    const found = name.startsWith('--ds-') ? undefined : this.variable(name, element, pseudo);
    // Verilmemiş değişkenin yedeği geçerlidir: `var(--_tone, var(--ds-text-default))`.
    const mine = name.startsWith('--ds-') ? [name] : found ? this.tokens(found.value, found.element, found.element === element ? pseudo : '', deep + 1) : this.tokens(spare.join(','), element, pseudo, deep + 1);
    return [...mine, ...this.tokens(value.slice(end), element, pseudo, deep)];
  }

  /** Özelliğin kazanan değeri ve token'ları. Öğede yazılmamışsa `undefined`. */
  read(element: Element, property: string, pseudo: Pseudo = ''): Declared | undefined {
    const found = this.of(element, pseudo).get(property);
    return found && { value: found.value, tokens: [...new Set(this.tokens(found.value, element, pseudo))] };
  }

  /** Miras kalan özellik (yazı, yazı rengi) ilk yazıldığı atadan okunur. */
  inherited(element: Element, property: string): Declared | undefined {
    for (let holder: Element | null = element; holder; holder = holder.parentElement) {
      const found = this.read(holder, property);
      if (found && found.value !== 'inherit') return found;
    }
    return undefined;
  }

  /** Öğede token'la yazılmış bütün özellikler. */
  all(element: Element, pseudo: Pseudo = ''): [property: string, declared: Declared][] {
    return [...this.of(element, pseudo).keys()].filter((name) => !name.startsWith('--')).map((name): [string, Declared] => [name, this.read(element, name, pseudo)!]).filter(([, { tokens }]) => tokens.length > 0);
  }
}
