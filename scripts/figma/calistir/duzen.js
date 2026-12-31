// Bileşen sayfasını tasarımcı için dizer: etiketli varyant tablosu, özellik tablosu, açık ve koyu telefon örneği, sütunlara bölünmüş belge.
// Bileşenin kendisi değişmez: varyantların kimliği, bağı ve içi aynı kalır, yalnızca tuvaldeki yeri değişir. Yeniden çalışınca aynı sonuca varır.
const temp = figma.root.children.find((x) => x.name === 'yük (geçici)');
await temp.loadAsync();
const run = digest(JSON.stringify(data));
const mark = childOf(temp, `ilerleme.duzen.${run}`, () => figma.createFrame());
const out = [];
let at = mark.children.length ? Number(mark.children[0].name) : 0;
if (!mark.children.length) mark.appendChild(figma.createFrame());

const ranks = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'];
const states = ['default', 'hover', 'pressed', 'focus'];
/** Değerlerin sırası küçükten büyüğedir; `first` verilirse o başa gelir. */
const order = (options, first) => {
  const rank = options.every((x) => ranks.includes(x) || x === 'none') ? ['none', ...ranks] : options.every((x) => states.includes(x)) ? states : options.every((x) => x === 'true' || x === 'false') ? ['false', 'true'] : options.every((x) => /^\d+$/.test(x)) ? [...options].sort((a, b) => a - b) : options;
  return new Map((first === undefined ? rank : [first, ...rank.filter((x) => x !== first)]).map((x, i) => [x, i]));
};
const said = (axis, value) => (axis === 'state' ? value : value === 'true' ? axis : `${axis}: ${value}`);
const widthOf = (text) => Math.ceil(text.length * 7.8) + 8;

/** Kodun varsayılanı. Figma tuvale tablonun ilk satırının en solundaki varyantı koyar: tablo bu değerlerle başlar. */
function starts(set) {
  const code = data.defaults[set.name] ?? {}, built = set.children[0].variantProperties;
  const axes = Object.entries(set.componentPropertyDefinitions).filter(([, d]) => d.type === 'VARIANT');
  return Object.fromEntries(axes.map(([key, { variantOptions: all }]) => {
    if (all.includes(code[key])) return [key, code[key]];
    return [key, ['state', 'kap'].includes(key) || all.every((x) => /^(true|false|\d+)$/.test(x)) ? undefined : built[key]];
  }));
}

