/* eslint-disable @typescript-eslint/no-unused-vars -- Parçalar tek betikte birleşir: buradakileri öbür dosyalar kullanır. */
// Ağacı Figma düğümlerine çevirir. Bileşen kümesi de belge sayfası da bununla kurulur.
// Kapalı seçmeli parçanın (ikon) içi de okunur: rengi kapalıyken de doğru olmalı.
figma.skipInvisibleInstanceChildren = false;
const { icons, arts = {}, sets = {}, derived = [] } = data;
/** Kurulan bileşen kümesi. Belge sayfasında yoktur. */
let set;
// Hesaplanan değerler: Figma iki değişkeni toplayamaz. Sonuç yazılır, hesabı açıklamada durur.
{
  const all = await figma.variables.getLocalVariableCollectionsAsync();
  // Bir koleksiyon en çok 5000 değişken alır: belgelerdeki örneklerin ölçüleri ayrı koleksiyondadır.
  const title = data.sections ? '5 Belge ölçüsü' : '4 Hesap';
  let box = all.find((c) => c.name === title);
  if (derived.length && !box) {
    box = figma.variables.createVariableCollection(title);
    box.renameMode(box.modes[0].modeId, 'Değer');
    box.hiddenFromPublishing = true;
  }
  const own = new Map((await figma.variables.getLocalVariablesAsync('FLOAT')).map((v) => [v.name, v]));
  for (const { name: key, value, formula } of derived) {
    let v = own.get(key);
    if (!v) {
      v = figma.variables.createVariable(key, box, 'FLOAT');
      v.scopes = [];
      v.hiddenFromPublishing = true;
      for (const platform of ['WEB', 'ANDROID', 'iOS']) v.setVariableCodeSyntax(platform, formula ? `calc(${formula})` : 'auto');
    }
    const text = formula ? `Hesap: ${formula}. Token değişince betik yeniden yazar.` : 'Ölçülen değer: ya kaba ve ekrana göre hesaplanır ya da kuralı token\'lardan çıkarılamadı. Kaynağı bileşenin CSS dosyasıdır.';
    if (v.description !== text) v.description = text;
    const [mode] = Object.keys(v.valuesByMode);
    if (v.valuesByMode[mode] !== value) v.setValueForMode(mode, value);
  }
}
const definitions = () => set.componentPropertyDefinitions;
const keyOf = (key) => Object.keys(definitions()).find((k) => k === key || k.startsWith(`${key}#`));
const eq = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);
const paints = new Map();
const paintOf = async (key) => paints.get(key) ?? (paints.set(key, await paint(key)), paints.get(key));
const partOf = async (id) => (await figma.getNodeByIdAsync(id)) ?? null;
const padding = ['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft'];
const strokes = ['strokeTopWeight', 'strokeRightWeight', 'strokeBottomWeight', 'strokeLeftWeight'];
const radii = ['topLeftRadius', 'topRightRadius', 'bottomRightRadius', 'bottomLeftRadius'];
const none = [[0], [0], [0], [0]];
/** Değeri değişkene bağlar. Önceki değerle aynıysa dokunmaz. */
const put = async (node, field, now, old) => {
  if (eq(now, old)) return;
  const [value, key] = now;
  if (key) node.setBoundVariable(field, await variable(key));
  else {
    if (old?.[1]) node.setBoundVariable(field, null);
    node[field] = value;
  }
};
const putAll = async (node, fields, now, old) => {
  for (const [i, field] of fields.entries()) await put(node, field, now[i], old?.[i]);
};

