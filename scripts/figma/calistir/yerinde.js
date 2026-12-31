/* global figma, data, variable, paint, pageOf, outOfTime */
// Figma'nın içinde çalışır: dönüştürücünün kuramadığı ayrıntıları kümenin içinde düzeltir. Katman ve varyant kimliği değişmez.
// Her düzeltme son hâli yazar; yeniden koşunca aynı yere gelir. `bilesenler.ts --koru` kümenin içini yenilerse bu yük yeniden koşulur.
const { name } = data;
const page = await pageOf(name);
const set = page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] }).find((n) => n.name === name && n.parent.type !== 'COMPONENT_SET');
const all = (n, test) => n.findAll(typeof test === 'string' ? (x) => x.name === test : test);
const one = (n, test) => n.findOne(typeof test === 'string' ? (x) => x.name === test : test);
/** Akışın dışında kalan ve kabıyla büyüyen parça bağ istemez; sabit boy ölçülen değişkene bağlanır. */
const measured = async (value) => {
  const v = String(+value.toFixed(2)).replace('.', '-');
  const key = `olculen/ortak-${v}`;
  try {
    return await variable(key);
  } catch {
    const model = await variable('olculen/image/kok-boy-96');
    const made = figma.variables.createVariable(key, await figma.variables.getVariableCollectionByIdAsync(model.variableCollectionId), 'FLOAT');
    made.setValueForMode(Object.keys(model.valuesByMode)[0], +value.toFixed(2));
    made.scopes = [];
    made.hiddenFromPublishing = true;
    made.description = model.description;
    for (const [platform, text] of Object.entries(model.codeSyntax)) made.setVariableCodeSyntax(platform, text);
    variables.set(key, made);
    return made;
  }
};
const size = async (node, width, height) => {
  if (width !== undefined && 'layoutSizingHorizontal' in node) node.layoutSizingHorizontal = 'FIXED';
  if (height !== undefined && 'layoutSizingVertical' in node) node.layoutSizingVertical = 'FIXED';
  if (width !== undefined) node.setBoundVariable('width', await measured(width));
  if (height !== undefined) node.setBoundVariable('height', await measured(height));
};
const free = (node) => {
  for (const key of ['width', 'height']) if (node.boundVariables?.[key]) node.setBoundVariable(key, null);
};
/** Merkezi verilen yerde, CSS açısıyla döndürür. */
const turn = (node, cx, cy, css) => {
  const a = (css * Math.PI) / 180;
  const [c, s, w, h] = [Math.cos(a), Math.sin(a), node.width / 2, node.height / 2];
  node.relativeTransform = [[c, -s, cx - (w * c - h * s)], [s, c, cy - (w * s + h * c)]];
};
const absolute = (node, x, y) => {
  node.layoutPositioning = 'ABSOLUTE';
  if (x !== undefined) node.x = x;
  if (y !== undefined) node.y = y;
};
const frame = (parent, title, at) => {
  const node = figma.createFrame();
  node.name = title;
  node.fills = [];
  node.clipsContent = false;
  parent.insertChild(at, node);
  return node;
};
const fonts = async (node) => {
  for (const t of node.type === 'TEXT' ? [node] : node.findAllWithCriteria({ types: ['TEXT'] })) for (const f of t.getStyledTextSegments(['fontName'])) await figma.loadFontAsync(f.fontName);
};
/** Yazının tek satırdaki eni. */
const natural = async (text) => {
  const copy = text.clone();
  figma.currentPage.appendChild(copy);
  await fonts(copy);
  copy.textAutoResize = 'WIDTH_AND_HEIGHT';
  const { width } = copy;
  copy.remove();
  return Math.ceil(width * 100) / 100;
};
const swap = async (title) => {
  const assets = figma.root.children.find((x) => bare(x.name) === 'Çizimler');
  await assets.loadAsync();
  return assets.findAllWithCriteria({ types: ['COMPONENT'] }).find((x) => x.name === title);
};
const corners = ['topLeftRadius', 'topRightRadius', 'bottomRightRadius', 'bottomLeftRadius'];

