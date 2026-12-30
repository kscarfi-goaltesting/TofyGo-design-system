// Kümeleri dar kapta dener: %80 ende taşan parça "Fill" yapılır. İçeriği kadar olan kapta "Fill" yazı uzayınca yine büyür, dar kapta satıra kayar.
// Alt alta duran ve kabını dolduran kutudaki yazı da "Fill" olur: uzun yazı satıra kayar.
// Yazısı olmayan parça (logo, ikon, damga) esnemez. Doğal boydaki görünüm değişirse geri alınır ve `kept` listesine yazılır.
// Gizli parça da sırayı tutar: kopyada bulunan yer bileşende aynı yerdir.
figma.skipInvisibleInstanceChildren = false;
const temp = (figma.root.children.find((x) => x.name === 'yük (geçici)') ?? Object.assign(figma.createPage(), { name: 'yük (geçici)' }));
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
/** Kabı ortalayan ya da sağa yaslayan parça "Fill" olunca geniş kapta sola kayar (düğme yazısı). Tek başına duran yazı ortalanarak esner, ikonla yan yana duran esnemez. */
const sway = (kid) => {
  const box = kid.parent;
  const side = box.layoutMode === 'VERTICAL' ? box.counterAxisAlignItems : box.primaryAxisAlignItems;
  if (side !== 'CENTER' && side !== 'MAX') return 'free';
  if (kid.type === 'TEXT') return side === 'CENTER' && (box.layoutMode === 'VERTICAL' || box.children.filter((x) => x.layoutPositioning !== 'ABSOLUTE').length === 1) ? 'center' : 'stay';
  return (kid.layoutMode === 'VERTICAL' ? kid.counterAxisAlignItems : kid.primaryAxisAlignItems) === side ? 'free' : 'stay';
};
/** Yerleşim bazen bayat ölçü verir: kök bir an sabitlenir, sonra yazıların boyu okunur. */
const texts = (c) => {
  if (c.layoutSizingHorizontal === 'HUG') {
    c.layoutSizingHorizontal = 'FIXED';
    c.layoutSizingHorizontal = 'HUG';
  }
  return c.findAll((x) => x.type === 'TEXT' && x.visible && !x.id.startsWith('I')).map((x) => x.height);
};
const tally = (list, name, key) => ((list[name] ??= {})[key] = (list[name][key] ?? 0) + 1);
for (; index < data.sets.length; index++, done = 0) {
  const set = await figma.getNodeByIdAsync(data.sets[index]);
  let page = set;
  while (page.type !== 'PAGE') page = page.parent;
  await page.loadAsync();
  const all = set.type === 'COMPONENT_SET' ? set.children : [set];
  // Kabına yaslanan kutunun boyu değişkene bağlıysa kap büyüyünce yerinde kalır (kartın odak halkası). Çizim taşıyan kutu oranını korur, ona dokunulmaz.
  if (!/^(SafeAreaScreen|CharacterStage|StampPress|AppOpening|Surface|Celebration|Image)$/.test(set.name)) {
    for (const n of set.findAllWithCriteria({ types: ['FRAME'] })) {
      if (n.id.startsWith('I') || n.layoutPositioning !== 'ABSOLUTE' || !n.constraints) continue;
      if (n.boundVariables?.width && n.constraints.horizontal === 'STRETCH') n.setBoundVariable('width', null);
      if (n.boundVariables?.height && n.constraints.vertical === 'STRETCH') n.setBoundVariable('height', null);
    }
  }
  for (; done < all.length; done++) {
    if (outOfTime()) return save(), { ...report, index, of: data.sets.length, done: false };
    const c = all[done];
    // Tek çocuğu kapatılınca boşalan satır onunla birlikte kapanır, yoksa boş yer kaplar.
    for (const row of c.findAll((x) => x.name === 'foot' && x.type === 'FRAME' && x.children.length === 1 && !x.id.startsWith('I'))) {
      const visible = row.children[0].componentPropertyReferences?.visible;
      if (visible && !row.componentPropertyReferences?.visible) row.componentPropertyReferences = { ...(row.componentPropertyReferences ?? {}), visible };
    }
    if (c.layoutMode === 'NONE' || c.width < 80) continue;
    // Bütün değişikliklerden sonra bir yazı bir satır artmışsa hâl eski enlerine döner: birbirini saran parçalar ezilmiştir.
    const [first, undo] = [texts(c), []];
    const lone = c.findAll((x) => x.type === 'TEXT' && !x.id.startsWith('I') && x.layoutPositioning !== 'ABSOLUTE' && x.layoutSizingHorizontal === 'HUG' && x.textAutoResize === 'WIDTH_AND_HEIGHT' && x.parent.layoutMode === 'VERTICAL' && x.parent.layoutSizingHorizontal !== 'HUG' && x.visible);
    for (const kid of lone) {
      const how = sway(kid);
      if (how === 'stay') continue;
      const before = spots(c);
      await figma.loadFontAsync(kid.fontName === figma.mixed ? kid.getRangeFontName(0, 1) : kid.fontName);
      kid.textAutoResize = 'HEIGHT';
      kid.layoutSizingHorizontal = 'FILL';
      if (how === 'center') kid.textAlignHorizontal = 'CENTER';
      const key = `${kid.parent.name}/${kid.name}`;
      if (how === 'center' || alike(before, spots(c))) {
        tally(report.fixed, set.name, key);
        undo.push([kid, 'HUG', 'WIDTH_AND_HEIGHT', kid.width]);
      } else {
        kid.textAutoResize = 'WIDTH_AND_HEIGHT';
        kid.layoutSizingHorizontal = 'HUG';
        tally(report.kept, set.name, key);
      }
    }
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
      const how = sway(kid);
      try {
        if (how === 'stay') throw new Error('ortalı');
        if (kid.type === 'TEXT') {
          await figma.loadFontAsync(kid.fontName);
          if (auto === 'WIDTH_AND_HEIGHT') kid.textAutoResize = 'HEIGHT';
        }
        kid.layoutSizingHorizontal = 'FILL';
        if (how === 'center') kid.textAlignHorizontal = 'CENTER';
        else if (!alike(before, spots(c))) throw new Error('görünüm');
        tally(report.fixed, set.name, key);
        undo.push([kid, mode, auto, width]);
      } catch {
        if (auto) kid.textAutoResize = auto;
        kid.layoutSizingHorizontal = mode;
        if (mode === 'FIXED') kid.resize(width, kid.height);
        if (!alike(before, spots(c))) report.errors.push(`geri dönmedi: ${set.name} ${c.name} ${key}`);
        skip.add(hit.join());
        tally(report.kept, set.name, key);
      }
    }
    const last = texts(c);
    // Bileşen doğru dururken kopyası ezilebilir: saran kökün içinde ona en veren parça kalmamıştır (Checkbox).
    const copy = c.createInstance();
    temp.appendChild(copy);
    const crushed = Math.abs(copy.width - c.width) > 1 || Math.abs(copy.height - c.height) > 1;
    copy.remove();
    if (undo.length && (crushed || first.some((h, i) => last[i] > h + 6))) {
      for (const [kid, mode, auto, width] of undo.reverse()) {
        if (auto) kid.textAutoResize = auto;
        kid.layoutSizingHorizontal = mode;
        if (mode === 'FIXED') kid.resize(width, kid.height);
      }
      tally(report.kept, set.name, 'bütün hâl');
    }
  }
}
mark.remove();
return { ...report, id: 'esnek' };
