// Geçici sayfada adı `yukleyici.<base64>` olan düğümde durur. `names`: sırayla çalışacak yükler.
const page = (figma.root.children.find((x) => x.name === 'yük (geçici)') ?? Object.assign(figma.createPage(), { name: 'yük (geçici)' }));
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
  const result = await new (Object.getPrototypeOf(async function () {}).constructor)('figma', 'data', code)(figma, data).catch((error) => String(error.message ?? error));
  if (typeof result === 'string') {
    // Kurulamayan yük kenara çekilir, ötekiler sürer.
    results[name] = `HATA ${result}`;
    for (const { n } of all) n.name = n.name.replace('yuk.', 'bozuk.');
    continue;
  }
  results[name] = result;
  if (result.done === false) break;
  for (const { n } of all) {
    // Bir paket birden çok yük taşır: boşalan kutu da gider, ötekiler kalır.
    let box = n.parent;
    n.remove();
    while (box && box.type !== 'PAGE' && !box.children.length) {
      const up = box.parent;
      box.remove();
      box = up;
    }
  }
}
return results;