const make = {
  F: () => figma.createFrame(),
  R: () => figma.createRectangle(),
  T: () => figma.createText(),
};
const colors = (await figma.variables.getLocalVariableCollectionsAsync()).find((c) => c.name === '2 Renk');
const modeOf = (mode) => colors.modes.find((m) => m.name === (mode === 'dark' ? 'Koyu' : 'Açık')).modeId;
const copies = new Map();
const copyOf = async (t) => {
  if (!copies.has(t.of)) {
    const main = await partOf(sets[t.of]);
    copies.set(t.of, { main, byName: new Map(main.type === 'COMPONENT_SET' ? main.children.map((c) => [c.name, c]) : []) });
  }
  const { main, byName } = copies.get(t.of);
  if (main.type === 'COMPONENT') return main;
  const found = byName.get(t.variant) ?? byName.get(`${t.variant}, state=default`);
  if (!found) throw new Error(`${t.of} varyantı yok: ${t.variant}`);
  return found;
};
const fillIn = (node, t) => {
  const own = {};
  const defs = node.componentProperties;
  const at = (key) => Object.keys(defs).find((k) => k.startsWith(`${key}#`));
  for (const [key, value] of Object.entries(t.texts ?? {})) {
    if (at(`${key}?`)) own[at(`${key}?`)] = true;
    if (at(key)) own[at(key)] = value;
  }
  for (const [key, value] of Object.entries(t.icons ?? {})) {
    if (at(`${key}?`)) own[at(`${key}?`)] = true;
    // Aynı ikon yeniden takılırsa kümenin verdiği renk düşer: yalnızca başka ikon takılır.
    if (at(key) && defs[at(key)].value !== icons[value]) own[at(key)] = icons[value];
  }
  for (const [key, value] of Object.entries(t.arts ?? {})) {
    if (at(`${key}?`)) own[at(`${key}?`)] = true;
    if (at(key) && defs[at(key)].value !== arts[value]) own[at(key)] = arts[value];
  }
  // Örnekte bulunmayan seçmeli parça kapalıdır. Tablodaki örnek kümenin ilk hâliyle durur.
  if (t.texts) for (const [key, { type }] of Object.entries(defs)) {
    const [, prop] = /^(.+)\?#/.exec(key) ?? [];
    if (prop && type === 'BOOLEAN' && !(key in own)) own[key] = prop in (t.slots ?? {});
  }
  if (Object.keys(own).length) node.setProperties(own);
  // Kopyanın özellikleri dıştaki bileşenin panelinde de görünür. Yalnızca bileşenin içinde olur.
  if (set) node.isExposedInstance = true;
};
/** Dönmüş çizimin sol üst köşesi: ortası yerinde kalır. */
const turned = ([x, y, w, h], degrees) => {
  const a = (degrees * Math.PI) / 180;
  return [x + w / 2 - (Math.cos(a) * w) / 2 + (Math.sin(a) * h) / 2, y + h / 2 - (Math.sin(a) * w) / 2 - (Math.cos(a) * h) / 2];
};
/** Boyu değişkenden gelen kutu: önce sabit olur, sonra bağlanır. */
const fixed = async (node, axis, field, now, old) => {
  if (eq(now, old)) return;
  node[`layoutSizing${axis}`] = 'FIXED';
  await put(node, field, now, old);
};
/** Satır içindeki kod kalın ve bağlantı rengindedir: markanın kod yazısı yoktur. */
const codeRange = async (node, from, to, style) => {
  const strong = textStyles.get({ body: 'body-strong', helper: 'helper-strong' }[style] ?? style);
  await figma.loadFontAsync(strong.fontName);
  await node.setRangeTextStyleIdAsync(from, to, strong.id);
  node.setRangeFills(from, to, [await paintOf('text/link')]);
};
/** Boyunu kabından alan örnek: çizim oranıyla büyür, resim oranını kilitler, yalnızca boyu değişen kutu uzar. */
const fit = async (node, t) => {
  const [k, l] = [t.b[2] / node.width, t.b[3] / node.height];
  const even = Math.abs(l / k - 1) < 0.02;
  if (node.layoutSizingVertical !== 'FIXED' && t.of !== 'Spinner') return;
  if (/^(CharacterStage|Spinner|Stamp)$/.test(t.of)) {
    if (even && Math.abs(k - 1) > 0.01) node.rescale(k);
  } else if (even && Math.abs(k - 1) > 0.01 && !Object.keys(t.texts ?? {}).length) {
    node.lockAspectRatio();
    if (t.sh !== 'FILL') node.resize(t.b[2], t.b[3]);
  } else if (Math.abs(node.height - t.b[3]) > 1) node.resize(node.width, t.b[3]);
};
/** Düğümü `t` hâline getirir. `o` düğümün bugünkü hâlidir; yalnızca değişen yazılır. */
async function dress(node, t, o, root = false) {
  // Eski varyantın alt sınırı yeni boyu büyütmesin: değişen sınır önce kalkar.
  if (o)
    for (const [key, field] of [['minW', 'minWidth'], ['maxW', 'maxWidth'], ['minH', 'minHeight'], ['maxH', 'maxHeight']])
      if (o[key] && !eq(o[key], t[key])) {
        if (o[key][1]) node.setBoundVariable(field, null);
        node[field] = null;
        o = { ...o, [key]: undefined };
      }
  const has = (key) => !o || !eq(t[key], o[key]);
  if (t.t === 'F' || t.t === 'R') {
    if (!o) node.resize(Math.max(t.b[2], 0.01), Math.max(t.b[3], 0.01));
    if (has('fill')) node.fills = t.fill ? [await paintOf(t.fill)] : [];
    if (has('stroke')) node.strokes = t.stroke ? [await paintOf(t.stroke)] : [];
    if (t.stroke) {
      if (!o) node.strokeAlign = t.n === 'focus-ring' ? 'OUTSIDE' : 'INSIDE';
      await putAll(node, strokes, t.sw, o?.sw);
    }
    if (t.rad || o?.rad) await putAll(node, radii, t.rad ?? none, o ? (o.rad ?? none) : undefined);
  }
  if (t.t === 'F' && has('mode') && (t.mode || o)) {
    if (t.mode) node.setExplicitVariableModeForCollection(colors, modeOf(t.mode));
    else node.clearExplicitVariableModeForCollection(colors);
  }
  if (t.t === 'C' && (has('variant') || has('texts') || has('icons') || has('arts'))) {
    if (o && has('variant')) node.swapComponent(await copyOf(t));
    fillIn(node, t);
  }
  if (t.t === 'F') {
    if (has('lay')) node.layoutMode = t.lay === 'H' ? 'HORIZONTAL' : 'VERTICAL';
    if (!o) {
      // CSS iç payı kenarın içinden sayar; pay token'a eksiksiz bağlansın diye kenar yerleşime katılmaz.
      node.strokesIncludedInLayout = false;
      node.primaryAxisSizingMode = 'AUTO';
      node.counterAxisSizingMode = 'AUTO';
    }
    if (has('wrap') && (t.wrap || o)) node.layoutWrap = t.wrap ? 'WRAP' : 'NO_WRAP';
    await putAll(node, padding, t.pad ?? none, o ? (o.pad ?? none) : undefined);
    if (t.gap || o?.gap) await put(node, 'itemSpacing', t.gap ?? [0], o?.gap);
    if (t.cgap) await put(node, 'counterAxisSpacing', t.cgap, o?.cgap);
    if (has('main')) node.primaryAxisAlignItems = t.main ?? 'MIN';
    if (has('cross')) node.counterAxisAlignItems = t.cross ?? 'MIN';
    if (has('clip')) node.clipsContent = !!t.clip;
  }
  if (t.t === 'T') {
    if (t.style && has('style')) await styled(node, t.style);
    if (t.font && has('font')) {
      const [weight, size, line, family] = t.font;
      const name = fontOf(/Baloo/.test(family) ? 'Baloo 2' : 'Atkinson Hyperlegible Next', weight);
      await figma.loadFontAsync(name);
      node.fontName = name;
      await put(node, 'fontSize', size, undefined);
      node.lineHeight = { unit: 'PIXELS', value: line[0] };
      await put(node, 'lineHeight', line, undefined);
    }
    if (has('text')) node.characters = t.text;
    if (has('fill') && t.fill) node.fills = [await paintOf(t.fill)];
    for (const [from, to] of t.codes ?? []) await codeRange(node, from, to, t.style);
    if (t.list) {
      node.setRangeListOptions(0, t.text.length, { type: t.list });
      if (t.gap) await put(node, 'paragraphSpacing', t.gap);
    }
    if (has('align') && (t.align || o)) node.textAlignHorizontal = t.align ?? 'LEFT';
    if (has('deco') && (t.deco || o)) {
      node.textDecoration = t.deco ? 'UNDERLINE' : 'NONE';
      if (t.deco && t.deco[0]) node.textDecorationThickness = { unit: 'PIXELS', value: t.deco[0] };
      if (t.deco && t.deco[1]) node.textDecorationOffset = { unit: 'PIXELS', value: t.deco[1] };
    }
    // `text-box: trim-both cap alphabetic`: kutu büyük harfin boyudur.
    // Belge şablonunun yazısında ölçü yoktur (100 × 10 yazılır), satırı tam kalır.
    if (!(t.b[2] === 100 && t.b[3] === 10) && t.b[3] < (node.lineHeight.value ?? 0) * 0.65) node.leadingTrim = 'CAP_HEIGHT';
    if (has('lines') && t.lines) {
      node.textTruncation = 'ENDING';
      node.maxLines = t.lines;
    }
  }
  if ((t.t === 'I' || t.t === 'A') && has('fill') && t.fill) for (const shape of node.findAll((n) => n.type === 'VECTOR' && (t.t === 'A' || n.name === 'shape'))) {
    // Yalnızca çizgisi olan şeklin çizgisi boyanır.
    if (shape.fills.length || !shape.strokes.length) shape.fills = [await paintOf(t.fill)];
    else shape.strokes = [await paintOf(t.fill)];
  }
  if (t.t === 'A' && t.dyes && has('dyes')) {
    const seen = [];
    for (const shape of node.findAll((n) => n.type === 'VECTOR' && n.fills.length && n.fills[0].type === 'SOLID')) {
      const own = JSON.stringify(shape.fills[0].color);
      if (!seen.includes(own)) seen.push(own);
      if (t.dyes[seen.indexOf(own)]) shape.fills = [await paintOf(t.dyes[seen.indexOf(own)])];
    }
  }
  // Örneğin kümesinden ayrılan rengi, varyantı seçildikten sonra yazılır.
  for (const { n, i, of, kind, fill, stroke, rad } of t.over ?? []) {
    const named = n ? node.findAll((x) => x.name === n) : [node];
    // Kümede tek katman, sayfada iki katman olan parça: türündeki sırasıyla bulunur.
    const part = !kind || named.length === of ? named[i] : node.findAll((x) => (kind[0] === 'T' ? x.type === 'TEXT' : x.type === 'INSTANCE' && x.children.length === 1 && x.children[0].name === 'shape'))[kind[1]];
    if (rad && part) await putAll(part, radii, rad);
    if (!part) throw new Error(`${t.of}: "${n}" ${i} yok, rengi yazılamadı`);
    // İkonun rengi şeklindedir: kopyanın kendisi boyanırsa kare görünür.
    const shapes = part.type === 'INSTANCE' && part.children.length === 1 && part.children[0].name === 'shape' ? part.children : [part];
    if (fill === '') part.fills = [];
    if (fill) for (const shape of shapes) shape.fills = [await paintOf(fill)];
    if (stroke) part.strokes = [await paintOf(stroke)];
  }
  if (t.op || o?.op) await put(node, 'opacity', t.op ?? [1], o?.op);
  // Boyut kuralı
  if (root) {
    // Kabını dolduran bileşen Figma'da sabit enle başlar; örneği "Fill" yapılır.
    if (t.w?.[1]) await fixed(node, 'Horizontal', 'width', t.w, o?.w);
    else if (has('sh')) node.layoutSizingHorizontal = t.sh === 'HUG' ? 'HUG' : 'FIXED';
    if (t.h?.[1]) await fixed(node, 'Vertical', 'height', t.h, o?.h);
    else if (has('sv')) node.layoutSizingVertical = t.sv;
  } else {
    if (!o) node.name = t.n;
    if (t.abs && has('abs')) {
      node.layoutPositioning = 'ABSOLUTE';
      node.constraints = { horizontal: t.abs[0], vertical: t.abs[1] };
    }
    if (t.t === 'T') {
      if (has('sh') || !o || (t.sh === 'FIXED' && t.b[2] !== o.b[2])) {
        const fill = t.sh === 'FILL' && !t.abs;
        node.textAutoResize = fill || t.sh === 'FILL' ? 'HEIGHT' : 'WIDTH_AND_HEIGHT';
        if (fill) node.layoutSizingHorizontal = 'FILL';
        else if (t.sh === 'FIXED') {
          node.textAutoResize = 'HEIGHT';
          // Yarım piksel pay: tek satırlık dar yazı ölçü yuvarlamasıyla ikiye bölünmesin.
          node.resize(t.b[2] + 0.5, node.height);
          // Dengeli kırılan yazı Figma'da kıl payı geniş ölçülür ve bir satır artar: birkaç piksel pay satırı geri verir.
          const tall = node.height;
          for (const room of [1, 2, 4]) if (node.height > t.b[3] + 6 && node.height === tall) node.resize(Math.ceil(t.b[2] + room), node.height);
          // Kodda satıra kaymayan yazı (alanın içindeki değer) kutusundan taşar, iki satıra bölünmez.
          if (node.height > t.b[3] + 6) {
            node.textAutoResize = 'WIDTH_AND_HEIGHT';
            if (Math.abs(node.height - t.b[3]) > 6) {
              node.textAutoResize = 'HEIGHT';
              node.resize(t.b[2], node.height);
            }
          }
        }
        else if (o && !t.abs) node.layoutSizingHorizontal = 'HUG';
      }
    } else if (t.t === 'S') {
      if (!o || has('sh') || !eq(t.b.slice(2), o.b.slice(2))) {
        node.resize(Math.max(t.b[2], 1), Math.max(t.b[3], 1));
        node.layoutMode = 'VERTICAL';
        node.layoutSizingHorizontal = t.sh;
        node.layoutSizingVertical = 'HUG';
        node.fills = [];
        node.clipsContent = false;
      }
    } else if (t.t === 'C') {
      // Bileşenin kendisi sabit enliyse örnek de öyledir: "Hug" onu içeriğine kadar küçültür.
      const pinned = (await node.getMainComponentAsync()).layoutSizingHorizontal === 'FIXED';
      if (t.zoom && !o) node.rescale(t.zoom);
      const sized = !o || !eq(t.b.slice(2), o.b.slice(2)) || has('variant');
      if (sized && t.b[2]) await fit(node, t);
      // Figma yazıyı yarım piksel geniş ölçer: eni yazısı kadar olan örnek tam piksele yuvarlanır, yoksa satır kırılır.
      if (t.sh === 'FIXED' && t.b[2] && sized) node.resize(Object.keys(t.texts ?? {}).length ? Math.ceil(t.b[2] + 0.4) : t.b[2], node.height);
      if ((has('sh') || sized) && !(t.sh === 'HUG' && pinned)) node.layoutSizingHorizontal = t.sh;
      // Sütundan satıra dönen kapta dikey "Fill" kalmış olabilir.
      if (node.layoutSizingVertical === 'FILL' && t.sv === 'HUG') node.layoutSizingVertical = 'HUG';
      // Alt alta düğmelerin hepsi en geniş olanın enindedir.
      if (t.sh === 'HUG' && !pinned && sized && node.width < t.b[2] - 3) node.resize(Math.ceil(t.b[2]), node.height);
    } else if (t.t === 'F') {
      if (t.w?.[1]) await fixed(node, 'Horizontal', 'width', t.w, o?.w);
      else if (has('sh')) node.layoutSizingHorizontal = t.abs && t.sh === 'FILL' ? 'FIXED' : t.sh;
      if (t.h?.[1]) await fixed(node, 'Vertical', 'height', t.h, o?.h);
      else if (has('sv') && t.t === 'F') node.layoutSizingVertical = t.sv;
    } else if (t.sh === 'FILL' && t.sv === 'FILL' && !t.abs) {
      if (!o) {
        node.layoutSizingHorizontal = 'FILL';
        node.layoutSizingVertical = 'FILL';
      }
    } else if (t.t !== 'R') {
      if (!o) node.unlockAspectRatio?.();
      if ((has('w') && !t.w?.[1]) || (has('h') && !t.h?.[1])) node.resize(Math.max(t.w?.[0] ?? t.b[2], 0.01), Math.max(t.h?.[0] ?? t.b[3], 0.01));
      if (t.w?.[1]) await put(node, 'width', t.w, o?.w);
      if (t.h?.[1]) await put(node, 'height', t.h, o?.h);
      if (t.sh === 'FILL' && !t.abs && !o) node.layoutSizingHorizontal = 'FILL';
    }
  }
  for (const [key, field] of [['minW', 'minWidth'], ['maxW', 'maxWidth'], ['minH', 'minHeight'], ['maxH', 'maxHeight']])
    if (t[key]) await put(node, field, t[key], o?.[key]);
    else if (o?.[key]) {
      if (o[key][1]) node.setBoundVariable(field, null);
      node[field] = null;
    }
}
const slotOf = (node, t, key) => {
  const slot = node.findOne((n) => n.type === 'SLOT' && n.name === key);
  if (!slot) throw new Error(`${t.of}: "${key}" yuvası yok`);
  return slot;
};
/** Kopyanın yuvasına içerik. */
async function fillSlots(node, t, owner) {
  // Kümenin yuvasında örnek içerik durabilir (Popover): kopyaya yalnızca kendi içeriği girer.
  if (t.slots) for (const slot of node.findAllWithCriteria({ types: ['SLOT'] })) if (slot.id.split(';').length === 2) for (const old of [...slot.children]) old.remove();
  for (const [key, kids] of Object.entries(t.slots ?? {})) for (const kid of kids) await build(kid, slotOf(node, t, key), owner);
}
async function build(t, parent, owner) {
  let node;
  if (t.t === 'S') {
    // Aynı adlı slot kümede bir özelliktir: yeni açılan özellik kapatılır, düğüm var olana bağlanır.
    const key = set && keyOf(t.of);
    node = owner.createSlot();
    if (key) {
      const own = node.componentPropertyReferences.slotContentId;
      node.componentPropertyReferences = { slotContentId: key };
      if (own !== key && definitions()[own]) set.deleteComponentProperty(own);
    }
  } else if (t.t === 'C') node = (await copyOf(t)).createInstance();
  else if (t.t === 'I' || t.t === 'A') {
    const id = t.t === 'I' ? icons[t.of] : arts[t.of];
    const main = id && (await partOf(id));
    if (!main) throw new Error(`parça yok: ${t.t} ${t.of}`);
    node = main.createInstance();
  } else node = make[t.t]();
  parent.appendChild(node);
  await dress(node, t);
  for (const kid of t.k ?? []) await build(kid, node, owner);
  await fillSlots(node, t, owner);
  return node;
}
async function patch(node, t, o, root) {
  // Yön değişince Figma eksenlerin boyut kuralını düşürür: kutunun ve içindekilerin kuralı yeniden yazılır.
  const turned = t.lay !== o.lay;
  const free = (x) => ({ ...x, sh: undefined, sv: undefined, w: undefined, h: undefined });
  await dress(node, t, turned ? free(o) : o, root);
  // Kopyanın yuvasındaki içerik değiştiyse yeniden yazılır.
  if (t.t === 'C' && !eq(t.slots, o.slots)) {
    for (const key of Object.keys(t.slots ?? {})) for (const old of [...slotOf(node, t, key).children]) old.remove();
    await fillSlots(node, t);
  }
  for (const [i, kid] of (t.k ?? []).entries()) await patch(node.children[i], kid, turned ? free(o.k[i]) : o.k[i]);
}
const pairs = (node, t, list = []) => {
  list.push([node, t]);
  (t.k ?? []).forEach((kid, i) => pairs(node.children[i], kid, list));
  return list;
};
/** Kabı küçülünce ters dönen ya da kayan parçayı, kabın bugünkü boyuna göre yerine koyar. */
const upright = (node, t) => {
  for (const [i, kid] of (t.k ?? []).entries()) {
    const n = node.children[i];
    if (kid.abs && !kid.turn && kid.t !== 'T') {
      const spot = [0, 1].map((axis) => {
        const [whole, own] = axis ? [node.height, n.height] : [node.width, n.width];
        const start = kid.b[axis] - t.b[axis];
        const end = t.b[axis] + t.b[axis + 2] - kid.b[axis] - kid.b[axis + 2];
        const how = kid.abs[axis];
        if (how === 'STRETCH') return [start, Math.max(whole - start - end, 0.01)];
        return [how === 'MAX' ? whole - end - own : how === 'CENTER' ? (whole - own + start - end) / 2 : start, own];
      });
      const [[x, w], [y, h]] = spot;
      const [[a], [, d]] = n.relativeTransform;
      if (Math.abs(n.width - w) > 0.5 || Math.abs(n.height - h) > 0.5) n.resize(w, h);
      if (a < 0 || d < 0) n.relativeTransform = [[1, 0, x], [0, 1, y]];
      else if (Math.abs(n.x - x) > 0.5 || Math.abs(n.y - y) > 0.5) {
        n.x = x;
        n.y = y;
      }
    }
    if (n.type !== 'INSTANCE') upright(n, kid);
  }
};
/** Akışın dışındakiler kökün son boyuna göre yerleşir. */
const place = async (node, t) => {
  for (const [i, kid] of (t.k ?? []).entries()) {
    const n = node.children[i];
    if (kid.abs) {
      const tall = kid.t === 'R' || (kid.t === 'F' && kid.abs[1] === 'STRETCH' && !kid.h?.[1]);
      if (tall && kid.t === 'F') n.layoutSizingVertical = 'FIXED';
      if (tall || (kid.abs[0] === 'STRETCH' && !kid.w?.[1] && kid.t !== 'T')) n.resize(Math.max(kid.b[2], 0.01), tall ? Math.max(kid.b[3], 0.01) : n.height);
      // Kap sonradan büyüdüyse ona yaslı parça da büyümüştür: bağlı boyu yeniden verilir.
      if (kid.t !== 'T' && !kid.turn) {
        if (kid.w?.[1] && Math.abs(n.width - kid.b[2]) > 0.5) await put(n, 'width', kid.w);
        if (kid.h?.[1] && Math.abs(n.height - kid.b[3]) > 0.5) await put(n, 'height', kid.h);
      }
      if (kid.turn) n.rotation = -kid.turn;
      const [x, y] = kid.turn ? turned(kid.b, kid.turn) : kid.b;
      n.x = x - t.b[0];
      n.y = y - t.b[1];
    } else if (kid.t === 'I' && Math.abs(n.rotation + (kid.turn ?? 0)) % 360 > 0.1) n.rotation = -(kid.turn ?? 0);
    await place(n, kid);
  }
};
/** Uzun yazı kopyanın içinde satıra kayar: bileşende yazısı kadar olan satır, dar örnekte kabını doldurur. */
const wrapInside = async (node, t) => {
  const edge = () => node.absoluteTransform[0][2] + Math.min(node.width, t.b[2] + 1);
  const long = () => node.findAllWithCriteria({ types: ['TEXT'] }).filter((x) => x.visible && x.absoluteBoundingBox && x.absoluteTransform[0][2] + x.width > edge() + 2);
  // Yana kayan rayın dışında duran kart taşmış sayılmaz.
  const railed = (x) => { for (let up = x.parent; up !== node; up = up.parent) if (up.clipsContent && up.layoutMode === 'HORIZONTAL') return true; return false; };
  const texts = long().filter((x) => !railed(x));
  if (!texts.length || node.height > t.b[3] + 3) return;
  for (const text of texts) {
    await figma.loadFontAsync(text.fontName === figma.mixed ? text.getRangeFontName(0, 1) : text.fontName);
    if (text.textAutoResize !== 'TRUNCATE') text.textAutoResize = 'HEIGHT';
    for (let x = text; x !== node; x = x.parent) if (x.parent.layoutMode !== 'NONE' && x.layoutPositioning !== 'ABSOLUTE') x.layoutSizingHorizontal = 'FILL';
  }
  if (node.layoutSizingHorizontal !== 'FILL') node.resize(Math.ceil(t.b[2] + 0.4), node.height);
  report.wrapped = (report.wrapped ?? 0) + 1;
};
const inSlots = (node, t) => Object.entries(t.slots ?? {}).flatMap(([key, kids]) => { const slot = slotOf(node, t, key); return kids.map((kid, i) => [slot.children[i], kid]).filter(([n]) => n); });
/**
 * Örneğin son ölçüsü kaynağınkidir. Figma'nın yerleşimi bir kutuyu 3 pikselden çok kaydırdıysa boyu sabitlenir;
 * çocukları hâlâ kayıksa o kutunun içi ölçülen yerine konur. Kopyaların içine girilmez.
 */
