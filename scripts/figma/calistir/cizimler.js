// Hazır çizimler: dosyadan gelir, yeniden çizilmez. Kontur dolguya çevrilir; boy değişince kalınlık da ölçeklenir.
const page = await pageOf(data.page);
const report = { ids: {}, errors: [], outlined: 0 };
const known = new Map(page.children.filter((n) => n.type === 'COMPONENT').map((n) => [n.name, n]));
for (const [i, { name, svg, width, height, description }] of data.items.entries()) {
  if (outOfTime()) return { ...report, done: false };
  let c = known.get(name);
  const run = digest(svg + width + height);
  if (c?.description.endsWith(run)) {
    report.ids[name] = c.id;
    continue;
  }
  try {
    if (!c) {
      c = figma.createComponent();
      c.name = name;
      page.appendChild(c);
    }
    for (const old of [...c.children]) old.remove();
    const drawn = figma.createNodeFromSvg(svg);
    drawn.rescale(width / drawn.width);
    c.resize(width, height);
    c.fills = [];
    // SVG'nin görünen alanı kendi kutusudur.
    c.clipsContent = true;
    for (const kid of [...drawn.children]) {
      const [x, y] = [kid.x, kid.y];
      c.appendChild(kid);
      kid.x = x;
      kid.y = y;
    }
    drawn.remove();
    for (const v of c.findAllWithCriteria({ types: ['VECTOR'] })) {
      if (!v.strokes.length) continue;
      const line = v.outlineStroke();
      if (!line) continue;
      const { parent } = v;
      const box = line.absoluteBoundingBox;
      if (line.parent !== parent) report.moved = (report.moved ?? 0) + 1;
      parent.insertChild(parent.children.indexOf(v) + 1, line);
      const now = line.absoluteBoundingBox;
      if (Math.abs(now.x - box.x) + Math.abs(now.y - box.y) > 0.5) report.shifted = (report.shifted ?? 0) + 1;
      if (v.fills.length) v.strokes = [];
      else v.remove();
      report.outlined++;
    }
    for (const n of c.findAll((x) => 'constraints' in x)) n.constraints = { horizontal: 'SCALE', vertical: 'SCALE' };
    c.x = (i % 8) * (data.cell + 40);
    c.y = (data.top ?? 0) + Math.floor(i / 8) * (data.cell + 40);
    c.description = `${description}\n${run}`;
    report.ids[name] = c.id;
  } catch (error) {
    report.errors.push(`${name}: ${error.message}`.slice(0, 200));
    if (report.errors.length > 3) return report;
  }
}
return report;
