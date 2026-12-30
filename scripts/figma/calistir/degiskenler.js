// Koleksiyonlar, değişkenler, yazı stilleri. Yeniden çalışınca yalnızca değişeni yazar; listede olmayana dokunmaz, adını söyler.
const report = { created: 0, updated: 0, errors: [], extra: [], collections: {} };
const collections = await figma.variables.getLocalVariableCollectionsAsync();
const all = await figma.variables.getLocalVariablesAsync();
const byKey = new Map(all.map((v) => [`${v.variableCollectionId}|${v.name}`, v]));
const byName = new Map();
const targets = [];
const near = (a, b) => (typeof a === 'number' && typeof b === 'number' ? Math.abs(a - b) < 0.00005 : a && b && typeof a === 'object' ? Object.keys(b).every((k) => near(a[k], b[k])) : a === b);
for (const wanted of data.collections) {
  let c = collections.find((x) => x.name === wanted.name);
  if (!c) c = figma.variables.createVariableCollection(wanted.name);
  if (c.modes[0].name !== wanted.modes[0]) c.renameMode(c.modes[0].modeId, wanted.modes[0]);
  for (const mode of wanted.modes.slice(1)) if (!c.modes.some((m) => m.name === mode)) c.addMode(mode);
  const hidden = wanted.variables.every((v) => v.hidden);
  if (c.hiddenFromPublishing !== hidden) c.hiddenFromPublishing = hidden;
  const modeId = Object.fromEntries(c.modes.map((m) => [m.name, m.modeId]));
  report.collections[wanted.name] = { id: c.id, modes: modeId, wanted: wanted.variables.length };
  const names = new Set(wanted.variables.map((v) => v.name));
  report.extra.push(...all.filter((v) => v.variableCollectionId === c.id && !names.has(v.name)).map((v) => v.name));
  targets.push(...wanted.variables.map((w) => ({ w, c, modeId })));
}
// Önce hepsi kurulur, sonra değer yazılır: takma adın gösterdiği değişken o an var olmalı.
for (const t of targets) {
  t.v = byKey.get(`${t.c.id}|${t.w.name}`);
  if (!t.v) {
    if (outOfTime()) return { ...report, done: false };
    t.v = figma.variables.createVariable(t.w.name, t.c, t.w.type);
    report.created++;
  }
  byName.set(t.w.name, t.v);
}
for (const { w, v, modeId } of targets) {
  if (outOfTime()) return { ...report, done: false };
  let touched = false;
  const put = (now, next, write) => {
    if (same(now, next)) return;
    write();
    touched = true;
  };
  try {
    if (w.scopes) put([...v.scopes].sort(), [...w.scopes].sort(), () => (v.scopes = w.scopes));
    put(v.hiddenFromPublishing, !!w.hidden, () => (v.hiddenFromPublishing = !!w.hidden));
    put(v.description, w.description ?? '', () => (v.description = w.description ?? ''));
    for (const [platform, code] of Object.entries(w.code)) put(v.codeSyntax[platform], code, () => v.setVariableCodeSyntax(platform, code));
    const values = v.valuesByMode;
    for (const [mode, value] of Object.entries(w.values)) {
      const target = value !== null && typeof value === 'object' && value.alias;
      const next = target
        ? { type: 'VARIABLE_ALIAS', id: byName.get(value.alias).id }
        : w.type === 'COLOR'
          ? hex(value)
          : w.type === 'EASING'
            ? { type: 'CUSTOM_CUBIC_BEZIER', easingFunctionCubicBezier: { x1: value[0], y1: value[1], x2: value[2], y2: value[3] } }
            : value;
      if (near(values[modeId[mode]], next)) continue;
      v.setValueForMode(modeId[mode], next);
      touched = true;
    }
  } catch (error) {
    report.errors.push(`${w.name}: ${String(error.message ?? error).slice(0, 140)}`);
    if (report.errors.length > 12) return report;
  }
  if (touched) report.updated++;
}
// Yazı stilleri: her alan değişkene bağlıdır.
const styles = await figma.getLocalTextStylesAsync();
report.styles = {};
for (const w of data.textStyles) {
  const font = fontOf(w.font.family, w.font.weight);
  await figma.loadFontAsync(font);
  let s = styles.find((x) => x.name === w.name);
  if (!s) {
    s = figma.createTextStyle();
    s.name = w.name;
  }
  if (!same(s.fontName, font)) s.fontName = font;
  if (s.description !== w.description) s.description = w.description;
  for (const [field, name] of Object.entries(w.bind)) if (s.boundVariables?.[field]?.id !== byName.get(name).id) s.setBoundVariable(field, byName.get(name));
  const missing = Object.keys(w.bind).filter((field) => !s.boundVariables?.[field]);
  if (missing.length) report.errors.push(`${w.name}: bağlanmadı ${missing.join(', ')}`);
  if (w.underline) {
    s.textDecoration = 'UNDERLINE';
    s.textDecorationThickness = { unit: 'PIXELS', value: w.underline[0] };
    s.textDecorationOffset = { unit: 'PIXELS', value: w.underline[1] };
  }
  report.styles[w.name] = s.id;
}
return report;