/** Satır ve sütun eksenlerini seçer: boş hücresi az, ekrana oturan tablo. */
function plan(set) {
  const wanted = starts(set);
  const definitions = Object.entries(set.componentPropertyDefinitions).filter(([, d]) => d.type === 'VARIANT' && d.variantOptions.length > 1);
  const orders = Object.fromEntries(definitions.map(([key, d]) => [key, order(d.variantOptions, wanted[key])]));
  const far = (c) => definitions.map(([key]) => orders[key].get(c.variantProperties[key]));
  const first = set.children.map((c) => ({ c, d: far(c) })).sort((a, b) => a.d.filter(Boolean).length - b.d.filter(Boolean).length || a.d.reduce((d, x, i) => d || x - b.d[i], 0))[0].c;
  const base = { ...first.variantProperties };
  // Halka hücreler arasındaki boşluğa sığar; daha uzağa taşan (Tofy, ipucu, dalga) hücreyi büyütür ki komşusuna binmesin.
  const cells = set.children.map((node) => {
    const [box, ink] = [node.absoluteBoundingBox, node.absoluteRenderBounds ?? node.absoluteBoundingBox];
    const [l, t, r, b] = [box.x - ink.x, box.y - ink.y, ink.x + ink.width - box.x - box.width, ink.y + ink.height - box.y - box.height].map((v) => (v > 15 ? Math.ceil(v) - 8 : 0));
    return { node, v: { ...node.variantProperties }, l, t, w: Math.ceil(node.width) + l + r, h: Math.ceil(node.height) + t + b };
  });
  // Kapalı ve bekleyen hâl yalnızca duran varyantta varsa ayrı eksen değil, durumun bir değeridir.
  if (orders.state)
    for (const key of ['disabled', 'loading']) {
      if (!orders[key] || cells.some((c) => c.v[key] === 'true' && c.v.state !== 'default')) continue;
      for (const c of cells) if (c.v[key] === 'true') c.v.state = key;
      orders.state.set(key, orders.state.size);
      delete orders[key];
    }
  const axes = Object.keys(orders);
  const area = cells.reduce((sum, c) => sum + (c.w + 32) * (c.h + 32), 0);
  const side = (keys) => {
    const lines = new Map();
    for (const c of cells) {
      const key = keys.map((k) => orders[k].get(c.v[k])).join();
      if (!lines.has(key)) lines.set(key, { v: c.v, rank: keys.map((k) => orders[k].get(c.v[k])), cells: [] });
      lines.get(key).cells.push(c);
    }
    const all = [...lines.values()].sort((a, b) => a.rank.reduce((d, x, i) => d || x - b.rank[i], 0));
    const full = keys.reduce((n, k) => n * new Set(all.map((l) => l.v[k])).size, 1);
    // Dolu tabloda her eksen ayrı başlıktır; seyrek tabloda satır yalnızca varsayılandan ayrıldığı yeri söyler.
    const deep = keys.length <= 4 && all.length >= full * 0.6;
    // Seyrek tabloda varsayılan başta durur, ondan ayrılanlar arkasından gelir.
    if (!deep) {
      const near = (l) => l.rank.map((x, i) => (l.v[keys[i]] === base[keys[i]] ? -1 : x));
      all.sort((a, b) => near(a).reduce((d, x, i) => d || x - near(b)[i], 0));
    }
    const levels = deep ? keys.map((k) => all.map((l) => said(k, l.v[k]))) : [all.map((l) => keys.filter((k) => l.v[k] !== base[k]).map((k) => said(k, l.v[k])).join(' · ') || 'varsayılan')];
    return { all, levels: keys.length ? levels : [], deep };
  };
  let best;
  for (let mask = 0; mask < 1 << axes.length; mask++) {
    const cols = axes.filter((_, i) => mask & (1 << i)).sort((a, b) => (a === 'state') - (b === 'state'));
    const rows = axes.filter((_, i) => !(mask & (1 << i)));
    if (axes.includes('state') && !cols.includes('state')) continue;
    const c = side(cols), r = side(rows);
    const wide = c.all.reduce((sum, l) => sum + Math.max(...l.cells.map((x) => x.w)) + 32, 0) + r.levels.reduce((sum, l) => sum + Math.min(320, Math.max(...l.map(widthOf))) + 16, 0) + 32;
    const high = r.all.reduce((sum, l) => sum + Math.max(...l.cells.map((x) => x.h)) + 32, 0);
    for (let panels = 1; panels <= Math.min(6, r.all.length); panels++) {
      const [w, h] = [panels * wide, high / panels + 64 + c.levels.length * 28];
      const cost = Math.log((w * h) / area) + 1.1 * Math.abs(Math.log(w / h / 1.5)) + (cols[0] === axes[0] && rows.length ? 0.4 : 0) + 0.12 * Math.max(0, c.levels.length - 1) + 0.1 * (panels - 1) + (c.deep || !cols.length ? 0 : 0.25) + (r.deep || !rows.length ? 0 : 0.35);
      if (!best || cost < best.cost) best = { cost, c, r, panels, cols, rows };
    }
  }
  return { ...best, first };
}
async function table(set, body) {
  const { c, r, panels, first: start } = plan(set);
  const labels = tidy(figma.createFrame());
  labels.name = 'etiketler';
  body.appendChild(labels);
  const label = async (text, x, y, strong) => {
    const node = await words(labels, text, strong ? 'helper-strong' : 'helper', strong ? 'text/default' : 'text/soft');
    node.x = x;
    node.y = y;
    return node;
  };
  const edge = 32;
  const names = r.levels.map((l) => Math.min(320, Math.max(...l.map(widthOf))) + 16);
  const sideWide = names.reduce((a, b) => a + b, 0);
  const span = (cells, lead, size) => Math.max(...cells.map((x) => x[lead])) + Math.max(...cells.map((x) => x[size] - x[lead]));
  const shift = c.all.map((l) => Math.max(...l.cells.map((x) => x.l)));
  const widths = c.all.map((l) => span(l.cells, 'l', 'w') + 32);
  // Başlık sütunlarına sığmazsa son sütun genişler.
  for (const level of c.levels) for (let i = 0; i < level.length; ) {
    let j = i + 1;
    while (j < level.length && level[j] === level[i]) j++;
    const lack = widthOf(level[i]) + 16 - widths.slice(i, j).reduce((a, b) => a + b, 0);
    if (lack > 0) widths[j - 1] += lack;
    i = j;
  }
  const heights = r.all.map((l) => Math.max(span(l.cells, 't', 'h'), 24) + 32);
  const total = heights.reduce((a, b) => a + b, 0);
  const wide = sideWide + widths.reduce((a, b) => a + b, 0) + 32;
  const top = edge + c.levels.length * 28 + (c.levels.length ? 12 : 0);
  let panel = 0, y = top, bottom = 0, seen = 0, x0 = edge, first = 0;
  const header = async () => {
    for (const [d, level] of c.levels.entries()) {
      let x = x0 + sideWide;
      for (let i = 0; i < level.length; i++) {
        const outer = c.levels.slice(0, d).some((l) => l[i] !== l[i - 1]);
        if (!i || level[i] !== level[i - 1] || outer) await label(level[i], x + (d === c.levels.length - 1 ? shift[i] : 0), edge + d * 28, d < c.levels.length - 1);
        x += widths[i];
      }
    }
  };
  await header();
  for (const [i, line] of r.all.entries()) {
    if (panel < panels - 1 && seen >= ((panel + 1) * total) / panels) {
      panel++;
      x0 = edge + panel * wide;
      y = top;
      first = i;
      await header();
    }
    for (const [d, level] of r.levels.entries()) {
      const outer = r.levels.slice(0, d).some((l) => l[i] !== l[i - 1]);
      if (i !== first && level[i] === level[i - 1] && !outer) continue;
      const node = await label(level[i], x0 + names.slice(0, d).reduce((a, b) => a + b, 0), y + Math.max(0, Math.min(22, Math.round((heights[i] - 32 - 21) / 2))), d < r.levels.length - 1);
      if (node.width > 320) {
        node.textAutoResize = 'HEIGHT';
        node.resize(320, node.height);
      }
    }
    let x = x0 + sideWide;
    const drop = Math.max(...line.cells.map((k) => k.t));
    for (const [j, column] of c.all.entries()) {
      const cell = line.cells.find((k) => column.cells.includes(k));
      if (cell) {
        cell.node.x = Math.round(x + shift[j]);
        cell.node.y = Math.round(y + drop);
      }
      x += widths[j];
    }
    y += heights[i];
    seen += heights[i];
    bottom = Math.max(bottom, y);
  }
  const size = [Math.ceil(edge + (panel + 1) * wide), Math.ceil(bottom + 8)];
  set.resize(...size);
  labels.resize(...size);
  body.resize(...size);
  return { size, start, columns: c.all.length, rows: r.all.length, panels: panel + 1 };
}

