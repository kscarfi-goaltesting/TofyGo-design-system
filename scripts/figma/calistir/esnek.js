// Kümeleri dar kapta dener: %80 ende taşan parça "Fill" yapılır. İçeriği kadar olan kapta "Fill" yazı uzayınca yine büyür, dar kapta satıra kayar.
// Yazısı olmayan parça (logo, ikon, damga) esnemez. Doğal boydaki görünüm değişirse geri alınır ve `kept` listesine yazılır.
// Gizli parça da sırayı tutar: kopyada bulunan yer bileşende aynı yerdir.
figma.skipInvisibleInstanceChildren = false;
const temp = await figma.getNodeByIdAsync('1:2');
await temp.loadAsync();
const key0 = digest(JSON.stringify(data));
let mark = temp.children.find((n) => n.name.startsWith(`ilerleme.esnek.${key0}.`));
let [index, done] = mark ? mark.name.split('.').slice(-2).map(Number) : [0, 0];
if (!mark) {
  mark = figma.createFrame();
  temp.appendChild(mark);
}
const save = () => (mark.name = `ilerleme.esnek.${key0}.${index}.${done}`);
save();
const report = { errors: [], fixed: {}, kept: {} };
const at = (root, path) => path.reduce((n, i) => n?.children?.[i], root);
const spots = (c) => c.findAll((x) => x.visible && 'layoutSizingHorizontal' in x).map((x) => [x.absoluteTransform[0][2], x.absoluteTransform[1][2], x.height, x.type === 'TEXT' && x.textAlignHorizontal === 'LEFT' ? 0 : x.fills?.length || x.strokes?.length ? x.width : 0]);
const alike = (a, b) => a.length === b.length && a.every((spot, i) => spot.every((x, k) => Math.abs(x - b[i][k]) < 1));
// Zemini ya da çizgisi olan kutu (düğme, ray, harf taşı) geniş kapta uzamasın diye esnemez.
const painted = (n) => [n, ...(n.children ?? [])].some((x) => x.type !== 'TEXT' && (x === n || x.layoutPositioning === 'ABSOLUTE') && (x.fills?.length || x.strokes?.length));
const spilled = (inst, skip) => {
  const right = inst.absoluteTransform[0][2] + inst.width;
  const look = (n, path) => {
    for (const [i, kid] of (n.children ?? []).entries()) {
      if (!kid.visible || kid.type === 'VECTOR' || kid.layoutPositioning === 'ABSOLUTE') continue;
      const own = [...path, i];
      if (n.layoutMode !== 'NONE' && kid.layoutSizingHorizontal !== 'FILL' && kid.type !== 'INSTANCE' && !painted(kid) && !skip.has(own.join()) && kid.absoluteTransform[0][2] + kid.width > right + 2 && kid.findAll && kid.findOne((x) => x.type === 'TEXT' && x.visible)) return own;
      if (n.layoutMode !== 'NONE' && kid.type === 'TEXT' && kid.layoutSizingHorizontal !== 'FILL' && !skip.has(own.join()) && kid.absoluteTransform[0][2] + kid.width > right + 2) return own;
      const deep = kid.type === 'INSTANCE' ? undefined : look(kid, own);
      if (deep) return deep;
    }
    return undefined;
  };
  return look(inst, []);
};
const tally = (list, name, key) => ((list[name] ??= {})[key] = (list[name][key] ?? 0) + 1);
for (; index < data.sets.length; index++, done = 0) {
  const set = await figma.getNodeByIdAsync(data.sets[index]);
  let page = set;
  while (page.type !== 'PAGE') page = page.parent;
  await page.loadAsync();
  const all = set.type === 'COMPONENT_SET' ? set.children : [set];
  for (; done < all.length; done++) {
    if (outOfTime()) return save(), { ...report, index, of: data.sets.length, done: false };
    const c = all[done];
    // Tek çocuğu kapatılınca boşalan satır onunla birlikte kapanır, yoksa boş yer kaplar.
    for (const row of c.findAll((x) => x.name === 'foot' && x.type === 'FRAME' && x.children.length === 1 && !x.id.startsWith('I'))) {
      const visible = row.children[0].componentPropertyReferences?.visible;
      if (visible && !row.componentPropertyReferences?.visible) row.componentPropertyReferences = { ...(row.componentPropertyReferences ?? {}), visible };
    }
    if (c.layoutMode === 'NONE' || c.width < 80) continue;
    const skip = new Set();
    for (let turn = 0; turn < 12; turn++) {
      const inst = c.createInstance();
      temp.appendChild(inst);
      inst.layoutSizingHorizontal = 'FIXED';
      inst.resize(c.width * 0.8, inst.height);
      const hit = spilled(inst, skip);
      inst.remove();
      if (!hit) break;
      const kid = at(c, hit);
      const key = `${kid.parent === c ? '*' : kid.parent.name}/${kid.name}`;
      const [mode, width, auto] = [kid.layoutSizingHorizontal, kid.width, kid.textAutoResize];
      const before = spots(c);
      try {
        if (kid.type === 'TEXT') {
          await figma.loadFontAsync(kid.fontName);
          if (auto === 'WIDTH_AND_HEIGHT') kid.textAutoResize = 'HEIGHT';
        }
        kid.layoutSizingHorizontal = 'FILL';
        if (!alike(before, spots(c))) throw new Error('görünüm');
        tally(report.fixed, set.name, key);
      } catch {
        if (auto) kid.textAutoResize = auto;
        kid.layoutSizingHorizontal = mode;
        if (mode === 'FIXED') kid.resize(width, kid.height);
        if (!alike(before, spots(c))) report.errors.push(`geri dönmedi: ${set.name} ${c.name} ${key}`);
        skip.add(hit.join());
        tally(report.kept, set.name, key);
      }
    }
  }
}
mark.remove();
return { ...report, id: 'esnek' };
