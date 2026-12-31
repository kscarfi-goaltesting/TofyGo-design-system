// Bir bileşenin varyant kümesini kurar. Ağaç hazır gelir; burada yalnızca Figma'nın dili konuşulur.
// Var olan varyantın kimliği korunur, içi yenilenir. Yarıda kalırsa geçici sayfadaki işaretten sürer.
const { name, variants, props, columns } = data;
const report = { name, made: 0, wired: 0, errors: [], off: [] };
const temp = (figma.root.children.find((x) => x.name === 'yük (geçici)') ?? Object.assign(figma.createPage(), { name: 'yük (geçici)' }));
await temp.loadAsync();
const run = digest(JSON.stringify(data));
let mark = temp.children.find((n) => n.name.startsWith(`ilerleme.${name}.${run}.`));
if (!mark) {
  mark = figma.createFrame();
  temp.appendChild(mark);
  // Büyük kümede var olanı yenilemek yeniden kurmaktan çok yavaştır. Küme yayımlandıktan sonra `keep` verilir, kimlikler korunur.
  const before = data.keep ? undefined : (await pageOf(data.page)).findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] }).find((n) => n.name === name && n.parent.type !== 'COMPONENT_SET');
  if (before && (before.type === 'COMPONENT' || before.children.every((c) => variants.some((v) => v.key === c.name)))) before.remove();
}
let [step, index] = mark.name.startsWith('ilerleme.') ? mark.name.split('.').slice(3).map(Number) : [0, 0];
const save = () => (mark.name = `ilerleme.${name}.${run}.${step}.${index}`);
save();
const brief = () => ({ ...report, off: report.off.slice(0, 12), offCount: report.off.length });
const pause = () => (save(), { ...brief(), step, index, of: variants.length, done: false });

const page = await pageOf(data.page);
/** Kutu, sıra ve parça aynıysa ağaç kopyalanabilir. */
const shape = (t) => `${t.t}${t.n}${t.of ?? ''}${t.prop ?? ''}${t.abs ? 'a' : ''}${(t.over ?? []).map((x) => x.n + x.i).join()}(${(t.k ?? []).map(shape).join()})`;
const slotted = (t) => t.t === 'S' || (t.k ?? []).some(slotted);
const distance = (t, o) => Object.keys({ ...t, ...o }).filter((key) => key !== 'k' && key !== 'b' && !eq(t[key], o[key])).length + (t.k ?? []).reduce((sum, kid, i) => sum + distance(kid, o.k[i]), 0);