const kinds = { VARIANT: 'Varyant', TEXT: 'Yazı', BOOLEAN: 'Aç / kapa', INSTANCE_SWAP: 'Değiştirme', SLOT: 'Yuva' };
async function propertySheet(page, set, name, group) {
  const sheet = await sheetOf(page, 'özellikler', 960);
  sheet.resize(960, 100);
  sheet.layoutSizingHorizontal = 'FIXED';
  sheet.layoutSizingVertical = 'HUG';
  await head(sheet, group, 'Özellikler', 'Sağ panelde görünen seçenekler. Adlar koddaki prop’larla aynıdır.');
  const list = stack('tablo', 'VERTICAL', 0, sheet);
  list.layoutSizingHorizontal = 'FILL';
  const rows = new Map();
  for (const [key, d] of Object.entries(set.componentPropertyDefinitions)) {
    const own = key.split('#')[0].replace(/\?$/, '');
    rows.set(own, [...(rows.get(own) ?? []), d]);
  }
  for (const [own, all] of rows) {
    const row = stack('satır', 'HORIZONTAL', 0, list);
    row.layoutSizingHorizontal = 'FILL';
    row.counterAxisAlignItems = 'CENTER';
    await pad(row, 'space/sm', null);
    await gap(row, 'space/md');
    row.strokes = [await paint('border/divider')];
    row.strokeWeight = 0;
    row.setBoundVariable('strokeBottomWeight', await variable('line-width/divider'));
    const title = await words(row, own, 'body-strong');
    title.textAutoResize = 'HEIGHT';
    title.resize(200, title.height);
    const chips = stack('türler', 'HORIZONTAL', 0, row);
    await gap(chips, 'space/xs');
    chips.resize(240, chips.height);
    chips.layoutSizingHorizontal = 'FIXED';
    for (const d of all.sort((a, b) => (b.type === 'BOOLEAN') - (a.type === 'BOOLEAN'))) {
      const node = chip.createInstance();
      chips.appendChild(node);
      props(node, { metin: kinds[d.type] ?? d.type });
    }
    const main = all.find((d) => d.type !== 'BOOLEAN') ?? all[0];
    const values = main.type === 'VARIANT' ? [...main.variantOptions].sort((a, b) => order(main.variantOptions).get(a) - order(main.variantOptions).get(b)).join(', ') : main.type === 'TEXT' ? String(main.defaultValue) : main.type === 'BOOLEAN' ? 'true, false' : main.type === 'INSTANCE_SWAP' ? ((await figma.getNodeByIdAsync(main.defaultValue))?.name ?? '') : '';
    const value = await words(row, values, 'helper', 'text/soft');
    wrapped(value);
    value.textAlignHorizontal = 'RIGHT';
  }
  if (!rows.size) await words(list, 'Bu bileşenin sağ panelde seçeneği yok.', 'body', 'text/soft');
  return sheet;
}

