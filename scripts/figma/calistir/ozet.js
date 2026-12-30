// Bütün belge bölümlerinin, notların ve varyant açıklamalarının özetini hesaplar; yalnızca tutmayanı döndürür. `repair` verilmedikçe dosyada hiçbir şey değişmez.
// Figma not metnindeki yıldızın önüne ters bölü koyar, kimi boşluğu `&#32;` yazar: ikisi de özete girmez.
const plain = (text) => digest((text ?? '').replace(/&#32;|[\s\\]+/g, ''));
const plainText = (text) => digest(text.replace(/\s+/g, ''));
const textOf = (node) => (node.name.startsWith('ornek') || node.type === 'INSTANCE' ? '' : node.type === 'TEXT' ? node.characters : 'children' in node ? node.children.map(textOf).join('') : '');
const out = { sections: 0, notes: 0, variants: 0, wrong: [] };
let at = data.from ?? 0;
for (; at < data.pages.length && Date.now() - started < 40000; at++) {
  const { name, page: pageName, sections, notes } = data.pages[at];
  const page = figma.root.children.find((each) => bare(each.name) === pageName);
  if (!page) {
    out.wrong.push(`${name}: sayfa yok`);
    continue;
  }
  await page.loadAsync();
  const frame = page.children.find((each) => each.name === 'belge');
  if (!frame) {
    out.wrong.push(`${name}: belge yok`);
    continue;
  }
  const drawn = sectionsOf(frame);
  if (drawn.length !== sections.length) out.wrong.push(`${name}: bölüm ${drawn.length}/${sections.length}`);
  for (const [id, hash] of sections) {
    const node = drawn.find((each) => each.name === id);
    out.sections++;
    if (!node || plainText(textOf(node)) !== hash) out.wrong.push(`${name}/${id}${node ? '' : ' yok'}`);
  }
  if (!notes) continue;
  const owner = await figma.getNodeByIdAsync(notes.set);
  out.notes++;
  if (!owner || plain(owner.annotations.map((each) => each.labelMarkdown).join('')) !== notes.hash) out.wrong.push(`${name}: not`);
  const byName = new Map((owner?.type === 'COMPONENT_SET' ? owner.children : []).map((each) => [each.name, each]));
  let off = 0;
  for (const [key, hash] of notes.variants) {
    out.variants++;
    const own = byName.get(key);
    if (own && plain(own.descriptionMarkdown) === hash) continue;
    off++;
    if (own && data.repair?.[name]) own.descriptionMarkdown = data.repair[name][key];
  }
  if (off || byName.size > notes.variants.length) out.wrong.push(`${name}: varyant açıklaması ${off} farklı, ${byName.size}/${notes.variants.length}`);
}
return { ...out, at, of: data.pages.length };
