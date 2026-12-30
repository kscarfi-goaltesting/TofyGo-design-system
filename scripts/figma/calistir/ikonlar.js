// Her ikon bir bileşendir. Tek renkli parçaları tek katmanda birleşir ("shape"): ikon değiştirilince rengi korunur.
const page = await pageOf(data.page);
const report = { page: page.id, created: 0, kept: 0, errors: [], groups: [] };
const existing = new Map(page.findAllWithCriteria({ types: ['COMPONENT'] }).map((c) => [c.name, c]));
let y = 0;
for (const group of data.groups) {
  const box = page.findOne((n) => n.type === 'FRAME' && n.name === group.label) ?? childOf(page, group.label, () => figma.createAutoLayout('VERTICAL', { itemSpacing: 24 }));
  box.fills = [];
  let title = box.children.find((x) => x.type === 'TEXT');
  if (!title) {
    title = figma.createText();
    await styled(title, 'card/narrow');
    title.characters = group.label;
    title.fills = [await paint('text/default')];
    box.appendChild(title);
  }
  const grid = childOf(box, 'ikonlar', () => figma.createAutoLayout('HORIZONTAL', { layoutWrap: 'WRAP', itemSpacing: 24, counterAxisSpacing: 24 }));
  grid.fills = [];
  for (const [node, key] of [[box, 'itemSpacing'], [grid, 'itemSpacing'], [grid, 'counterAxisSpacing']]) node.setBoundVariable(key, await variable('space/md'));
  grid.resize(24 * 24, grid.height);
  grid.layoutSizingHorizontal = 'FIXED';
  grid.layoutSizingVertical = 'HUG';
  for (const icon of group.icons) {
    let c = existing.get(icon.name);
    const stamp = `${icon.description}\n${digest(`2${icon.svg}`)}`;
    if (c && c.description === stamp) {
      report.kept++;
      continue;
    }
    if (outOfTime()) return { ...report, done: false };
    let drawn;
    try {
      drawn = figma.createNodeFromSvg(icon.svg);
      if (!c) {
        c = figma.createComponent();
        c.name = icon.name;
        grid.appendChild(c);
        report.created++;
      }
      for (const old of [...c.children]) old.remove();
      c.resize(24, 24);
      c.fills = [];
      c.clipsContent = false;
      // Çizim önce bileşenin içine, sol üst köşesine konur: düzleştirme yeri korur.
      c.appendChild(drawn);
      drawn.x = 0;
      drawn.y = 0;
      const parts = drawn.findAll((n) => n.type === 'VECTOR').map((n) => ({ n, reward: n.name === 'reward' || n.parent?.name === 'reward' }));
      for (const tone of ['shape', 'reward']) {
        const own = parts.filter((x) => x.reward === (tone === 'reward')).map((x) => x.n);
        if (!own.length) continue;
        const flat = figma.flatten(own, c);
        flat.name = tone;
        flat.strokes = [];
        flat.fills = [await paint(tone === 'reward' ? 'icon/reward' : 'icon/default')];
        flat.constraints = { horizontal: 'SCALE', vertical: 'SCALE' };
      }
      c.description = stamp;
    } catch (error) {
      report.errors.push(`${icon.name}: ${String(error.message ?? error).slice(0, 160)}`);
      if (report.errors.length > 4) return report;
    } finally {
      if (drawn && !drawn.removed) drawn.remove();
    }
  }
  box.x = 0;
  box.y = y;
  y += box.height + 64;
  report.groups.push([group.label, grid.children.length]);
}
return report;