let bar;
async function phone(page, set, name, dark) {
  const frame = figma.createAutoLayout('VERTICAL');
  frame.name = dark ? 'örnek/koyu' : 'örnek/açık';
  page.appendChild(frame);
  frame.resize(390, 844);
  frame.layoutSizingHorizontal = 'FIXED';
  frame.layoutSizingVertical = 'HUG';
  frame.minHeight = 844;
  frame.clipsContent = true;
  frame.fills = [await paint('surface/canvas')];
  await round(frame, 'radius/card');
  await pad(frame, 'space/lg', 'space/lg');
  await gap(frame, 'space/lg');
  if (dark) {
    const colors = (await figma.variables.getLocalVariableCollectionsAsync()).find((x) => x.name === '2 Renk');
    frame.setExplicitVariableModeForCollection(colors, colors.modes[1].modeId);
  }
  const add = (component) => {
    const node = component.createInstance();
    frame.appendChild(node);
    // Küçük parça (ikon, damga, bekleme izi) kendi boyunda kalır, yalnızca satır boyu tasarlanan genişler.
    if (component.width >= 200 && (component.layoutSizingHorizontal !== 'HUG' || node.width > 342)) node.layoutSizingHorizontal = 'FILL';
    return node;
  };
  const whole = data.whole.includes(name), low = data.low.includes(name);
  if (whole) {
    // Tam ekran bileşen telefonu doldurur: başlığı ve kenar boşluğu kendisindedir.
    for (const side of ['paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight']) {
      frame.setBoundVariable(side, null);
      frame[side] = 0;
    }
  } else if (name !== 'PageHeader') {
    if (!bar) {
      const p = figma.root.children.find((x) => bare(x.name) === 'PageHeader');
      await p.loadAsync();
      bar = p.findAllWithCriteria({ types: ['COMPONENT_SET'] })[0].defaultVariant;
    }
    props(add(bar), { title: name });
  }
  const list = [];
  if (set.type === 'COMPONENT') list.push(set);
  else {
    let base = { ...set.defaultVariant.variantProperties };
    if (base.kap) base.kap = 'narrow';
    const find = (want) => set.children.find((c) => Object.entries(want).every(([k, x]) => c.variantProperties[k] === x));
    // Varsayılan hâl telefona sığmıyorsa tek ekseni değişen, sığan ilk varyant gösterilir.
    const plain = find(base) ?? set.defaultVariant;
    const start = plain.height <= 700 || whole ? plain : (set.children.find((c) => c.height <= 700 && Object.entries(base).filter(([k, x]) => c.variantProperties[k] !== x).length === 1) ?? plain);
    base = { ...start.variantProperties };
    list.push(start);
    // Tofy ekranda tektir, büyük parça da: öbürlerinden ilk eksenin değerleri alt alta gelir.
    const [axis, d] = Object.entries(set.componentPropertyDefinitions).find(([k, x]) => x.type === 'VARIANT' && !data.quiet.includes(k)) ?? [];
    if (axis && !whole && !low && start.height < 260 && !start.findOne((n) => n.type === 'INSTANCE' && n.name.startsWith('tofy'))) {
      let used = start.height + 160;
      for (const x of d.variantOptions) {
        const c = x !== base[axis] && find({ ...base, [axis]: x });
        if (!c || used + c.height + 24 > 780) continue;
        list.push(c);
        used += c.height + 24;
      }
    }
  }
  for (const c of list) {
    const node = add(c);
    if (low) {
      // Alt çubuk ekranın dibine, kenardan kenara oturur.
      node.layoutPositioning = 'ABSOLUTE';
      node.resize(390, node.height);
      Object.assign(node, { x: 0, y: 844 - node.height, constraints: { horizontal: 'STRETCH', vertical: 'MAX' } });
    } else if (whole && c.layoutSizingVertical !== 'HUG') {
      frame.layoutSizingVertical = 'FIXED';
      node.layoutSizingVertical = 'FILL';
    } else if (whole) {
      // Boyu içeriğinden gelen tam ekran: telefon onun zeminini alır, içerik ortada durur.
      const ground = [node, ...node.findAll((n) => 'fills' in n)].find((n) => n.width >= 390 && Array.isArray(n.fills) && n.fills.some((f) => f.type === 'SOLID' && f.visible !== false));
      if (ground) frame.fills = ground.fills;
      frame.primaryAxisAlignItems = 'CENTER';
    }
  }
  if (whole) frame.layoutSizingVertical = 'FIXED';
  return frame;
}

