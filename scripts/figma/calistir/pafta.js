/* eslint-disable @typescript-eslint/no-unused-vars -- `duzen.js` ve `dizin.js` kullanır, parçalar tek betikte birleşir. */
// Pafta: başlığı, gövdesi ve altlığı olan kâğıt. Bütün sayfaların ortak kalıbı.
const tidy = (node) => Object.assign(node, { fills: [], clipsContent: false });
const stack = (name, direction, gap, parent) => {
  const box = tidy(figma.createAutoLayout(direction));
  box.name = name;
  parent.appendChild(box);
  return box;
};
const pad = async (box, y, x = y) => {
  for (const [side, id] of [['paddingTop', y], ['paddingBottom', y], ['paddingLeft', x], ['paddingRight', x]]) if (id) box.setBoundVariable(side, await variable(id));
};
const gap = async (box, id) => box.setBoundVariable('itemSpacing', await variable(id));
const round = async (box, id) => {
  for (const corner of ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius']) box.setBoundVariable(corner, await variable(id));
};
const words = async (parent, text, style, fill = 'text/default') => {
  const node = figma.createText();
  await styled(node, style);
  node.characters = text;
  node.fills = [await paint(fill)];
  node.name = 'metin';
  parent.appendChild(node);
  return node;
};
const wrapped = (node) => {
  node.textAutoResize = 'HEIGHT';
  node.layoutSizingHorizontal = 'FILL';
};

// Başlık ve altlık bütün sayfalarda aynı bileşenin kopyasıdır: biri değişince hepsi değişir. Alt çizgiyle başlayan bileşen yayımlanmaz.
const helpers = figma.root.children.find((x) => x.name.endsWith('Belge parçaları'));
await helpers.loadAsync();
const heading = helpers.findOne((n) => n.type === 'COMPONENT' && n.name === '_belge/başlık');
const footing = helpers.findOne((n) => n.type === 'COMPONENT' && n.name === '_belge/altlık');
const chip = helpers.findOne((n) => n.type === 'COMPONENT' && n.name === '_belge/etiket');
const props = (node, values) => node.setProperties(Object.fromEntries(Object.keys(node.componentProperties).flatMap((key) => (key.split('#')[0] in values ? [[key, values[key.split('#')[0]]]] : []))));
const head = async (sheet, group, title, text) => {
  const node = heading.createInstance();
  sheet.appendChild(node);
  node.layoutSizingHorizontal = 'FILL';
  props(node, { üst: group, başlık: title, metin: text });
};
const foot = (sheet, text) => {
  const node = footing.createInstance();
  sheet.appendChild(node);
  node.layoutSizingHorizontal = 'FILL';
  props(node, { metin: text });
};
const sheetOf = async (page, name, least) => {
  const sheet = tidy(figma.createAutoLayout('VERTICAL'));
  sheet.name = name;
  page.appendChild(sheet);
  sheet.fills = [await paint('surface/raised')];
  await pad(sheet, 'space/2xl');
  await gap(sheet, 'space/xl');
  await round(sheet, 'radius/card');
  sheet.minWidth = least;
  return sheet;
};


/** İçi yuva olan parça tek başına görünmez: boş telefon çizilmez, örneği ekran sayfalarındadır. Yalnızca çizgi olan parça (Divider) görünür. */
const visible = (component) =>
  (Math.min(component.width, component.height) <= 8 && [component.fills, component.strokes].some((x) => Array.isArray(x) && x.length > 0)) ||
  !!component.findOne((n) => n.visible && (n.type === 'TEXT' || n.type === 'INSTANCE' || (['fills', 'strokes'].some((k) => Array.isArray(n[k]) && n[k].some((f) => f.visible !== false)))));
