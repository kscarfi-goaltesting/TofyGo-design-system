// Tofy'nin hareketlerini kare dizisi olarak kurar: her kare tek görselin bir gözünü gösterir, HOLD ile sırası gelince görünür.
// Önce `kareler.ts` görselleri hazırlar, `upload_assets` onları geçici sayfaya koyar. Var olan hareket yeniden kurulmaz.
// data.list: [ad, saniye, döner mi, sütun, satır, duran kare, kare sayısı, görselin sha1 başı, açıklama]
const yuk = (figma.root.children.find((x) => x.name === 'yük (geçici)') ?? Object.assign(figma.createPage(), { name: 'yük (geçici)' })); await yuk.loadAsync();
const page = await figma.getNodeByIdAsync('10:6'); await page.loadAsync();
const out = { ids: {}, layers: 0 }; const hold = { type: 'HOLD' }; const v = (value) => ({ type: 'FLOAT', value });
for (const [n, [name, seconds, loop, cols, rows, still, count, hash, about]] of data.list.entries()) {
  if (page.children.some((x) => x.name === `tofy/${name}`)) continue;
  const src = yuk.children.find((x) => x.name.replace('.png', '') === name && x.fills?.[0]?.imageHash?.startsWith(hash)); if (!src) { out.ids[name] = 'görsel yok'; continue; }
  const imageHash = src.fills[0].imageHash;
  const c = figma.createComponent(); page.appendChild(c); c.name = `tofy/${name}`; c.resize(512, 512); c.fills = []; c.clipsContent = true; c.x = (n % 8) * 592; c.y = 700 + Math.floor(n / 8) * 640;
  c.description = `${about}\n${seconds} sn${loop ? ', döner' : ', bir kez'}. Figma önizlemesidir, üründe .lottie kullanılır (${name}.lottie).`;
  c.documentationLinks = [{ uri: 'https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-character--belge' }];
  const frames = Array.from({ length: count }, (_, i) => (name === 'peek-in' ? [i ? (i + 1) / 12 : 0, i] : [i / 12, i]));
  const cells = frames.some(([, cell]) => cell === still) ? frames : [...frames, [null, still]];
  for (const [i, [at, cell]] of cells.entries()) {
    const r = figma.createRectangle(); c.appendChild(r); r.name = `kare-${String(i).padStart(2, '0')}`; r.resize(512, 512); r.constraints = { horizontal: 'SCALE', vertical: 'SCALE' };
    r.fills = [{ type: 'IMAGE', scaleMode: 'CROP', imageHash, imageTransform: [[1 / cols, 0, (cell % cols) / cols], [0, 1 / rows, Math.floor(cell / cols) / rows]] }];
    r.opacity = cell === still ? 1 : 0;
    const k = [];
    if (at === null) k.push({ timelinePosition: 0, value: v(0), easing: hold });
    else { if (i) k.push({ timelinePosition: 0, value: v(0), easing: hold }); k.push({ timelinePosition: at, value: v(1), easing: hold }); if (i < count - 1) k.push({ timelinePosition: frames[i + 1][0], value: v(0), easing: hold }); }
    r.applyManualKeyframeTrack({ type: 'PROPERTY', name: 'OPACITY' }, { keyframes: k }); out.layers++;
  }
  c.children[0].setTimelineDuration(c.children[0].timelines[0].id, seconds);
  c.annotations = [{ labelMarkdown: `Figma önizlemesidir, üründe .lottie kullanılır: \`${name}.lottie\`\n\n[Storybook: Tofy](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-character--belge)`, categoryId: '1:1' }];
  out.ids[name] = c.id; src.remove();
}
for (const s of yuk.children.filter((x) => /^correct-\d\d$/.test(x.name))) s.remove();
const c = page.children.find((x) => x.name === 'tofy/hello'); try { out.keys = JSON.stringify(c.children[0].timelines[0]); out.play = String(c.playbackSettings); } catch (e) { out.play = String(e.message).slice(0, 120); }
return out;
