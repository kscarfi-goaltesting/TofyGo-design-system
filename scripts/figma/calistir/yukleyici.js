// Geçici sayfada adı `yukleyici.<base64>` olan düğümde durur. `names`: sırayla çalışacak yükler.
const page = await figma.getNodeByIdAsync('1:2');
await page.loadAsync();
const begun = Date.now();
const results = {};
for (const name of names) {
  if (Date.now() - begun > 16000) {
    results[name] = 'sıra gelmedi, çağrıyı yinele';
    continue;
  }
  const all = page.findAll((n) => n.name.startsWith(`yuk.${name}.`)).map((n) => {
    const [, , id, i, count, body] = n.name.split('.');
    return { n, id, i: Number(i), count: Number(count), body };
  });
  const last = all.at(-1);
  if (!last) {
    results[name] = 'yük yok';
    continue;
  }
  const parts = all.filter((x) => x.id === last.id).sort((a, b) => a.i - b.i);
  if (parts.length !== last.count) {
    results[name] = `eksik parça: ${parts.length}/${last.count}`;
    continue;
  }
  const { code, data } = JSON.parse(decodeURIComponent(escape(atob(parts.map((x) => x.body).join('')))));
  const result = await new (Object.getPrototypeOf(async function () {}).constructor)('figma', 'data', code)(figma, data);
  results[name] = result;
  if (result.done === false) break;
  for (const { n } of all) {
    let top = n;
    while (top.parent && top.parent.type !== 'PAGE') top = top.parent;
    if (!top.removed) top.remove();
  }
}
return results;
