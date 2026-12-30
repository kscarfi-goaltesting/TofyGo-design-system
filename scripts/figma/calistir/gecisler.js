// Kümelerin prototip bağlantılarını denetler: farklı olan yenilenir, fazla ya da hedefi silinmiş olan kaldırılır.
let [index, done] = [data.from ?? 0, data.at ?? 0];
const report = { wired: 0, removed: 0, sets: [], missing: [] };
const near = (a, b) => Math.abs((a ?? 0) - (b ?? 0)) < 1e-4;
for (; index < data.sets.length; index++, done = 0) {
  const { set: id, name, wires } = data.sets[index];
  const set = await figma.getNodeByIdAsync(id);
  let page = set;
  while (page.type !== 'PAGE') page = page.parent;
  await page.loadAsync();
  if (set.type !== 'COMPONENT_SET') continue;
  const byKey = new Map(set.children.map((c) => [c.name, c]));
  const want = new Map(wires);
  let changed = 0;
  for (; done < set.children.length; done++) {
    if (outOfTime()) return { ...report, index, at: done, of: data.sets.length };
    const c = set.children[done];
    const list = (want.get(c.name) ?? []).filter(({ to }) => byKey.has(to) || (report.missing.push(`${name}: ${to}`), false));
    const before = await c.getInteractionsAsync();
    const same =
      before.length === list.length &&
      list.every((w, i) => {
        const [now, act] = [before[i], before[i].actions[0]];
        const curve = act?.transition?.easing?.easingFunctionCubicBezier;
        return now.trigger.type === w.trigger.type && act?.destinationId === byKey.get(w.to).id && near(act.transition?.duration, w.duration) && curve && [curve.x1, curve.y1, curve.x2, curve.y2].every((x, k) => near(x, w.ease[k]));
      });
    if (same) continue;
    changed++;
    for (const old of before) await c.removeInteractionAsync({ interactionId: old.id }).then(() => report.removed++, () => {});
    for (const { trigger, to, duration, ease } of list) {
      await c.createInteractionAsync({ trigger, actions: [{ type: 'CHANGE_TO', destinationId: byKey.get(to).id, transition: { type: 'SMART_ANIMATE', duration, easing: { type: 'CUSTOM_CUBIC_BEZIER', easingFunctionCubicBezier: { x1: ease[0], y1: ease[1], x2: ease[2], y2: ease[3] } } } }] });
      report.wired++;
    }
  }
  if (changed) report.sets.push(`${name} ${changed}`);
}
return { ...report, index, at: 0, of: data.sets.length };
