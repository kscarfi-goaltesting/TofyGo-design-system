// Yazılan alanların dolu hâli: `value?` ile açılan, `value` ile değişen yazı katmanı. İpucu yazısı `placeholder?` ile tek başına kapanır.
// Küme yeniden kurulunca yeniden koşar. data: { sets: [küme kimliği, örnek yazı][], ink: 'field/text' kimliği }
figma.skipInvisibleInstanceChildren = false;
const ink = await figma.variables.getVariableByIdAsync(data.ink);
const report = [];
for (const [id, sample] of data.sets) {
  const set = await figma.getNodeByIdAsync(id);
  let page = set;
  while (page.type !== 'PAGE') page = page.parent;
  await page.loadAsync();
  const key = (name) => Object.keys(set.componentPropertyDefinitions).find((k) => k.split('#')[0] === name);
  const shown = key('value?') ?? set.addComponentProperty('value?', 'BOOLEAN', false);
  const words = key('value') ?? set.addComponentProperty('value', 'TEXT', sample);
  const hint = key('placeholder?');
  let added = 0;
  for (const c of set.children) {
    const old = c.findOne((n) => n.type === 'TEXT' && n.componentPropertyReferences?.characters === key('placeholder'));
    if (!old || old.parent.children.some((n) => n.componentPropertyReferences?.characters === words)) continue;
    await figma.loadFontAsync(old.fontName);
    const filled = old.clone();
    old.parent.insertChild(old.parent.children.indexOf(old) + 1, filled);
    old.name = 'placeholder';
    filled.name = 'value';
    if (old.layoutSizingHorizontal === 'FILL') filled.layoutSizingHorizontal = 'FILL';
    if (!/disabled=true/.test(c.name)) filled.fills = [figma.variables.setBoundVariableForPaint(filled.fills[0], 'color', ink)];
    filled.componentPropertyReferences = { characters: words, visible: shown };
    if (hint) {
      for (let up = old.parent; up !== c; up = up.parent) {
        const { visible, ...rest } = up.componentPropertyReferences ?? {};
        if (visible === hint) up.componentPropertyReferences = rest;
      }
      old.componentPropertyReferences = { ...old.componentPropertyReferences, visible: hint };
    }
    added++;
  }
  report.push(`${set.name} ${added}/${set.children.length}`);
}
return report;
