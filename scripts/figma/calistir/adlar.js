// Kümeye yeni bir özellik girince eski varyantların adını yeniler, böylece kimlikleri korunur. Artık çizilmeyen varyant silinir.
// data.sets: [küme kimliği, [[eski ad, yeni ad], …], [silinecek ad, …]]
const out = {};
for (const [id, renames, drops] of data.sets) {
  const set = await figma.getNodeByIdAsync(id);
  let page = set;
  while (page.type !== 'PAGE') page = page.parent;
  await page.loadAsync();
  if (set.type === 'COMPONENT') {
    // Tek varyant kümeye dönüşür: adı varyantın adıdır.
    const single = renames[0];
    if (!single) continue;
    const { x, y, name } = set;
    set.name = single[1];
    const made = figma.combineAsVariants([set], page);
    Object.assign(made, { name, x, y, fills: [] });
    out[name] = [1, 0, made.id];
    continue;
  }
  const byName = new Map(set.children.map((c) => [c.name, c]));
  let [named, dropped] = [0, 0];
  for (const name of drops) {
    if (!byName.get(name) || set.children.length < 2) continue;
    byName.get(name).remove();
    dropped++;
  }
  for (const [from, to] of renames) {
    const variant = byName.get(from);
    if (!variant || variant.removed) continue;
    variant.name = to;
    named++;
  }
  out[set.name] = [named, dropped, set.children.length];
}
return { ...out, done: true };
