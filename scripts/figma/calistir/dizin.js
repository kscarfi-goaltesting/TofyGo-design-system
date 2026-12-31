// Dosyanın giriş sayfaları: kapak, rehber, değişiklik günlüğü, bölüm başlıkları ve küçük resimli grup dizinleri.
// Sayfanın içindeki `dizin` çerçevesi her koşuda yeniden kurulur, sayfada başka ne varsa ona dokunulmaz.
const temp = figma.root.children.find((x) => x.name === 'yük (geçici)');
await temp.loadAsync();
const mark = childOf(temp, `ilerleme.dizin.${digest(JSON.stringify(data))}`, () => figma.createFrame());
if (!mark.children.length) mark.appendChild(figma.createFrame());
let at = Number(mark.children[0].name) || 0;
const out = [];
const pageBy = (name) => figma.root.children.find((x) => bare(x.name) === name);
const link = async (parent, text, target, style = 'body-strong') => {
  const node = await words(parent, text, style, 'text/link');
  const page = pageBy(target);
  if (page) node.hyperlink = { type: 'NODE', value: page.id };
  else out.push(`sayfa yok: ${target}`);
  return node;
};
/** Belge kapağındaki özet: metin yeniden yazılmaz, yerinden okunur. */
const summaryOf = async (name) => {
  const page = pageBy(name);
  await page.loadAsync();
  const texts = page.children.find((n) => n.name === 'belge')?.findOne((n) => n.name === 'bolum/kapak')?.children.filter((n) => n.type === 'TEXT') ?? [];
  return texts.length > 1 && texts.at(-1).characters !== name ? texts.at(-1).characters : '';
};
const make = {
  async kapak(sheet, page) {
    sheet.remove();
    const cover = figma.createFrame();
    cover.name = 'dizin';
    page.appendChild(cover);
    cover.resize(1280, 720);
    cover.clipsContent = true;
    cover.fills = [await paint('tone/brand/surface')];
    const left = stack('yazılar', 'VERTICAL', 0, cover);
    await gap(left, 'space/xl');
    Object.assign(left, { x: 96, y: 112 });
    const logo = pageBy('Logo');
    await logo.loadAsync();
    const lockup = logo.findOne((n) => n.type === 'COMPONENT' && n.name === 'lockup/horizontal-on-dark').createInstance();
    left.appendChild(lockup);
    const block = stack('ad', 'VERTICAL', 0, left);
    await gap(block, 'space/sm');
    const title = await words(block, 'Design System', 'display/wide/child', 'text/on-primary');
    title.name = 'başlık';
    for (const line of data.cover) await words(block, line, 'card/wide/child', 'text/on-primary');
    const poses = pageBy('Tofy');
    await poses.loadAsync();
    const tofy = poses.findOne((n) => n.type === 'COMPONENT' && n.name === 'tofy/hello').createInstance();
    cover.appendChild(tofy);
    tofy.rescale(2.6);
    Object.assign(tofy, { x: 600, y: 720 - tofy.height + 60 });
    return cover;
  },
  async rehber(sheet) {
    await head(sheet, 'TofyGo Design System', 'Dosya rehberi', 'Aradığınız sayfaya buradan gidin.');
    const steps = await words(sheet, data.steps.join('\n'), 'body');
    steps.setRangeListOptions(0, steps.characters.length, { type: 'ORDERED' });
    steps.setBoundVariable('paragraphSpacing', await variable('space/xs'));
    wrapped(steps);
    for (const { title, names } of data.sections) {
      const box = stack(title, 'VERTICAL', 0, sheet);
      box.layoutSizingHorizontal = 'FILL';
      await gap(box, 'space/sm');
      await words(box, title, 'card/wide/child');
      const row = tidy(figma.createAutoLayout('HORIZONTAL', { layoutWrap: 'WRAP' }));
      row.name = 'bağlantılar';
      box.appendChild(row);
      row.layoutSizingHorizontal = 'FILL';
      await gap(row, 'space/sm');
      row.setBoundVariable('counterAxisSpacing', await variable('space/sm'));
      for (const name of names) {
        const pill = stack('bağlantı', 'HORIZONTAL', 0, row);
        pill.fills = [await paint('surface/sunken')];
        await pad(pill, 'space/xs', 'space/sm');
        await round(pill, 'radius/inner');
        await link(pill, name.replace(/^\d\d |^Ekran: /, ''), name);
      }
    }
  },
  async gunluk(sheet) {
    await head(sheet, 'TofyGo Design System', 'Değişiklik günlüğü', 'Büyük sürüm eski kodu bozabilir. Ara sürüm yenilik getirir. Küçük sürüm kusur düzeltir.');
    const list = stack('tablo', 'VERTICAL', 0, sheet);
    list.layoutSizingHorizontal = 'FILL';
    const wide = [100, 120, 130, 260];
    for (const [i, cells] of [['Sürüm', 'Tür', 'Tarih', 'Bileşen', 'Açıklama'], ...data.log].entries()) {
      const row = stack('satır', 'HORIZONTAL', 0, list);
      row.layoutSizingHorizontal = 'FILL';
      await pad(row, 'space/md', null);
      await gap(row, 'space/md');
      row.strokes = [await paint('border/divider')];
      row.strokeWeight = 0;
      row.setBoundVariable('strokeBottomWeight', await variable('line-width/divider'));
      for (const [j, text] of cells.entries()) {
        const node = await words(row, text.replaceAll('`', ''), !i || j === 0 || j === 3 ? 'helper-strong' : 'helper', !i ? 'text/soft' : 'text/default');
        if (wide[j]) {
          node.textAutoResize = 'HEIGHT';
          node.resize(wide[j], node.height);
        } else wrapped(node);
      }
    }
  },
  async liste(sheet, page, { title, text, names }) {
    await head(sheet, 'TofyGo Design System', title, text);
    const list = stack('tablo', 'VERTICAL', 0, sheet);
    list.layoutSizingHorizontal = 'FILL';
    for (const name of names) {
      const row = stack('satır', 'HORIZONTAL', 0, list);
      row.layoutSizingHorizontal = 'FILL';
      await pad(row, 'space/sm', null);
      await gap(row, 'space/md');
      row.strokes = [await paint('border/divider')];
      row.strokeWeight = 0;
      row.setBoundVariable('strokeBottomWeight', await variable('line-width/divider'));
      const own = await link(row, name.replace(/^\d\d |^Ekran: /, ''), name);
      own.textAutoResize = 'HEIGHT';
      own.resize(280, own.height);
      wrapped(await words(row, data.notes[name] ?? ((await summaryOf(name)) || ' '), 'body'));
    }
  },
  async kartlar(sheet, page, { title, names }) {
    await head(sheet, 'Bileşenler', title, `${names.length} bileşen. Ada tıklayınca sayfası açılır.`);
    const grid = tidy(figma.createAutoLayout('HORIZONTAL', { layoutWrap: 'WRAP' }));
    grid.name = 'kartlar';
    sheet.appendChild(grid);
    grid.resize(4 * 360 + 3 * 40, 10);
    grid.layoutSizingHorizontal = 'FIXED';
    grid.layoutSizingVertical = 'HUG';
    await gap(grid, 'space/lg');
    grid.setBoundVariable('counterAxisSpacing', await variable('space/xl'));
    for (const name of names) {
      const home = pageBy(name);
      await home.loadAsync();
      const set = home.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] }).find((n) => n.name === name && n.parent.type !== 'COMPONENT_SET');
      const card = stack(name, 'VERTICAL', 0, grid);
      card.resize(360, 10);
      card.layoutSizingHorizontal = 'FIXED';
      card.layoutSizingVertical = 'HUG';
      await gap(card, 'space/xs');
      const stage = stack('önizleme', 'VERTICAL', 0, card);
      stage.resize(360, 240);
      stage.layoutSizingHorizontal = 'FILL';
      stage.layoutSizingVertical = 'FIXED';
      stage.primaryAxisAlignItems = stage.counterAxisAlignItems = 'CENTER';
      stage.fills = [await paint('surface/canvas')];
      stage.clipsContent = true;
      await round(stage, 'radius/inner');
      if (set && visible(set.defaultVariant ?? set)) {
        let main = set;
        if (set.type === 'COMPONENT_SET') {
          const base = { ...set.defaultVariant.variantProperties, ...(set.defaultVariant.variantProperties.kap ? { kap: 'narrow' } : {}) };
          const plain = set.children.find((c) => Object.entries(base).every(([k, v]) => c.variantProperties[k] === v)) ?? set.defaultVariant;
          // Tam ekran boyundaki varsayılan kutuda okunmaz: tek ekseni değişen, sığan varyant varsa o gösterilir.
          main = plain.height <= 700 ? plain : (set.children.find((c) => c.height <= 700 && Object.entries(plain.variantProperties).filter(([k, v]) => c.variantProperties[k] !== v).length === 1) ?? plain);
        }
        const node = main.createInstance();
        stage.appendChild(node);
        const fit = Math.min(1, 312 / node.width, 200 / node.height);
        if (fit < 1) {
          // Kopyanın içinde ölçülen parça küçülürken yerinden oynayabilir: oynadıysa küçük resim bağsız çizilir.
          const spots = () => {
            const edge = (stage.children[0] ?? node).absoluteBoundingBox;
            return stage.findAll((n) => n.absoluteBoundingBox && n !== stage.children[0]).map((n) => n.absoluteBoundingBox.x - edge.x);
          };
          const before = spots();
          node.rescale(fit);
          if (spots().some((x, i) => Math.abs(x - before[i] * fit) > 20)) {
            node.remove();
            const loose = main.createInstance().detachInstance();
            stage.appendChild(loose);
            loose.rescale(fit);
          }
        }
      } else await words(stage, set ? 'İçine ne koyarsanız onu gösterir.' : 'Görüntüsü yok, davranışı var.', 'helper', 'text/soft');
      await link(card, name, name);
      wrapped(await words(card, set?.description?.split('\n')[0] || (await summaryOf(name)) || ' ', 'helper', 'text/soft'));
    }
  },
};
for (; at < data.pages.length; at++) {
  if (Date.now() - started > data.limit) break;
  const job = data.pages[at];
  const page = pageBy(job.page);
  await figma.setCurrentPageAsync(page);
  for (const old of page.children.filter((n) => n.name === 'dizin')) old.remove();
  const sheet = await sheetOf(page, 'dizin', 1200);
  if (job.kind !== 'kartlar') {
    sheet.resize(1400, 100);
    sheet.layoutSizingHorizontal = 'FIXED';
    sheet.layoutSizingVertical = 'HUG';
  }
  const node = (await make[job.kind](sheet, page, job)) ?? sheet;
  Object.assign(node, { x: 0, y: 0 });
  out.push(`${job.page} ${Math.round(node.width)}x${Math.round(node.height)}`);
  mark.children[0].name = String(at + 1);
}
if (at >= data.pages.length) mark.remove();
return { at, of: data.pages.length, out };