/** Boş karo yatık durur; karo, yazı ve düğme aynı akıştadır. */
async function emptyPlace(c, side, mark, token) {
  const group = c.children.find((x) => x.name === 'grup');
  if (group) {
    for (const [i, kid] of [...group.children].entries()) c.insertChild(i, kid);
    group.remove();
  }
  for (const kid of c.children) if (['text', 'button', 'action', 'yer', 'place'].includes(kid.name)) kid.layoutPositioning = 'AUTO';
  let spot = c.children.find((x) => x.name === 'yer');
  if (!spot) {
    spot = frame(c, 'yer', 0);
    spot.appendChild(one(c, 'place'));
  }
  await size(spot, side, side);
  const place = one(spot, 'place');
  free(place);
  await size(place, side, side);
  const icon = one(place, 'icon');
  free(icon);
  icon.resize(mark, mark);
  icon.setBoundVariable('width', await variable(token));
  icon.setBoundVariable('height', await variable(token));
  turn(place, side / 2, side / 2, -8);
  place.dashPattern = [6, 6];
  const text = one(c, 'text');
  await fonts(text);
  text.layoutSizingHorizontal = 'FILL';
  for (const t of text.findAllWithCriteria({ types: ['TEXT'] })) {
    if (t.parent !== text) continue;
    t.textAutoResize = 'HEIGHT';
    t.layoutSizingHorizontal = 'FILL';
    t.textAlignHorizontal = 'CENTER';
  }
  free(c);
  c.primaryAxisAlignItems = 'MIN';
  c.layoutSizingVertical = 'HUG';
}
const fixes = {
  /** Etiketle açıklama kendi boyunda durur; kapalı açıklama boyu belirlemez. */
  async Switch(c) {
    const text = one(c, 'text');
    await fonts(text);
    // Anahtar satırından uzundur: satır onu kesmez.
    for (const n of all(c, (x) => x.name === 'row' || x.name === 'yer')) n.clipsContent = false;
    text.layoutSizingVertical = 'HUG';
    const description = one(text, 'description');
    description.layoutSizingHorizontal = 'FILL';
    description.textAutoResize = 'HEIGHT';
    description.layoutSizingVertical = 'HUG';
  },
  async Checkbox(c, q) {
    if (q.hideLabel === 'true') {
      // Etiketi görünmeyen kutuda odak halkası yalnızca kutunun çevresindedir.
      const ring = c.children.find((x) => x.name === 'after');
      if (ring) ring.visible = false;
      return;
    }
    const choice = one(c, 'choice');
    await fonts(c);
    let row = choice.children.find((x) => x.name === 'row');
    const text = one(c, 'text');
    if (!row) {
      row = frame(choice, 'row', choice.children.length);
      row.layoutMode = 'HORIZONTAL';
      row.primaryAxisAlignItems = 'MIN';
      row.counterAxisAlignItems = 'MIN';
      const gap = choice.boundVariables.itemSpacing;
      for (const kid of choice.children.filter((x) => x.name === 'control' || x.name === 'text')) row.appendChild(kid);
      if (gap) row.setBoundVariable('itemSpacing', await figma.variables.getVariableByIdAsync(gap.id));
      choice.layoutMode = 'VERTICAL';
      choice.primaryAxisAlignItems = 'CENTER';
      choice.counterAxisAlignItems = 'MIN';
      row.layoutSizingVertical = 'HUG';
    }
    const label = one(text, 'label');
    const said = c.children.find((x) => x.name === 'said');
    const words = said && said.visible ? said.findAllWithCriteria({ types: ['TEXT'] }).filter((t) => t.visible) : [];
    const ends = [row.itemSpacing + one(c, 'control').width + (await natural(label))];
    for (const w of words) ends.push(40 + (await natural(w)));
    c.layoutSizingHorizontal = 'FIXED';
    c.resize(Math.max(...ends), c.height);
    c.layoutSizingVertical = 'HUG';
    choice.layoutSizingVertical = 'HUG';
    for (const n of [choice, row, text]) n.layoutSizingHorizontal = 'FILL';
    for (const t of text.children) {
      t.textAutoResize = 'HEIGHT';
      t.layoutSizingHorizontal = 'FILL';
    }
  },
  /** Kap büyüyünce resim de büyür: çizimin boyu bağlı değil, kabın kenarlarına tutunur. */
  async Image(c) {
    const art = one(c, 'art');
    if (!art) return;
    free(art);
    art.constraints = { horizontal: 'STRETCH', vertical: 'STRETCH' };
    art.resize(c.width, c.height);
    absolute(art, 0, 0);
  },
  async ProcessFrames(c) {
    const pictures = all(c, (x) => x.type === 'INSTANCE' && x.name === 'image');
    for (const [i, picture] of pictures.entries()) {
      const drawn = await swap(`foto/lake-van-${(i % 4) + 1}.webp`);
      const art = one(picture, 'art');
      if (art && drawn && (await art.getMainComponentAsync())?.id !== drawn.id) art.swapComponent(drawn);
    }
  },
  /** Resim kabın enini doldurur, taşanı kesilir. */
  async SceneCard(c, q) {
    if (q.size === 'lg') return;
    const place = one(c, 'place');
    const svg = one(place, 'svg');
    const { width, height } = place;
    await size(place, undefined, height);
    place.clipsContent = true;
    free(svg);
    absolute(svg);
    const tall = (width * 9) / 16;
    svg.resize(width, tall);
    svg.x = 0;
    svg.y = (height - tall) / 2;
    svg.constraints = { horizontal: 'SCALE', vertical: 'SCALE' };
    // Şerit boyunda buton solda durur, resim yanından başlar.
    if (q.size === 'fill') one(c, 'listen').layoutSizingHorizontal = 'HUG';
  },
  async EmptyState(c, q) {
    if (q.character !== 'undefined') return;
    const big = q.size === 'lg';
    await emptyPlace(c, big ? 96 : 72, big ? 48 : 32, big ? 'size/icon/lg' : 'size/icon/md');
    for (const k of ['paddingTop', 'paddingBottom']) c.setBoundVariable(k, await variable(`empty-state/padding/${q.size}`));
    c.setBoundVariable('itemSpacing', await variable('empty-state/gap'));
    for (const kid of c.children) if (kid.name !== 'yer') kid.layoutSizingHorizontal = 'FILL';
    for (const kid of c.children) if (kid.name !== 'yer') kid.layoutSizingVertical = 'HUG';
  },
  async OfflineState(c, q) {
    if (q.size === 'md') await emptyPlace(c, 72, 32, 'size/icon/md');
  },
  async PassportPage(c, q) {
    if (q.children !== 'false' || q.kap !== 'wide') return;
    const stamps = one(c, 'stamps');
    const row = stamps.children.find((x) => x.name === 'row');
    if (row) {
      for (const [i, kid] of [...row.children].entries()) stamps.insertChild(i, kid);
      row.remove();
    }
    const at = [[2.3, -0.6], [291.7, 61.8], [552.1, 13.8], [16.2, 445.2]];
    for (const [i, kid] of stamps.children.entries()) absolute(kid, ...at[i]);
  },
  /** Yazı kartın dibinde durur. */
  async GameCard(c, q) {
    if (q.size !== 'md') return;
    const card = one(c, 'card');
    const text = one(card, 'text');
    text.primaryAxisAlignItems = 'MAX';
    text.layoutSizingVertical = 'FILL';
  },
  async Table(c, q) {
    if (q.kap !== 'wide') return;
    const cols = one(c, 'colgroup')?.children;
    for (const line of all(c, (x) => (x.name === 'row' || x.name === 'head') && x.type === 'FRAME')) {
      const cells = line.children.filter((x) => x.visible && x.layoutPositioning === 'AUTO');
      for (const [i, cell] of cells.entries()) {
        if (cell.type !== 'FRAME' || cell.layoutMode !== 'VERTICAL') continue;
        cell.primaryAxisAlignItems = 'CENTER';
        if (!cols || cols.length !== cells.length) continue;
        if (cols[i].layoutSizingHorizontal === 'FILL') {
          free(cell);
          cell.layoutSizingHorizontal = 'FILL';
          cell.layoutSizingVertical = 'HUG';
          cell.setBoundVariable('minHeight', await variable(`table/row/${q.size}`));
        } else await size(cell, cols[i].width);
        if (i === cells.length - 1) cell.counterAxisAlignItems = 'MAX';
      }
    }
  },
  /** Haber yazısının eni kadardır, 342'yi geçince satıra kayar. */
  async Toast(c, q) {
    const text = one(c, 'text');
    await fonts(text);
    const title = text.findAllWithCriteria({ types: ['TEXT'] })[0];
    const rest = 18 + 18 + (q.tone === 'neutral' ? 0 : 40 + 16) + (q.onClose === 'true' ? 48 : 0);
    c.layoutSizingHorizontal = 'FIXED';
    c.resize(Math.min(342, rest + (await natural(title))), c.height);
    c.layoutSizingVertical = 'HUG';
    text.layoutSizingVertical = 'HUG';
    const left = one(c, 'time-line') && one(one(c, 'time-line'), 'fill');
    if (left) {
      free(left);
      left.resize(0.6 * c.width, left.height);
      left.constraints = { horizontal: 'SCALE', vertical: 'MAX' };
    }
    const description = one(text, 'description');
    if (description) {
      description.textAutoResize = 'HEIGHT';
      description.layoutSizingHorizontal = 'FILL';
      description.layoutSizingVertical = 'HUG';
    }
  },
  /** Dikey çizgi boyunu yanındakilerden alır; tek başınayken de görünsün diye ana bileşenin bir boyu vardır. */
  async Divider(c, q) {
    if (q.orientation !== 'vertical') return;
    c.layoutSizingVertical = 'FIXED';
    c.setBoundVariable('height', await measured(48));
  },
  /** Onay işareti odak halkasının üstündedir. */
  async MemoryTile(c, q) {
    if (q.state !== 'focus') return;
    const ring = one(c, 'focus-ring');
    const { x, y } = ring;
    ring.parent.insertChild(0, ring);
    absolute(ring, x, y);
  },
  async Chip(c, q) {
    if (q.onRemove !== 'true' || q.selected !== 'false' || q.icon !== 'false') return;
    const main = one(c, 'main');
    main.setBoundVariable('paddingRight', await measured(16));
  },
  /** Çubuk tek parçadır, iki ucu yuvarlaktır. */
  async Waveform(c, q) {
    if (q.size !== 'lg') return;
    for (const bar of c.children.filter((x) => x.name === 'bar')) {
      const body = one(bar, 'body');
      if (!body) continue;
      for (const x of bar.children.filter((x) => x.name === 'bar')) x.remove();
      free(body);
      absolute(body, 0, 0);
      body.resize(bar.width, bar.height);
      body.constraints = { horizontal: 'STRETCH', vertical: 'STRETCH' };
      for (const k of corners) body.setBoundVariable(k, await variable('radius/full'));
    }
  },
  async SpeakButton(c, q) {
    if (q.phase !== 'listening') return;
    const [ring, press] = [one(c, 'ring'), one(c, 'press')];
    if (!ring) return;
    free(ring);
    await size(ring, press.width * 1.12, press.height * 1.12);
  },
  /** Dikeyde çizgi dairenin altında, ortada iner. */
  async Stepper(c, q) {
    if (q.orientation !== 'vertical') return;
    for (const line of all(c, (x) => x.name === 'line' && x.parent.name === 'rail')) {
      line.parent.counterAxisAlignItems = 'CENTER';
      line.layoutSizingHorizontal = 'FIXED';
      line.setBoundVariable('width', await variable('stepper/line'));
      const fill = one(line, 'fill');
      if (fill.layoutPositioning === 'ABSOLUTE') continue;
      fill.layoutSizingHorizontal = 'FILL';
    }
  },
  /** Tek kalan şık, eşi varmış gibi yarım durur. */
  async AnswerGroup(c, q) {
    const lone = c.children.find((x) => x.type === 'INSTANCE' && x.name === 'answer-option');
    if (q.layout === 'grid' && lone) {
      const model = c.children.find((x) => x.name === 'row');
      const row = frame(c, 'row', c.children.indexOf(lone));
      row.layoutMode = 'HORIZONTAL';
      const gap = model.boundVariables.itemSpacing;
      if (gap) row.setBoundVariable('itemSpacing', await figma.variables.getVariableByIdAsync(gap.id));
      else row.itemSpacing = model.itemSpacing;
      row.layoutSizingHorizontal = 'FILL';
      row.layoutSizingVertical = 'HUG';
      row.appendChild(lone);
      free(lone);
      lone.layoutSizingHorizontal = 'FILL';
      const rest = frame(row, 'yer', 1);
      rest.resize(10, 10);
      rest.layoutSizingHorizontal = 'FILL';
      rest.layoutSizingVertical = 'FILL';
      const label = one(lone, 'label');
      await fonts(label);
      label.textAutoResize = 'WIDTH_AND_HEIGHT';
    }
    // Figma kalan yeri iç boşluğu ayırdıktan sonra bölüşür: boş hücrenin de aynı iç boşluğu olur.
    for (const row of c.children.filter((x) => x.name === 'row')) {
      const [first, rest] = [row.children[0], row.children.find((k) => k.name === 'yer')];
      if (!rest) continue;
      if (rest.layoutMode === 'NONE') rest.layoutMode = 'HORIZONTAL';
      rest.layoutSizingHorizontal = 'FILL';
      rest.layoutSizingVertical = 'FILL';
      for (const k of ['paddingLeft', 'paddingRight']) {
        const id = first.boundVariables[k]?.id;
        if (id) rest.setBoundVariable(k, await figma.variables.getVariableByIdAsync(id));
        else rest[k] = first[k];
      }
    }
    const hint = c.children.find((x) => x.name === 'keyboard-hint');
    if (hint) {
      hint.y = c.height + 16;
      hint.constraints = { horizontal: 'CENTER', vertical: 'MAX' };
    }
  },
  /** Yazı şıkkın ortasındadır; en az boy yazıdan uzun olunca yukarıda kalmaz. */
  async AnswerOption(c, q) {
    if (q.layout === 'grid' && c.layoutMode === 'VERTICAL') c.primaryAxisAlignItems = 'CENTER';
  },
  async DateRangePicker(c) {
    const foot = one(c, 'panel-foot');
    const words = foot && one(foot, 'words');
    if (!words) return;
    words.parent.layoutWrap = 'NO_WRAP';
    free(words);
    words.layoutSizingHorizontal = 'FILL';
  },
  async DayDone(c, q, i) {
    if (i) return;
    const key = Object.keys(set.componentPropertyDefinitions).find((k) => k.startsWith('description?'));
    if (key) set.editComponentProperty(key, { defaultValue: true });
  },
  /** Bitişik düğmelerde yalnızca dıştaki köşeler düğmenin kendi köşesidir; alt alta duranlar en az dokunma boyundadır. */
  async ButtonGroup(c, q) {
    if (q.layout !== 'joined') return;
    const kids = c.children.filter((x) => x.type === 'INSTANCE' && x.visible);
    const inner = await variable('button-group/radius');
    const outer = await variable(q.shape === 'pill' ? 'radius/full' : `button/radius/${q.size}`);
    const upright = q.orientation === 'vertical';
    for (const [i, kid] of kids.entries()) {
      const [first, last] = [i === 0, i === kids.length - 1];
      const own = upright ? [first, first, last, last] : [first, last, last, first];
      for (const n of [kid, ...kid.children.filter((x) => x.type === 'RECTANGLE')]) for (const [at, k] of corners.entries()) n.setBoundVariable(k, own[at] ? outer : inner);
      if (upright && kid.height < 48) kid.setBoundVariable('minHeight', await variable('size/touch'));
    }
  },
  async Celebration(c, q) {
    if (q.kind === 'task') {
      const surface = one(one(c, (x) => x.name === 'button' && x.type === 'INSTANCE'), 'surface');
      surface.fills = [await paint('fill/inverse/default')];
      const reward = one(one(c, 'part'), (x) => x.type === 'VECTOR');
      if (reward) reward.fills = [await paint('text/default')];
    } else if (q.kap === 'wide') {
      const scene = one(c, 'scene');
      const character = scene.children.find((x) => /character/.test(x.name));
      if (character && scene.children.at(-1) !== character) {
        const { x, y } = character;
        if (character.layoutPositioning === 'ABSOLUTE') {
          scene.appendChild(character);
          absolute(character, x, y);
        } else return scene.children.map((k) => `${k.name} ${k.layoutPositioning}`).join();
      }
      return scene.children.map((k) => k.name).join();
    }
  },
  /** Seçilemeyen gün çizilidir. */
  async Calendar(c, q) {
    if (q.isUnavailable !== 'true') return;
    for (const line of all(c, (x) => x.name === 'tr' || x.name === 'week')) {
      const days = line.children.filter((x) => /^day/.test(x.name));
      for (const day of days.slice(-2)) {
        const n = one(day, 'number');
        if (!n) continue;
        await fonts(n);
        n.textDecoration = 'STRIKETHROUGH';
      }
    }
  },
  async FeedbackBar(c, q) {
    if (q.kind !== 'revealed') return;
    const action = one(c, (x) => x.name === 'action' && x.type === 'INSTANCE');
    if (action?.componentProperties.state) action.setProperties({ state: 'default' });
  },
  async FileUpload(c) {
    const zone = one(c, 'zone');
    if (!zone) return;
    const surface = one(zone, 'surface');
    if (surface.strokes.length) surface.dashPattern = [6, 6];
    if (zone.parent.layoutSizingVertical !== 'FIXED') return;
    // Basılı hâl 2 px iner; kabı uzatmaz.
    free(zone.parent);
    zone.parent.layoutSizingVertical = 'HUG';
    const still = kids.find((k) => k.name === c.name.replace('state=pressed', 'state=default'));
    c.setBoundVariable('itemSpacing', await figma.variables.getVariableByIdAsync(still.boundVariables.itemSpacing.id));
    surface.y = 2;
    one(zone, 'before').y = 4;
  },
  async QRCode(c) {
    const text = one(one(c, 'caption'), (x) => x.type === 'TEXT');
    await fonts(text);
    text.letterSpacing = { unit: 'PIXELS', value: 2 };
  },
  /** Sayı değişince çubuk kıpırdamasın diye sayının yeri sabittir; uçtaki iz yürüdüğü yöne döner. */
  /** Yanında "6 / 10" yazan çubuk 6 / 10 kadar doludur. */
  async ProgressBar(c) {
    if (c.variantProperties.value !== 'number') return;
    const track = one(c, 'track');
    const fill = one(track, 'fill');
    fill.x = -0.4 * track.width;
    fill.constraints = { ...fill.constraints, horizontal: 'SCALE' };
  },
  async LessonProgress(c) {
    const count = c.findAllWithCriteria({ types: ['TEXT'] }).find((t) => t.name === 'span');
    await fonts(count);
    const track = one(c, 'track');
    count.textAutoResize = 'HEIGHT';
    count.textAlignHorizontal = 'RIGHT';
    count.setBoundVariable('width', await measured(53.89));
    const fill = one(track, 'fill');
    free(fill);
    fill.resize(track.width, fill.height);
    fill.x = 0.6 * track.width - fill.width;
    const walker = one(fill, 'walker');
    walker.x = fill.width - walker.width - 2;
    const emblem = one(one(fill, 'walker'), 'emblem');
    absolute(emblem);
    turn(emblem, 8, 8, 90);
  },
  async SideNavigation(c) {
    for (const corner of all(c, (x) => x.name === 'corner' && x.parent.name === 'indicator')) {
      corner.layoutSizingHorizontal = 'FIXED';
      const shift = await measured(6.23);
      corner.setBoundVariable('width', await measured(12.47));
      corner.setBoundVariable('paddingLeft', shift);
      corner.setBoundVariable('paddingBottom', shift);
    }
  },
  async CharacterStage(c, q) {
    if (q.motion !== 'stamp' || q.size !== 'xl' || q.pose !== 'istanbul') return;
    const at = one(c, 'frame');
    at.y = 217 - at.height / 2;
  },
  /** Okunan iki beceri dolu, öbürleri ve ayanın kendisi açık. */
  async SkillProgress(c) {
    const emblem = one(c, 'emblem');
    for (const v of emblem.findAllWithCriteria({ types: ['VECTOR'] })) v.fills = [await paint(`skill-progress/${v.name === 'reading' || v.name === 'listening' ? 'full' : 'empty'}`)];
  },
  /** Mühür elde hafif yatık durur, odak halkası da onunla yatar. */
  async StampPress(c, q) {
    const wide = q.kap === 'wide';
    const u = wide ? 124.98 : 106.67;
    const sheet = one(c, 'sheet');
    const stamps = one(sheet, 'stamps');
    for (const row of stamps.children.filter((x) => x.name === 'row')) {
      for (const kid of [...row.children]) stamps.appendChild(kid);
      row.remove();
    }
    const { spots, seal: place } = data.stamps[q.kap][q.city];
    for (const [i, kid] of stamps.children.entries()) {
      if (kid.name === 'spot' && Math.abs(kid.width - u) > 1) {
        free(kid);
        kid.resize(u, kid.height);
      }
      absolute(kid, spots[i][0] - (kid.width - u) / 2, spots[i][1]);
    }
    const seal = one(one(sheet, 'paper'), 'stamp');
    seal.rotation = 0;
    turn(seal, ...place);
    // Basılmayı bekleyen mühür kâğıttan kalkıktır: biraz büyük ve yukarıda durur.
    const body = one(seal, 'body');
    body.rotation = 0;
    body.rescale((1.12 * u) / body.width);
    body.x = -0.06 * u;
    body.y = -0.18 * u;
    const [face, emblem] = [one(body, 'svg'), one(body, 'emblem')];
    face.relativeTransform = [[1, 0, 0], [0, 1, 0]];
    turn(emblem, body.width / 2, body.width / 2 - 0.0381 * body.width, 0);
  },
  async JourneyMap(c, q) {
    const wide = q.kap === 'wide';
    const road = one(c, 'road');
    const marks = road.children.filter((x) => x.name === 'frame' || x.name === 'emblem' || x.name === 'print');
    const list = data.prints[q.kap];
    if (marks.length !== list.length) return `iz ${marks.length}`;
    const pad = c.absoluteBoundingBox.x - road.absoluteBoundingBox.x;
    const top = c.absoluteBoundingBox.y - road.absoluteBoundingBox.y;
    for (const [i, mark] of marks.entries()) {
      const [cx, cy, angle] = list[i];
      let emblem = mark.name === 'emblem' ? mark : one(mark, 'emblem');
      if (mark !== emblem) {
        if (mark.opacity < 1) emblem.opacity = mark.opacity;
        road.insertChild(road.children.indexOf(mark), emblem);
        mark.remove();
      }
      if (road.layoutMode !== 'NONE') emblem.layoutPositioning = 'ABSOLUTE';
      emblem.rotation = 0;
      free(emblem);
      emblem.resize(wide ? 16 : 22, wide ? 12.8 : 17.6);
      turn(emblem, cx + pad, cy + top, angle);
      emblem.name = 'emblem';
    }
    // Boş durağın çizgisi durağın adıyla aynı renktedir.
    const ink = one(road, (x) => x.type === 'TEXT' && x.name === 'name').fills;
    for (const place of all(road, (x) => x.name === 'place')) for (const v of place.findAll((x) => Array.isArray(x.fills) && x.fills.some((f) => f.boundVariables?.color))) v.fills = ink;
    // Karakter bulunduğu durakta bekler; dar haritada yolun yönüne, sola bakar.
    const [cx, cy, wideness] = wide ? [231, 160.01, 96] : [240.83, 262.96, 132.27];
    let still = one(road, 'still');
    if (!still) {
      still = (await figma.getNodeByIdAsync('16:35')).createInstance();
      still.name = 'still';
      road.appendChild(still);
    }
    if (road.layoutMode !== 'NONE') still.layoutPositioning = 'ABSOLUTE';
    still.relativeTransform = [[1, 0, 0], [0, 1, 0]];
    still.rescale(wideness / still.width);
    const [x, y] = [cx + pad - wideness / 2, cy + top - wideness / 2];
    still.relativeTransform = wide ? [[1, 0, x], [0, 1, y]] : [[-1, 0, 2 * (cx + pad) - x], [0, 1, y]];
  },
  /** Halka yolun içinde kesilmesin diye onun üstünde durur. */
  async Carousel(c) {
    const ring = one(c, 'focus-ring');
    if (!ring) return;
    if (ring.parent !== c) c.appendChild(ring);
    absolute(ring);
    const track = one(c, 'track');
    ring.resize(track.width + 8, track.height);
    ring.x = -4;
    ring.y = -4;
    ring.constraints = { horizontal: 'STRETCH', vertical: 'MIN' };
  },
  /** Yan yana seçenekler başlıktan genişse kap onlara uyar. */
  async CheckboxGroup(c, q) {
    if (q.orientation !== 'horizontal') return;
    const choices = one(c, 'choices');
    await fonts(choices);
    // Eni içeriğe bırakılan zincirde her halka içeriğe uyar; biri kalan yeri beklerse 1 px'e iner.
    for (const choice of choices.children.filter((x) => 'children' in x && one(x, 'text')?.type === 'FRAME')) {
      const label = one(choice, 'label');
      label.textAutoResize = 'WIDTH_AND_HEIGHT';
      one(choice, 'text').layoutSizingHorizontal = 'HUG';
      choice.layoutSizingHorizontal = 'HUG';
    }
    choices.layoutSizingHorizontal = 'HUG';
    if (choices.parent !== c) choices.parent.layoutSizingHorizontal = 'HUG';
  },
  RadioGroup: (c, q) => fixes.CheckboxGroup(c, q),
  /** Açıklama açılınca üstünde ve altında 4 px yer kalır; basılmayan satırda basma zemini görünmez. */
  async ListItem(c, q) {
    const row = c.children.find((x) => x.name === 'row');
    const body = one(row, 'body');
    if (q.size !== 'sm') {
      if (!body.children.some((x) => x.name === 'yer')) {
        const shown = Object.keys(set.componentPropertyDefinitions).find((k) => k.startsWith('description?'));
        for (const k of ['paddingTop', 'paddingBottom']) row.setBoundVariable(k, await variable('list-item/inset'));
        for (const at of [0, body.children.length + 1]) {
          const gap = frame(body, 'yer', at);
          gap.resize(10, 4);
          gap.layoutSizingHorizontal = 'FILL';
          gap.componentPropertyReferences = { visible: shown };
        }
      }
      for (const gap of body.children.filter((x) => x.name === 'yer')) gap.setBoundVariable('height', await measured(4));
    }
    await fixes.ChildRow(c, q);
  },
  async ChildRow(c, q) {
    const state = q.onPress === 'false' && one(c, 'state');
    if (state) state.opacity = 0;
  },
};