// Belge sütunları: Storybook'taki sıra soldan sağa sürer.
const columns = [['kullanım', 'ne-zaman', 'ornek', 'parcalar', 'olculer'], ['çeşitler', 'cesitler'], ['kurallar', 'kurallar', 'davranis'], ['hareket', 'hareket'], ['metin ve kod', 'metin', 'erisilebilirlik', 'kod'], ['prop ve token', 'proplar', 'baglar']];
/** Storybook'ta kayan ya da boyu sayfada ölçülen kutu Figma'da içeriği kadar uzar: kod ve örnek altındaki yazıya binmez. */
const kept = ['control', 'marks', 'corner', 'word'];
async function settle(node) {
  // Önceki kurulumdan kalan iki kusur: satırı kırpılmış belge yazısı, yuvarlağın dışına düşen parça numarası.
  if (node.type === 'TEXT' && ['metin', 'ad', 'sayi'].includes(node.name)) {
    if (node.leadingTrim === 'CAP_HEIGHT') node.leadingTrim = 'NONE';
    if (node.name === 'sayi' && node.layoutPositioning === 'ABSOLUTE') node.layoutPositioning = 'AUTO';
  }
  if (!node.visible || node.type !== 'FRAME') return;
  if (node.name === 'pre') {
    node.maxHeight = null;
    if (node.layoutMode !== 'NONE' && node.paddingLeft < 4) for (const side of ['paddingLeft', 'paddingRight']) node.setBoundVariable(side, await variable('space/md'));
  }
  // Madde imi Storybook'ta CSS'ten gelir, Figma'da yazının kendi listesidir.
  if (node.name === 'ul' && Math.abs(node.paddingLeft - 22.5) < 1 && node.children.length) {
    const items = node.children.map((c) => (c.type === 'TEXT' ? c : c.children?.length === 1 && c.children[0].type === 'TEXT' ? c.children[0] : null));
    if (!items.includes(null)) {
      for (const c of items) c.setRangeListOptions(0, c.characters.length, { type: 'UNORDERED' });
      node.paddingLeft = 0;
    }
  }
  // Tablo hücresinin yazısı hücresine sığar, satır iner.
  if (['td', 'th'].includes(node.name) && node.layoutMode === 'VERTICAL')
    for (const c of node.children)
      if (c.type === 'TEXT' && c.x + c.width > node.width - 4) {
        c.layoutPositioning = 'AUTO';
        if (node.paddingLeft < 4) Object.assign(node, { paddingLeft: c.x, paddingTop: c.y });
        if (node.paddingRight < 4) node.paddingRight = node.paddingLeft;
        c.layoutSizingHorizontal = 'FILL';
        c.textAutoResize = 'HEIGHT';
      }
  for (const c of node.children) await settle(c);
  if (node.layoutMode === 'NONE' || node.layoutSizingVertical !== 'FIXED' || node.clipsContent || kept.includes(node.name)) return;
  const box = node.absoluteBoundingBox;
  const low = (c) => (c.visible && c.name !== 'yer' && c.layoutPositioning !== 'ABSOLUTE' && c.absoluteBoundingBox ? c.absoluteBoundingBox.y + c.absoluteBoundingBox.height : 0);
  if (box && (node.name === 'pre' || Math.max(0, ...node.children.map(low)) > box.y + box.height + 2)) node.layoutSizingVertical = 'HUG';
}

