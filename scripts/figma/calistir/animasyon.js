// Lottie'den gelen katmanlar: her katman bir düğüm, her anahtar kare bir Figma Motion karesi.
const page = await pageOf(data.page);
const report = { ids: {}, tracks: 0, errors: [] };
const field = { opacity: 'OPACITY', scale: 'SCALE_XY', rotate: 'ROTATION', x: 'TRANSLATION_X', y: 'TRANSLATION_Y' };
let left = Math.max(0, ...page.children.filter((n) => n.y === 0 && !data.items.some(({ name }) => name === n.name)).map((n) => n.x + n.width + 80));
for (const { name, description, width, height, duration, nodes } of data.items) {
  let c = page.children.find((n) => n.type === 'COMPONENT' && n.name === name);
  if (!c) {
    c = figma.createComponent();
    c.name = name;
    page.appendChild(c);
  }
  for (const old of [...c.children]) old.remove();
  c.resize(width, height);
  c.fills = [];
  c.clipsContent = false;
  c.x = left;
  c.y = 0;
  left += width + 80;
  c.description = description;
  const animate = async (node, tracks) => {
    for (const [key, frames] of Object.entries(tracks ?? {})) {
      const value = (v) => (key === 'scale' ? { type: 'VECTOR', value: { x: v, y: v } } : { type: 'FLOAT', value: v });
      const keyframes = [];
      for (const [t, v, ease] of frames)
        keyframes.push({
          timelinePosition: t,
          value: value(v),
          ...(ease === undefined ? {} : { easing: ease === 'hold' ? { type: 'HOLD' } : typeof ease === 'string' ? { type: 'VARIABLE_ALIAS', id: (await variable(ease)).id } : { type: 'CUSTOM_CUBIC_BEZIER', easingFunctionCubicBezier: { x1: ease[0], y1: ease[1], x2: ease[2], y2: ease[3] } } }),
        });
      node.applyManualKeyframeTrack({ type: 'PROPERTY', name: field[key] }, { keyframes });
      report.tracks++;
    }
  };
  // Önce bütün çizim yerinde kurulur, sonra kareler verilir: kare verilmiş düğümün kutusu okunmaz.
  const moving = [];
  const make = async (item) => {
    if (item.d) {
      const svg = figma.createNodeFromSvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${data.viewBox?.[name] ?? `0 0 ${width} ${height}`}"><path d="${item.d}" fill="#000" fill-rule="evenodd"/></svg>`);
      c.appendChild(svg);
      svg.x = 0;
      svg.y = 0;
      const v = figma.flatten(svg.findAll((n) => n.type === 'VECTOR'), c);
      if (!svg.removed) svg.remove();
      v.name = item.n;
      v.fills = [await paint(item.fill)];
      if (item.op) v.setBoundVariable('opacity', await variable(item.op));
      if (item.gone) v.opacity = 0;
      v.constraints = { horizontal: 'SCALE', vertical: 'SCALE' };
      moving.push([v, item.tracks]);
      return v;
    }
    const kids = [];
    for (const kid of item.k) kids.push(await make(kid));
    const x = Math.min(...kids.map((n) => n.x));
    const y = Math.min(...kids.map((n) => n.y));
    const right = Math.max(...kids.map((n) => n.x + n.width));
    const bottom = Math.max(...kids.map((n) => n.y + n.height));
    const f = figma.createFrame();
    c.appendChild(f);
    f.name = item.n;
    f.fills = [];
    f.clipsContent = false;
    f.resize(right - x, bottom - y);
    f.x = x;
    f.y = y;
    f.constraints = { horizontal: 'SCALE', vertical: 'SCALE' };
    for (const n of kids) {
      const at = [n.x - x, n.y - y];
      f.appendChild(n);
      n.x = at[0];
      n.y = at[1];
    }
    moving.push([f, item.tracks]);
    return f;
  };
  for (const item of nodes) await make(item);
  for (const [node, tracks] of moving) await animate(node, tracks);
  const first = moving.find(([, tracks]) => tracks && Object.keys(tracks).length)?.[0];
  if (first) first.setTimelineDuration(first.timelines[0].id, duration);
  c.playbackSettings = { autoplay: true, loop: name.includes('loading'), muted: true };
  if (first) c.annotations = [{ labelMarkdown: data.note, categoryId: '1:1' }];
  report.ids[name] = c.id;
}
return report;
