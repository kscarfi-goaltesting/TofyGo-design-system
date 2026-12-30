/* eslint-disable @typescript-eslint/no-unused-vars -- Parçalar tek betikte birleşir: buradakileri öbür dosyalar kullanır. */
// Figma'nın içinde çalışır. Her yükün başına eklenir.
const started = Date.now();
/** Çağrı süresi sınırlıdır: iş yarıda bırakılır, aynı çağrı kaldığı yerden sürer. */
const outOfTime = () => Date.now() - started > 22000;
const digest = (text) => {
  let a = 0x811c9dc5;
  let b = 0x1000193;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    a = Math.imul(a ^ c, 0x01000193);
    b = Math.imul(b ^ c, 0x5bd1e995);
    b ^= b >>> 13;
  }
  return (a >>> 0).toString(16).padStart(8, '0') + (b >>> 0).toString(16).padStart(8, '0');
};
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const hex = (value) => {
  const n = value.slice(1).match(/../g).map((x) => parseInt(x, 16) / 255);
  return { r: n[0], g: n[1], b: n[2], a: n[3] ?? 1 };
};
/** Yazının Figma'daki biçem adı. */
const fontOf = (family, weight) => ({ family, style: weight >= 700 ? 'Bold' : 'Regular' });
/** Sayfa adı Figma'da girintilidir (`  ↳ Button`); betikler yalın adla arar. */
const bare = (name) => name.replace(/^[\s↳]+/, '');
const pageOf = async (name) => {
  let page = figma.root.children.find((x) => x.type === 'PAGE' && bare(x.name) === name);
  if (!page) {
    page = figma.createPage();
    page.name = name;
  }
  // Düzleştirme ve ölçü yalnızca açık sayfada çalışır. Bir yük tek sayfada iş görür.
  await figma.setCurrentPageAsync(page);
  return page;
};
/** Adla değişken. Yoksa durur: bağsız değer yazılmaz. */
let variables;
const variable = async (name) => {
  variables ??= new Map((await figma.variables.getLocalVariablesAsync()).map((v) => [v.name, v]));
  const found = variables.get(name);
  if (!found) throw new Error(`değişken yok: ${name}`);
  return found;
};
/** Belgenin bölümleri: kapak ve sütunlara dizilmiş olanlar, Storybook'taki sırayla. */
const sectionsOf = (frame) => frame.children.flatMap((n) => (n.name === 'sutunlar' ? n.children.flatMap((column) => [...column.children]) : [n]));
/** Değişkenin açık moddaki rengi: takma ad zinciri sonuna kadar izlenir. */
const colorOf = async (v) => {
  const { valuesByMode } = v;
  const value = Object.values(valuesByMode)[0];
  return value.type === 'VARIABLE_ALIAS' ? colorOf(await figma.variables.getVariableByIdAsync(value.id)) : value;
};
// Bağlı boyanın yazılı rengi de doğru olsun: Figma kopyalarda bazen bağı değil yazılı rengi gösterir.
const paint = async (name) => {
  const v = await variable(name);
  const { r, g, b } = await colorOf(v);
  return figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r, g, b } }, 'color', v);
};
let textStyles;
const styled = async (node, name) => {
  textStyles ??= new Map((await figma.getLocalTextStylesAsync()).map((s) => [s.name, s]));
  const style = textStyles.get(name);
  if (!style) throw new Error(`yazı stili yok: ${name}`);
  await figma.loadFontAsync(style.fontName);
  await node.setTextStyleIdAsync(style.id);
};
/** `name` adlı çocuk; yoksa `make` ile kurulur. */
const childOf = (parent, name, make) => {
  let node = parent.children.find((x) => x.name === name);
  if (!node) {
    node = make();
    node.name = name;
    parent.appendChild(node);
  }
  return node;
};