// 1. Varyantlar
set = page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] }).find((n) => n.name === name && n.parent.type !== 'COMPONENT_SET');
const single = variants.length === 1;
if (step === 0) {
  const known = new Map(set?.type === 'COMPONENT_SET' ? set.children.map((c) => [c.name, c]) : []);
  const samples = new Map();
  const remember = (c, tree) => samples.set(shape(tree), [...(samples.get(shape(tree)) ?? []), { c, tree }].slice(-60));
  for (const { key, tree } of variants.slice(0, index)) remember(single ? set : known.get(key), tree);
  const keys = {};
  for (; index < variants.length; index++) {
    if (outOfTime()) return pause();
    const { key, tree } = variants[index];
    let c = single ? set : known.get(key);
    const [near] = (samples.get(shape(tree)) ?? []).map((x) => ({ ...x, far: distance(tree, x.tree) })).sort((a, b) => a.far - b.far);
    // Slotlu varyantta her slot kümede özellik açıp kapatır: kopyalamak yeniden kurmaktan hızlıdır.
    // Yayımlanmış kümede (`keep`) varyant silinmez: silinenin yerine geçen ikizin kimliği başkadır, kullanan tasarımlar kopar.
    const old = near && c && !single && !data.keep && slotted(tree) ? c : undefined;
    const fresh = !c || !!old;
    if (old) old.remove();
    if (fresh && near) {
      c = near.c.clone();
      await patch(c, tree, near.tree, true);
    } else {
      if (!c) {
        c = figma.createComponent();
        c.name = single ? name : key;
        // Slot ve özellik bağı kümenin içinde kurulur.
        if (set) set.appendChild(c);
      }
      for (const old of [...c.children]) old.remove();
      await dress(c, tree, undefined, true);
      for (const kid of tree.k ?? []) await build(kid, c, c);
    }
    c.name = single ? name : key;
    if (!set) {
      if (single) {
        page.appendChild(c);
        set = c;
      } else {
        set = figma.combineAsVariants([c], page);
        set.name = name;
        set.fills = [];
      }
      set.x = 1400;
    } else if (c.parent !== set && c !== set) set.appendChild(c);
    if (tree.sh !== 'HUG' && !tree.w?.[1]) c.resize(tree.b[2], c.height);
    if (tree.sv === 'FIXED' && !tree.h?.[1]) c.resize(c.width, tree.b[3]);
    // Akışın dışındakiler kökün son boyuna göre yerleşir.
    const all = pairs(c, tree);
    // Kopyalanan yuva kümedeki özelliğe yeniden bağlanana kadar düz çerçevedir.
    for (const [node, t] of all) if (t.t === 'S' && !node.componentPropertyReferences?.slotContentId) node.componentPropertyReferences = { ...node.componentPropertyReferences, slotContentId: keyOf(t.of) };
    // Kopyada seçmeli parça gizli gelir; ölçü onunla birlikte alınır.
    for (const [node, t] of all) {
      if (t.t === 'S' && node.parent !== c && !node.parent.visible) node.parent.visible = true;
      if ((t.prop || t.only) && !node.visible) node.visible = true;
      if (t.prop || t.only) for (let p = node.parent; p !== c; p = p.parent) if (!p.visible) p.visible = true;
    }
    await place(c, tree);
    for (const [node, t] of all) if (t.ratio && node.layoutSizingHorizontal === 'FILL' && node.layoutSizingVertical === 'FIXED' && !node.targetAspectRatio) {
      const [w, h] = [node.width, node.height];
      node.layoutSizingHorizontal = 'FIXED';
      node.resize(w, h);
      node.lockAspectRatio();
      node.layoutSizingHorizontal = 'FILL';
    }
    // Görünmeyen parça küçülmüş ya da dönmüş bekler: ölçüsü karşılaştırılmaz.
    const unseen = new Set();
    const veil = (t, on) => {
      const off = on || t.op?.[0] === 0;
      if (off) unseen.add(t);
      t.k?.forEach((kid) => veil(kid, off));
    };
    veil(tree, false);
    for (const [node, t] of all) {
      if (unseen.has(t)) continue;
      const d = [node.width - t.b[2], node.height - t.b[3]];
      // Figma yazının boyunu tam piksele yuvarlar: 23,4 olan satır 24 olur.
      const rows = t.t === 'T' ? 1 : 'findAllWithCriteria' in node ? node.findAllWithCriteria({ types: ['TEXT'] }).length : 0;
      if (Math.abs(d[0]) > 1.05 || Math.abs(d[1]) > Math.max(1.05, 0.65 * rows)) report.off.push(`${index} ${t.n} ${d.map((x) => x.toFixed(1)).join(' × ')}`);
    }
    // Önce ölçü karşılaştırıldı, şimdi seçmeli parça gizlenir.
    for (const [node, t] of all)
      if (t.t === 'S' && props[t.of]?.optional) {
        keys[`${t.of}?`] ??= keyOf(`${t.of}?`) ?? set.addComponentProperty(`${t.of}?`, 'BOOLEAN', !!props[t.of].on);
        node.parent.componentPropertyReferences = { visible: keys[`${t.of}?`] };
      }
    // Seçmeli prop'la gelen parça bütünüyle ona bağlanır: ikonu, yazısı ve kutusu birlikte.
    const tied = new Set();
    for (const [node, t] of all) {
      if (!t.only || !props[t.only]?.optional || t.t === 'S' || node === c) continue;
      const shown = (keys[`${t.only}?`] ??= keyOf(`${t.only}?`) ?? set.addComponentProperty(`${t.only}?`, 'BOOLEAN', !!props[t.only].on));
      const box = node.parent !== c && node.parent.children.length === 1 ? node.parent : node;
      box.componentPropertyReferences = { ...box.componentPropertyReferences, visible: shown };
      tied.add(t.only);
    }
    for (const [node, t] of all) {
      const kind = t.prop && props[t.prop];
      if (!kind) continue;
      const own = {};
      if (kind.type === 'TEXT') {
        keys[t.prop] ??= keyOf(t.prop) ?? set.addComponentProperty(t.prop, 'TEXT', kind.value);
        own.characters = keys[t.prop];
      } else {
        // Aynı ad seçenek ekseniyse (Chip `icon`) değiştirici ayrı adla durur.
        const swap = keyOf(t.prop) === t.prop ? `${t.prop} (seç)` : t.prop;
        keys[t.prop] ??= keyOf(swap) ?? set.addComponentProperty(swap, 'INSTANCE_SWAP', (kind.type === 'ART' ? arts : icons)[kind.value]);
        own.mainComponent = keys[t.prop];
      }
      if (node.componentPropertyReferences?.visible) own.visible = node.componentPropertyReferences.visible;
      if (kind.optional && !tied.has(t.prop)) {
        const shown = (keys[`${t.prop}?`] ??= keyOf(`${t.prop}?`) ?? set.addComponentProperty(`${t.prop}?`, 'BOOLEAN', !!kind.on));
        // Kutusunda tek başına duran parça kutusuyla birlikte gizlenir.
        let box = node;
        while (box.parent !== c && box.parent.children.length === 1) box = box.parent;
        if (box !== node) box.componentPropertyReferences = { visible: shown };
        else own.visible = shown;
      }
      node.componentPropertyReferences = own;
    }
    // Seçmeli parça gizlenince kap küçülür: gerilen parça ters dönmüş ya da kaymış olabilir.
    upright(c, tree);
    remember(c, tree);
    report.made++;
  }
  step = 1;
  index = 0;
}
// 2. Dizilim: satırlar görünüm, sütunlar durum
if (step === 1) {
  if (!single) {
    const wide = Math.max(...set.children.map((c) => c.width)) + 32;
    const rows = Math.ceil(variants.length / columns);
    const byKey = new Map(set.children.map((c) => [c.name, c]));
    let y = 32;
    for (let r = 0; r < rows; r++) {
      const row = variants.slice(r * columns, (r + 1) * columns).map((v) => byKey.get(v.key));
      row.forEach((c, i) => {
        c.x = 32 + i * wide;
        c.y = y;
      });
      y += Math.max(...row.map((c) => c.height)) + 24;
    }
    set.resize(32 + columns * wide, y + 8);
    const extra = set.children.filter((c) => !variants.some((v) => v.key === c.name)).map((c) => c.name);
    if (extra.length) report.extra = extra;
  }
  step = 2;
  index = 0;
}
// 3. Durumlar arası geçişler
if (step === 2) {
  const byKey = new Map((single ? [set] : set.children).map((c) => [c.name, c]));
  for (; index < variants.length; index++) {
    if (outOfTime()) return pause();
    const { key, wires = [] } = variants[index];
    const c = byKey.get(key);
    if (!c || !wires.length) continue;
    const before = await c.getInteractionsAsync();
    const same = before.length === wires.length && wires.every((w, i) => before[i].trigger.type === w.trigger.type && before[i].actions[0]?.destinationId === byKey.get(w.to).id && before[i].actions[0]?.transition?.duration === w.duration);
    if (same) continue;
    for (const old of before) await c.removeInteractionAsync({ interactionId: old.id }).catch(() => {}); // Hedefi silinen bağlantı kendiliğinden gitmiştir.
    for (const { trigger, to, duration, ease } of wires)
      await c.createInteractionAsync({ trigger, actions: [{ type: 'CHANGE_TO', destinationId: byKey.get(to).id, transition: { type: 'SMART_ANIMATE', duration, easing: { type: 'CUSTOM_CUBIC_BEZIER', easingFunctionCubicBezier: { x1: ease[0], y1: ease[1], x2: ease[2], y2: ease[3] } } } }] });
    report.wired += wires.length;
  }
}
// 4. Hiçbir katmana bağlı olmayan özellik kalmaz: Figma böyle bileşeni yayımlamaz ("Unused properties", "Conflicting property names").
const idle = new Set(Object.entries(definitions()).filter(([, each]) => each.type !== 'VARIANT').map(([key]) => key));
for (const node of set.findAll((each) => !!each.componentPropertyReferences)) for (const key of Object.values(node.componentPropertyReferences)) idle.delete(key);
for (const key of idle) set.deleteComponentProperty(key);
mark.remove();
return { ...brief(), id: set.id, page: page.id, variants: single ? 1 : set.children.length, size: [set.width, set.height], props: Object.entries(definitions()).map(([k, v]) => `${k}:${v.type}`) };
