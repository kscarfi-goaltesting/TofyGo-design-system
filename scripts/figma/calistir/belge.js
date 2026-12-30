// Bir bileşenin belge sayfasını, Dev Mode notlarını ve varyant açıklamalarını yazar. Bütün metin ve ağaç hazır gelir.
const { name, page: pageName, sections, notes, screens = [] } = data;
const report = { name, built: [], hashes: {}, errors: [] };
const temp = (figma.root.children.find((x) => x.name === 'yük (geçici)') ?? Object.assign(figma.createPage(), { name: 'yük (geçici)' }));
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
if (!data.measure) frame.fills = [await paintOf('surface/canvas')];
frame.counterAxisAlignItems = 'CENTER';
frame.setBoundVariable('itemSpacing', await variable('space/md'));
frame.setBoundVariable('paddingBottom', await variable('space/xl'));
/** Bölümün metni, örnekler ve bileşen kopyaları hariç. Boşluk sayılmaz: satırlar başka yerden bölünür. */
const textOf = (node) => (node.name.startsWith('ornek') || node.type === 'INSTANCE' ? '' : node.type === 'TEXT' ? node.characters : 'children' in node ? node.children.map(textOf).join('') : '');
/** Örneğin her katmanı Figma'da ölçülür: yeri ya da boyu kaynaktan 3 pikselden çok ayrılan yazılır. */
report.moved = [];
const measure = (node, t, path = t.n, top = [node.absoluteTransform[0][2] - t.b[0], node.absoluteTransform[1][2] - t.b[1]]) => {
  const own = [node.absoluteTransform[0][2] - top[0], node.absoluteTransform[1][2] - top[1], node.width, node.height];
  const off = t.turn || t.t === 'T' ? [] : own.map((x, i) => Math.round((x - t.b[i]) * 10) / 10);
  // Üstteki kaydıysa içindekiler yeniden sayılmaz.
  if (off.some((x) => Math.abs(x) > 3)) return void report.moved.push(`${data.measure ? `${node.id} ` : ''}${path.replace('ornek-cizim/', '')} ${off.join(' ')}`);
  if (t.t === 'C') for (const [n, kid] of data.measure ? [] : inSlots(node, t)) measure(n, kid, `${path}/${kid.n}`, top);
  if (node.type !== 'INSTANCE') (t.k ?? []).forEach((kid, i) => node.children[i] && measure(node.children[i], kid, `${path}/${kid.n}`, top));
};
const samples = async (node, t) => {
  if (t.sample) {
    if (!data.measure) {
      await place(node, t);
      // İkinci tur: içi oturan kutunun yaslandığı kap ilk turda büyümüş olabilir.
      for (let turn = 0; turn < 2; turn++) await settle(node, t);
    }
    if (!t.clip) measure(node, { ...t, b: t.b });
    else (t.k ?? []).forEach((kid, i) => measure(node.children[i], kid, kid.n, [node.absoluteTransform[0][2] - t.b[0], node.absoluteTransform[1][2] - t.b[1]]));
    return;
  }
  for (const [i, kid] of (t.k ?? []).entries()) await samples(node.children[i], kid);
};
if (data.measure) {
  // Yalnızca ölçüm: var olan sayfa okunur, hiçbir şey değişmez.
  const before = report.moved;
  for (const { tree } of sections) { const node = sectionsOf(frame).find((n) => n.name === tree.n); if (node) await samples(node, tree); else report.errors.push(`yok: ${tree.n}`); }
  mark.remove();
  return { id: frame.id, errors: before.length || report.errors.length ? [...report.errors, `kayan ${before.length}: ${[...new Map(before.map((x) => [x.split(' ').slice(1).join(' '), x])).values()].slice(0, data.measure).join(' | ')}`] : [] };
}
// Sütunlara dizilmiş belge önce tek kâğıda döner; bölümler yazılınca `duzen.ts` yeniden dizer.
const spreadRow = frame.children.find((n) => n.name === 'sutunlar');
if (spreadRow) {
  for (const node of sectionsOf(frame)) frame.appendChild(node);
  spreadRow.remove();
  frame.resize(1200, frame.height);
  frame.layoutSizingHorizontal = 'FIXED';
  frame.layoutSizingVertical = 'HUG';
}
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
  row.setBoundVariable('itemSpacing', await variable('space/2xl'));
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
if (report.moved.length) report.errors.push(`kayan ${report.moved.length}: ${report.moved.slice(0, 4).join(' | ')}`);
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