const settle = async (node, t, top = true) => {
  if (t.t === 'C') {
    // Yuvanın içi de ölçülür: kopyanın dışından gelen içerik orada durur.
    for (const [n, kid] of inSlots(node, t)) {
      await place(n, kid);
      await settle(n, kid);
    }
    const tall = node.layoutSizingVertical;
    if (!t.turn && Math.abs(node.width - t.b[2]) > 3) {
      node.layoutSizingHorizontal = 'FIXED';
      node.resize(t.b[2], node.height);
      node.layoutSizingVertical = tall;
      report.held = (report.held ?? 0) + 1;
    }
    // Bu örnekte boş kalan yuva yer kaplamaz.
    if (node.height > t.b[3] + 8) for (const slot of node.findAllWithCriteria({ types: ['SLOT'] })) if (!slot.children.length && slot.visible) slot.visible = false;
    // Izgaranın hücresi düğmeyi satırın boyuna uzatır.
    if (t.of === 'Button' && node.parent.name === 'grid' && t.b[3] > node.height + 3) {
      node.layoutSizingVertical = 'FIXED';
      node.resize(node.width, t.b[3]);
    }
    // Yarım piksel yüzünden alt satıra inen yazı: kopya 2 ile 8 px arası genişler.
    if ((t.sh === 'FIXED' || t.sh === 'FILL') && node.height > t.b[3] + 12 && node.layoutPositioning !== 'ABSOLUTE') {
      const [w, h] = [node.width, node.height];
      node.layoutSizingHorizontal = 'FIXED';
      node.resize(w + Math.max(2, Math.min(8, w * 0.06)), h);
      node.layoutSizingVertical = tall;
      if (node.height > h - 8) {
        node.resize(w, node.height);
        node.layoutSizingHorizontal = t.sh;
      }
    }
    return wrapInside(node, t);
  }
  const kids = (t.k ?? []).map((kid, i) => [node.children[i], kid]).filter(([n]) => n);
  if (t.wrap && kids.every(([, kid]) => Math.abs(kid.b[1] + kid.b[3] / 2 - t.k[0].b[1] - t.k[0].b[3] / 2) < 4)) node.layoutWrap = 'NO_WRAP';
  for (const [n, kid] of kids) await settle(n, kid, false);
  // Boşluksuz yazıyı ("MM/DD/YYYY") tarayıcı bölmez, Figma eğik çizgiden böler: kendi enini alır.
  if (t.t === 'T' && !/\s/.test(node.characters) && node.height > t.b[3] * 1.5) {
    await figma.loadFontAsync(node.fontName);
    node.textTruncation = 'DISABLED';
    node.textAutoResize = 'WIDTH_AND_HEIGHT';
  }
  if (t.t !== 'F' && t.t !== 'R') return;
  const far = (a, b) => Math.abs(a - b) > 3;
  if (!t.turn && !(top && node.layoutSizingVertical === 'FILL') && (far(node.width, t.b[2]) || far(node.height, t.b[3]))) {
    if (far(node.width, t.b[2]) && t.t === 'F') node.layoutSizingHorizontal = 'FIXED';
    if (far(node.height, t.b[3]) && t.t === 'F') node.layoutSizingVertical = 'FIXED';
    node.resize(Math.max(far(node.width, t.b[2]) ? t.b[2] : node.width, 0.01), Math.max(far(node.height, t.b[3]) ? t.b[3] : node.height, 0.01));
    report.held = (report.held ?? 0) + 1;
  }
  if (t.t !== 'F') return;
  // Kabı bir ara küçülen, iki kenara yaslı parça ters döner: yeri doğru görünür, çizimi aynalanır.
  for (const [n, kid] of kids) if (!kid.turn && (n.relativeTransform[0][0] < 0 || n.relativeTransform[1][1] < 0)) n.relativeTransform = [[1, 0, kid.b[0] - t.b[0]], [0, 1, kid.b[1] - t.b[1]]];
  const spots = kids.filter(([, kid]) => !kid.turn).map(([n, kid]) => [n, kid, kid.b[0] - t.b[0], kid.b[1] - t.b[1]]);
  const off = spots.filter(([n, , x, y]) => far(n.x, x) || far(n.y, y));
  if (!off.length) return;
  if (off.some(([, kid]) => !kid.abs)) {
    const size = [node.width, node.height];
    node.layoutSizingHorizontal = 'FIXED';
    node.layoutSizingVertical = 'FIXED';
    node.resize(...size);
    for (const [n, kid] of spots) if (!kid.abs) {
      const own = [n.width, n.height];
      n.layoutPositioning = 'ABSOLUTE';
      if (Math.abs(n.width - own[0]) > 0.5) n.resize(...own);
    }
  }
  for (const [n, , x, y] of spots) if (n.layoutPositioning === 'ABSOLUTE') [n.x, n.y] = [x, y];
  report.placed = (report.placed ?? 0) + 1;
};