const report = { name, n: 0, errors: [], notes: new Set() };
if (!fixes[name]) throw new Error(`${name}: düzeltmesi yok`);
const key = `${name}`;
const mark = page.children.find((x) => x.name === `yerinde.${key}`);
let index = mark ? Number(mark.width) - 1 : 0;
mark?.remove();
const kids = set.type === 'COMPONENT_SET' ? set.children : [set];
for (; index < kids.length; index++) {
  if (outOfTime()) {
    const stop = figma.createFrame();
    stop.name = `yerinde.${key}`;
    stop.resize(index + 1, 1);
    return { name, index, of: kids.length, done: false };
  }
  const c = kids[index];
  const q = Object.fromEntries(c.name.split(', ').map((x) => x.split('=')));
  try {
    const note = await fixes[name](c, q, index);
    if (note) report.notes.add(note);
    report.n++;
  } catch (e) {
    report.errors.push(`${c.name.slice(0, 80)}: ${String(e.message ?? e).slice(0, 160)}`);
  }
}
const sizes = {};
for (const c of kids) (sizes[`${Math.round(c.width)}×${Math.round(c.height)}`] ??= []).push(c.name.replace(/\w+=/g, ''));
return { ...report, notes: [...report.notes], errors: report.errors.slice(0, 5), errorCount: report.errors.length, sizes: Object.entries(sizes).slice(0, 10).map(([k, v]) => `${k} ×${v.length} ${v[0].slice(0, 40)}`) };