async function spread(doc) {
  const before = doc.children.find((n) => n.name === 'sutunlar');
  if (before) {
    // Boyu değişen bölüm sütunu uzatır: temel sayfa baştan bölünür, bileşen sayfasının sütunu adıyla bellidir.
    if (before.children.some((n) => !/^sutun\/\d+$/.test(n.name))) return;
    for (const node of before.children.flatMap((n) => [...n.children])) doc.appendChild(node);
    before.remove();
  }
  const [cover, ...sections] = [...doc.children];
  const row = stack('sutunlar', 'HORIZONTAL', 0, doc);
  await gap(row, 'space/lg');
  await pad(row, null, 'space/xl');
  const known = new Map(columns.flatMap(([title, ...ids]) => ids.map((id) => [`bolum/${id}`, title])));
  const byName = sections.every((n) => known.has(n.name));
  // Temel sayfada bölümler sırayla akar: sütun, sayfanın karesine yakın bir boyda kapanır.
  const all = sections.reduce((sum, n) => sum + n.height + 24, 0);
  const limit = Math.max(1200, Math.sqrt((all * 1128) / 1.5), ...sections.map((n) => n.height));
  let column, filled = Infinity, count = 0;
  for (const node of sections) {
    const title = byName ? known.get(node.name) : filled + node.height > limit * 1.08 ? `${++count}` : column.name.slice(6);
    if (`sutun/${title}` !== column?.name) {
      column = stack(`sutun/${title}`, 'VERTICAL', 0, row);
      await gap(column, 'space/md');
      filled = 0;
    }
    filled += node.height + 24;
    column.appendChild(node);
  }
  doc.layoutSizingHorizontal = 'HUG';
  if (cover) cover.layoutSizingHorizontal = 'FILL';
}

