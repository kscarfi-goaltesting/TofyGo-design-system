// Bir bileşenin belge sayfasını, Dev Mode notlarını ve varyant açıklamalarını yazar. Bütün metin ve ağaç hazır gelir.
const { name, page: pageName, sections, notes, screens = [] } = data;
const report = { name, built: [], hashes: {}, errors: [] };
const temp = await figma.getNodeByIdAsync('1:2');
await temp.loadAsync();
const run = digest(JSON.stringify(data));
let mark = temp.children.find((n) => n.name.startsWith(`ilerleme.belge-${name}.${run}.`));
let index = mark ? Number(mark.name.split('.').at(-1)) : 0;
if (!mark) {
  mark = figma.createFrame();
  temp.appendChild(mark);
}
const save = () => (mark.name = `ilerleme.belge-${name}.${run}.${index}`);
save();
const page = await pageOf(pageName);
const frame = childOf(page, 'belge', () => {
  const box = figma.createAutoLayout('VERTICAL');
  box.resize(1200, 100);
  box.layoutSizingHorizontal = 'FIXED';
  box.layoutSizingVertical = 'HUG';
  // Sayfada başka iş varsa belge onun soluna konur.
  const others = page.children.filter((n) => n !== box);
  box.x = others.length ? Math.min(...others.map((n) => n.x)) - 1400 : 0;
  box.y = others.length ? Math.min(...others.map((n) => n.y)) : 0;
  return box;
});
frame.fills = [await paintOf('surface/canvas')];
frame.counterAxisAlignItems = 'CENTER';
frame.setBoundVariable('itemSpacing', await variable('space/md'));
frame.setBoundVariable('paddingBottom', await variable('space/xl'));
/** Bölümün metni, örnekler ve bileşen kopyaları hariç. Boşluk sayılmaz: satırlar başka yerden bölünür. */
const textOf = (node) => (node.name.startsWith('ornek') || node.type === 'INSTANCE' ? '' : node.type === 'TEXT' ? node.characters : 'children' in node ? node.children.map(textOf).join('') : '');
const samples = async (node, t) => {
  if (t.sample) await place(node, t);
  for (const [i, kid] of (t.k ?? []).entries()) await samples(node.children[i], kid);
};
for (; index < sections.length; index++) {
  if (outOfTime()) return save(), { ...report, index, of: sections.length, done: false };
  const { tree } = sections[index];
  for (const old of frame.children.filter((n) => n.name === tree.n)) old.remove();
  const node = await build(tree, frame, frame);
  frame.insertChild(Math.min(index, frame.children.length - 1), node);
  await samples(node, tree);
  report.built.push(`${tree.n} ${Math.round(node.height)}`);
}
// Örnek ekranlar belgenin sağında, gerçek boyunda durur.
if (screens.length) {
  const row = childOf(page, 'ekranlar', () => {
    const box = figma.createAutoLayout('HORIZONTAL');
    box.fills = [];
    box.itemSpacing = 64;
    box.x = frame.x + 1400;
    box.y = frame.y;
    return box;
  });
  for (; index - sections.length < screens.length; index++) {
    if (outOfTime()) return save(), { ...report, index, of: sections.length + screens.length, done: false };
    const tree = screens[index - sections.length];
    for (const old of row.children.filter((n) => n.name === tree.n)) old.remove();
    const node = await build(tree, row, row);
    row.insertChild(Math.min(index - sections.length, row.children.length - 1), node);
    await samples(node, tree);
    report.built.push(`${tree.n} ${Math.round(node.height)}`);
  }
}
for (const node of frame.children) report.hashes[node.name] = digest(textOf(node).replace(/\s+/g, ''));
report.wrong = sections.filter(({ tree, hash }) => report.hashes[tree.n] !== hash).map(({ tree }) => tree.n);
report.hashes = Object.keys(report.hashes).length;
if (report.wrong.length) report.errors.push(`özet tutmuyor: ${report.wrong.join(', ')}`);
if (report.hashes !== sections.length) report.errors.push(`bölüm sayısı ${report.hashes}/${sections.length}`);
if (notes) {
  const owner = await figma.getNodeByIdAsync(notes.set);
  owner.annotations = notes.annotations;
  owner.descriptionMarkdown = notes.summary;
  owner.documentationLinks = [{ uri: notes.link }];
  const byName = new Map((owner.type === 'COMPONENT_SET' ? owner.children : []).map((c) => [c.name, c]));
  for (const [key, text] of Object.entries(notes.variants)) {
    const c = byName.get(key);
    if (!c) report.errors.push(`varyant yok: ${key}`);
    else if (c.descriptionMarkdown !== text) c.descriptionMarkdown = text;
  }
  report.notes = owner.annotations.map((a) => (a.labelMarkdown ?? '').length);
}
mark.remove();
return { ...report, id: frame.id, size: [frame.width, frame.height] };