/** Varlık paftası: ikon, çizim, Tofy ve logo dosyaları adlarıyla. Bileşenin kendisi taşınır, kimliği değişmez. */
async function assets(page, name, group, text) {
  const loose = page.children.filter((n) => n.type === 'COMPONENT' && n.name !== name);
  const boxes = page.children.filter((n) => n.type === 'FRAME' && n.name !== 'iç parçalar' && n.children.some((x) => x.name === 'ikonlar'));
  if (!loose.length && !boxes.length) return page.children.find((n) => n.name === 'varlıklar');
  const sheet = await sheetOf(page, 'varlıklar', 960);
  await head(sheet, group, name === 'Logo' ? 'Logo dosyaları' : name, text);
  const cell = async (grid, node, wide, high) => {
    const box = stack('hücre', 'VERTICAL', 0, grid);
    await gap(box, 'space/xs');
    box.counterAxisAlignItems = 'CENTER';
    box.resize(wide, 10);
    box.layoutSizingHorizontal = 'FIXED';
    box.layoutSizingVertical = 'HUG';
    let home = box;
    if (high) {
      // Çizimlerin tabanı aynı hizaya gelir. Koyu zemin için çizilen logo koyu zeminde durur.
      home = stack('zemin', 'VERTICAL', 0, box);
      home.resize(wide, high);
      home.layoutSizingHorizontal = 'FILL';
      home.layoutSizingVertical = 'FIXED';
      home.primaryAxisAlignItems = home.counterAxisAlignItems = 'CENTER';
      home.fills = [await paint(/on-dark|mono-light/.test(node.name) ? 'surface/inverse' : 'surface/sunken')];
      await round(home, 'radius/inner');
    }
    home.appendChild(node);
    const label = await words(box, node.name.split('/').slice(1).join('/') || node.name, 'helper', 'text/soft');
    wrapped(label);
    label.textAlignHorizontal = 'CENTER';
  };
  const wrap = async (box, wide) => {
    const grid = childOf(box, 'ikonlar', () => figma.createAutoLayout('HORIZONTAL', { layoutWrap: 'WRAP' }));
    tidy(grid);
    grid.resize(wide, grid.height);
    grid.layoutSizingHorizontal = 'FIXED';
    grid.layoutSizingVertical = 'HUG';
    await gap(grid, 'space/lg');
    grid.setBoundVariable('counterAxisSpacing', await variable('space/lg'));
    return grid;
  };
  for (const box of boxes.sort((a, b) => a.y - b.y)) {
    sheet.appendChild(box);
    const grid = await wrap(box, 1400);
    for (const icon of [...grid.children].filter((n) => n.type === 'COMPONENT')) await cell(grid, icon, 128);
  }
  const groups = new Map();
  for (const node of loose) groups.set(node.name.split('/')[0], [...(groups.get(node.name.split('/')[0]) ?? []), node]);
  for (const [title, nodes] of groups) {
    // Bileşenlerin içinden çıkan parçalar ayrı paftada, kendi boyunda durur: tek başına kullanılmaz.
    if (title === 'sekil') {
      const inner = await sheetOf(page, 'iç parçalar', 960);
      await head(inner, group, 'İç parçalar', 'Bileşenlerin içindeki çizimler. Tek başına kullanılmaz.');
      const grid = await wrap(inner, 4400);
      for (const node of nodes.sort((a, b) => a.height - b.height)) grid.appendChild(node);
      inner.x = Math.max(1700, sheet.width + 100);
      continue;
    }
    const box = stack(title, 'VERTICAL', 0, sheet);
    await gap(box, 'space/md');
    await words(box, data.titles[title] ?? title, 'card/wide/child');
    const [w, h] = [Math.max(120, ...nodes.map((n) => n.width)) + 32, Math.max(...nodes.map((n) => n.height)) + 32];
    const grid = await wrap(box, groups.size > 5 ? 2400 : Math.max(1400, 4 * (w + 40)));
    for (const node of nodes) await cell(grid, node, w, h);
  }
  return sheet;
}

for (; at < data.names.length; at++) {
  if (Date.now() - started > data.limit) break;
  const name = data.names[at];
  const page = figma.root.children.find((x) => bare(x.name) === name);
  await figma.setCurrentPageAsync(page);
  const doc = page.children.find((n) => n.name === 'belge');
  const set = page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] }).find((n) => n.name === name && n.parent.type !== 'COMPONENT_SET');
  if (doc) {
    for (const [family, style] of [['Atkinson Hyperlegible Next', 'Regular'], ['Atkinson Hyperlegible Next', 'Bold'], ['Baloo 2', 'Bold']]) await figma.loadFontAsync({ family, style });
    await settle(doc);
    await spread(doc);
  }
  if (!set) {
    // Ekran ve temel sayfa: gerçek ekranlar üstte, belge altında.
    const title = doc?.findOne((n) => n.name === 'bolum/kapak')?.children.filter((n) => n.type === 'TEXT').map((n) => n.characters) ?? [];
    const row = page.children.find((n) => n.name === 'ekranlar') ?? (data.assets.includes(name) ? await assets(page, name, title[0] ?? '', title.at(-1) ?? '') : undefined);
    if (row) Object.assign(row, { x: 0, y: 0 });
    if (doc) Object.assign(doc, { x: 0, y: row ? Math.round(row.height) + 200 : 0 });
    if (!doc) out.push(`${name} belge yok`);
    mark.children[0].name = String(at + 1);
    continue;
  }
  const cover = doc?.findOne((n) => n.name === 'bolum/kapak');
  const group = cover?.children.find((n) => n.type === 'TEXT')?.characters ?? '';
  const old = page.children.filter((n) => ['özellikler', 'örnek/açık', 'örnek/koyu'].includes(n.name) || (n.type === 'FRAME' && n.name === name));
  const sheet = await sheetOf(page, name, 960);
  await head(sheet, group, name, set.description.split('\n')[0]);
  const body = tidy(figma.createFrame());
  body.name = 'varyantlar';
  sheet.appendChild(body);
  let sized = {};
  if (set.type === 'COMPONENT_SET') sized = await table(set, body);
  else body.resize(set.width + 64, set.height + 64);
  body.appendChild(set);
  Object.assign(set, set.type === 'COMPONENT_SET' ? { x: 0, y: 0 } : { x: 32, y: 32 });
  body.strokes = [await paint('border/control')];
  body.dashPattern = [8, 8];
  await round(body, 'radius/inner');
  foot(sheet, `${set.type === 'COMPONENT_SET' ? `${set.children.length} varyant. ` : ''}Belge bu tablonun altında. Kod, prop’lar ve notlar Dev Mode’da.`);
  for (const n of old) n.remove();
  if (sized.start && set.defaultVariant !== sized.start) out.push(`${name} varsayılanı ${set.defaultVariant.name}, beklenen ${sized.start.name}`);
  const row = [sheet, await propertySheet(page, set, name, group)];
  const tall = visible(set.type === 'COMPONENT_SET' ? set.defaultVariant : set) ? [await phone(page, set, name, false), await phone(page, set, name, true)] : [];
  row.push(...tall);
  if (data.assets.includes(name)) row.push(await assets(page, name, group, 'Dosyadan gelir. Rengi, oranı ve çizgisi değişmez.'));
  let x = 0;
  for (const n of row) {
    Object.assign(n, { x, y: 0 });
    x += Math.ceil(n.width) + 100;
  }
  if (doc) Object.assign(doc, { x: 0, y: Math.ceil(Math.max(...row.map((n) => n.height))) + 200 });
  if (sheet.width > 7000 || sheet.height > 5000 || tall[0]?.height > 850) out.push(`${name} ${sized.columns}x${sized.rows}/${sized.panels} ${Math.round(sheet.width)}x${Math.round(sheet.height)} telefon ${Math.round(tall[0]?.height)}`);
  mark.children[0].name = String(at + 1);
}
if (at >= data.names.length) mark.remove();
return { at, of: data.names.length, done: at >= data.names.length, out };
