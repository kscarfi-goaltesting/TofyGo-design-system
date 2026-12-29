// Kitabın kendisi: menü, bloklar, bağlantılar, görseller, sözler ve tazelik.
import assert from 'node:assert/strict';
import { existsSync, globSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';
import { iconMeta } from '@ds/icons/meta';
import { bookPath } from '../../docs/src/doc/urls.ts';
import { components, root } from '../../../scripts/lib/components.ts';
import { unknownNames } from '../../../scripts/lib/docs-check.ts';
import { stale } from '../../../scripts/kitap.ts';
import { tokenPage } from '../src/ara.ts';
import { pictureLimit } from '../src/gorsel-siniri.ts';
import { shell } from '../src/kabuk.ts';
import { files, folder, frontMatter, read, summary } from '../src/kitap.ts';
import { parse, render, resolve, textOf, type Rendered } from '../src/markdown.ts';
import { colorsIn } from '../src/png8.ts';
import { address, screens } from '../src/sayfalar.ts';
import { tokens } from '../src/sema.ts';

const { pages, byPath } = read();
const collect = (problems: string[]) => assert.deepEqual(problems, [], `\n${problems.slice(0, 20).join('\n')}`);

test('SUMMARY bütün sayfaları içerir, her sayfa SUMMARY içindedir', () => {
  const listed = summary().map(({ path }) => path);
  assert.deepEqual([...listed].sort(), files().filter((path) => path !== 'SUMMARY.md').sort());
  assert.equal(new Set(listed).size, listed.length, 'aynı sayfa iki kez yazılmış');
});

test('sayfanın her yerde tek adı vardır: menüde, bölümünde, başlığında ve ana sayfadaki kartında', () => {
  const heading = (path: string) => /^# (.+)$/m.exec(readFileSync(folder + path, 'utf8'))![1]!;
  const problems = pages.filter(({ path, title }) => heading(path) !== title).map(({ path, title }) => `${path}: menüde "${title}", başlığında "${heading(path)}"`);
  const cards = new Map([...byPath.get('README.md')!.source.matchAll(/<td><strong>([^<]+)<\/strong><\/td><td>[^<]*<\/td><td><a href="([^"]+)">/g)].map(([, name, to]) => [to!, name!]));
  assert.equal(cards.size, 6);
  for (const [path, name] of cards) if (byPath.get(path)!.title !== name) problems.push(`${path}: kartta "${name}", sayfada "${byPath.get(path)!.title}"`);
  // Bölümün adı, bölümü anlatan ilk sayfanın adıdır.
  for (const { path, title, group } of pages) if (/^[\w-]+\/README\.md$/.test(path) && title !== group) problems.push(`${path}: bölüm "${group}", sayfa "${title}"`);
  collect(problems);
});

test('menü bulunulan sayfayı kendi adıyla gösterir: kapağı olmayan bölümün ilk sayfası da listededir', () => {
  const current = (page: (typeof pages)[number]) => {
    const [menu] = /<ul class="menu__liste">.*<p class="menu__alt">/s.exec(shell({ page, up: '', body: '', headings: [], pages, previous: undefined, next: undefined, css: '', js: '' }))!;
    return [...menu.matchAll(/<a [^>]*aria-current="page"[^>]*>(.*?)<\/a>/gs)].map(([, text]) => text!.replace(/<[^>]+>/g, ''));
  };
  collect(pages.filter(({ slug }) => slug).flatMap((page) => (current(page).join() === page.title ? [] : [`${page.path}: menüde "${current(page).join()}", adı "${page.title}"`])));
});

test('GitBook ayarı kitabı gösterir', () => {
  const config = readFileSync(`${root}.gitbook.yaml`, 'utf8');
  assert.match(config, /root: \.\/kitap\//);
  for (const name of ['README.md', 'SUMMARY.md']) {
    assert.match(config, new RegExp(name));
    assert.ok(existsSync(folder + name));
  }
});

test('ön bilgi eksiksiz, açıklama GitBook sınırında', () => {
  collect(
    pages.flatMap(({ path, description, icon, tone }) => {
      const { body } = frontMatter(readFileSync(folder + path, 'utf8'), path);
      return [description ? '' : 'açıklama yok', description.length > 200 ? 'açıklama 200 harften uzun' : '', icon ? '' : 'ikon yok', tone ? '' : 'ton yok', (body.match(/^# /gm) ?? []).length >= 1 ? '' : 'başlık yok'].filter(Boolean).map((text) => `${path}: ${text}`);
    }),
  );
});

test('açılıp kapanmayan blok yok', () => {
  for (const { path, source } of pages) {
    assert.doesNotThrow(() => parse(source, path));
    // Kod kutuları dışında HTML etiketleri de çift durur.
    const text = source.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
    for (const tag of ['details', 'summary', 'figure', 'picture', 'table', 'kbd']) assert.equal((text.match(new RegExp(`<${tag}[ >]`, 'g')) ?? []).length, (text.match(new RegExp(`</${tag}>`, 'g')) ?? []).length, `${path}: <${tag}> kapanmıyor`);
  }
});

const rendered = new Map<string, Rendered>();
test('kartın içi HTML’dir: Markdown işareti yazı olarak kalmaz', () => {
  const problems: string[] = [];
  for (const { path, source } of pages) for (const [, cell] of source.matchAll(/<td>([^<]*)/g)) if (/`|\*\*|\]\(/.test(cell!)) problems.push(`${path}: ${cell}`);
  collect(problems);
});

test('bütün sayfalar çizilir; iç bağlantı ve çapa kırık değil', () => {
  for (const page of pages) rendered.set(page.path, render(page, byPath, '/'));
  const bySlug = new Map(pages.map((page) => [`/${page.slug}`, page.path]));
  const problems: string[] = [];
  for (const [path, { html }] of rendered) {
    const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(([, id]) => id!);
    for (const id of ids.filter((id, index) => ids.indexOf(id) !== index)) problems.push(`${path}: "${id}" kimliği iki kez geçiyor`);
    for (const [, href] of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
      if (/^(https?:|\/(storybook|native)\/)/.test(href!)) continue;
      const [to, hash] = href!.split('#');
      const target = to ? bySlug.get(to === '/./' ? '/' : to) : path;
      if (!target) problems.push(`${path}: "${href}" diye bir sayfa yok`);
      else if (hash && !rendered.get(target)?.html.includes(` id="${hash}"`) && !render(byPath.get(target)!, byPath, '/').html.includes(` id="${hash}"`)) problems.push(`${path}: "${href}" çapası yok`);
    }
  }
  collect(problems);
});

test('adım başlığının metni tek parçadır: içindeki kod ayrı sütuna düşmez', () => {
  const { html } = render(byPath.get('baslangic/kurulum.md')!, byPath, '/');
  assert.match(html, /<li><h2 class="adim" id="[^"]+"><span>Uygulamayı <code>Root<\/code> ile açın<\/span><\/h2>/);
});

// ─── Storybook ─────────────────────────────────────────────────────
/** Storybook'un yazılı sayfaları: kimliği, adı ve bölümlerinin durduğu kod. */
const twins = globSync('apps/docs/src/pages/*.mdx', { cwd: root }).map((file) => {
  const [, id, title] = /<Meta id="([^"]+)" title="([^"]+)"/.exec(readFileSync(root + file, 'utf8'))!;
  return { id: `${id}--belge`, name: title!.split('/').at(-1)!, code: readFileSync(root + file.replace('.mdx', '.tsx'), 'utf8') };
});
/** Adı orada başka olan ya da orada bir bölüme karşılık gelen sayfalar. Ötekiler adından bulunur. */
const otherName: Record<string, string> = {
  'baslangic/README.md': 'baslangic--belge', 'baslangic/yeni-marka.md': 'temel-markalar--belge', 'temeller/token-listesi.md': 'temel-tokenlar--belge', 'temeller/ikon-listesi.md': 'temel-ikonlar--belge',
  'temeller/ses-listesi.md': 'temel-ses--belge', 'temeller/tofy-hareketleri.md': 'temel-character--belge',
};
const twinOf = (path: string, title: string): string | undefined => {
  const [, folder, id] = /^(\w+)\/([\w-]+)\.md$/.exec(path) ?? [];
  if (folder === 'bilesenler') return components.some((component) => component.id === id) ? `${id}--belge` : undefined;
  if (folder === 'ekranlar') return id === 'README' ? undefined : `ekranlar-${id}--belge`;
  if (folder === 'hareket') return id === 'README' ? undefined : 'temel-hareket--belge';
  return otherName[path] ?? twins.find(({ name }) => name === title)?.id;
};
const storybookLinks = (source: string) => [...source.matchAll(/storybook\/\?path=\/docs\/([\w-]+)(?:#([\w-]+))?/g)].map(([, id, section]) => ({ id: id!, section }));

test('Storybook’ta eşi olan her sayfa daha başında oraya bağlanır', () => {
  const paired = pages.flatMap(({ path, title, source }) => (twinOf(path, title) ? [{ path, id: twinOf(path, title), first: storybookLinks(source.split('\n## ')[0]!)[0]?.id }] : []));
  collect(paired.filter(({ id, first }) => first !== id).map(({ path, id }) => `${path}: ilk bölümden önce ${id} bağlantısı yok`));
  // Storybook'ta yazılı sayfası olup kitapta karşılığı bağlanmayan kalmasın.
  const linked = new Set(pages.flatMap(({ source }) => storybookLinks(source).map(({ id }) => id)));
  collect(twins.filter(({ id }) => !linked.has(id)).map(({ id }) => `Storybook'taki ${id} sayfasına kitaptan gidilemiyor`));
  assert.ok(paired.length > 160);
});

test('Storybook’taki her sayfa kitaptaki eşine bağlanır; eşi olmayan tek sayfa haritadır', () => {
  const there = [...twins.map(({ id }) => id), ...components.map(({ id }) => `${id}--belge`), ...screens().map(({ id }) => `ekranlar-${id}--belge`)];
  const known = new Set(pages.map(({ path }) => path.replace(/(?:^|\/)README\.md$|\.md$/, '/')));
  collect(there.filter((id) => bookPath(id) !== null && !known.has(bookPath(id)!)).map((id) => `${id}: kitapta ${bookPath(id)} yok`));
  assert.deepEqual(there.filter((id) => bookPath(id) === null), ['temel-harita--belge']);
});

test('Storybook bağlantısı var olan sayfaya ve bölüme gider', () => {
  const known = new Set([...twins.map(({ id }) => id), ...components.map(({ id }) => `${id}--belge`), ...screens().map(({ id }) => `ekranlar-${id}--belge`)]);
  collect(
    pages.flatMap(({ path, source }) =>
      storybookLinks(source).flatMap(({ id, section }) => {
        if (!known.has(id)) return [`${path}: Storybook'ta ${id} yok`];
        const code = twins.find((twin) => twin.id === id)?.code;
        return section && !code?.includes(`id="${section}"`) ? [`${path}: ${id} sayfasında #${section} bölümü yok`] : [];
      }),
    ),
  );
});

// ─── Sayfa düzeni ──────────────────────────────────────────────────
test('bileşen sayfası ne zaman kullanıldığıyla başlar, örneği hemen arkasındadır', () => {
  const wrong = components.filter(({ id }) => !/^[^#]*\n## Ne zaman kullanılır\n[^#]*\n## Canlı örnek\n/.test(byPath.get(`bilesenler/${id}.md`)!.source));
  assert.deepEqual(wrong.map(({ id }) => id), []);
});

test('Başlangıç sayfasında bölümün bütün sayfalarının kartı ve dört rolün yolu durur', () => {
  const start = byPath.get('baslangic/README.md')!.source;
  const inside = pages.filter(({ path }) => /^baslangic\/(?!README)/.test(path)).map(({ path }) => path.slice('baslangic/'.length));
  assert.deepEqual(inside.filter((path) => !start.includes(`<td><a href="${path}">`)), []);
  // İlk sayfa ile Başlangıç aynı kişiye aynı yolu gösterir.
  const paths = (path: string, parts: RegExp): Record<string, string[]> => Object.fromEntries([...byPath.get(path)!.source.matchAll(parts)].map(([, name, body]) => [name, [...body!.matchAll(/^\d\. \[[^\]]+\]\(([^)]+)\)/gm)].map(([, to]) => resolve(path, to!))]));
  const home = paths('README.md', /\{% tab title="([^"]+)" %\}([\s\S]*?)\{% endtab %\}/g);
  assert.deepEqual(paths('baslangic/README.md', /\n### ([^\n]+)\n([\s\S]*?)\{% endcolumn %\}/g), home);
  assert.deepEqual(Object.keys(home), ['Tasarımcı', 'Geliştirici', 'İçerik yazarı', 'Yönetici']);
  assert.ok(Object.values(home).every(({ length }) => length === 3));
});

test('token listesinde her anlamsal token bir kez, açılan ailesinin içinde ve kendi kimliğiyle durur', () => {
  const { html } = render(byPath.get('temeller/token-listesi.md')!, byPath, '/');
  const inside = [...html.matchAll(/<details[\s\S]*?<\/details>/g)].flatMap(([family]) => [...family.matchAll(/<tr id="([^"]+)">/g)].map(([, id]) => id!));
  assert.deepEqual([...inside].sort(), tokens.filter(({ layer }) => layer === 'semantic').map(({ id }) => id).sort());
  assert.match(html, /<div class="suzgec yalniz-js"><label for="suzgec">/);
  assert.equal(byPath.get('temeller/token-listesi.md')!.slug, tokenPage);
});

test('kod satırları tek tek durur: alta inen satır kendi girintisinden sürer, kopyalanan kod değişmez', () => {
  const page = byPath.get('baslangic/ilk-ekran.md')!;
  const code = /```tsx\n([\s\S]*?)\n```/.exec(page.source)![1]!.trimEnd();
  const box = /<pre><code>([\s\S]*?)<\/code><\/pre>/.exec(render(page, byPath, '/').html)![1]!;
  const lines = [...box.matchAll(/<span class="satir"(?: style="--g:(\d+)")?>/g)].map(([, indent]) => Number(indent ?? 0));
  assert.deepEqual(lines, code.split('\n').map((line) => Math.min(line.search(/\S|$/), 10)));
  assert.equal(textOf(box), code);
});

test('numaralı adım bölüm başlığıyla aynı düzeydeyse “Bu sayfada” listesindedir, numarasıyla', () => {
  const { html, headings } = render(byPath.get('baslangic/ilk-ekran.md')!, byPath, '/');
  assert.deepEqual(headings.map(({ id }) => id), [...html.matchAll(/<h2 (?:class="adim" )?id="([^"]+)"/g)].map(([, id]) => id));
  assert.deepEqual(headings.map(({ step }) => step), [1, 2, 3, 4, undefined, undefined, undefined, undefined]);
});

test('canlı çerçevenin adı hangi ekran olduğunu söyler, aynı sayfada iki çerçeve aynı adı taşımaz', () => {
  const names = (path: string) => [...render(byPath.get(path)!, byPath, '/').html.matchAll(/<div class="canli"[^>]* data-ad="([^"]+)"/g)].map(([, name]) => name!);
  assert.deepEqual(names('README.md'), ['Karşılama', 'Soru', 'Pasaport']);
  assert.ok(names('ekranlar/cevap.md').includes('Doğru ve henüz değil, Doğru cevap, React Native'));
  collect(pages.flatMap(({ path }) => names(path).filter((name, at, all) => all.indexOf(name) !== at).map((name) => `${path}: "${name}" iki çerçevenin adı`)));
});

test('telefon için çizilen ekran kitapta da telefon genişliğinde durur', () => {
  const phones = screens().filter(({ phone }) => phone);
  assert.ok(phones.length >= 9);
  for (const { id, stories } of phones) assert.equal((render(byPath.get(`ekranlar/${id}.md`)!, byPath, '/').html.match(/ data-telefon>/g) ?? []).length, stories.reduce((sum, { web, native }) => sum + Number(web) + Number(native), 0), id);
});

// ─── Söz ve sayı ───────────────────────────────────────────────────
test('elle yazılan sayfanın andığı her bileşen vardır', () => {
  // Sürüm notu eski adları bilerek anar.
  collect(pages.filter(({ generated, path }) => !generated && path !== 'surumler.md').flatMap(({ path, source }) => unknownNames([source.replace(/```[\s\S]*?```/g, '')]).map((problem) => `${path}: ${problem}`)));
  assert.equal(unknownNames(['Liste gelmezse `ErrorState` durur.', '`Alert`, `<Button>`, `Stack gap="xs"` ve `Alert.Title`', '`SafeAreaProvider`']).length, 1);
});

test('ikon sayfası gerçek hareket sayısını söyler ve her hareketten bir ikon oynatır', () => {
  const kinds = new Set(iconMeta.flatMap(({ motion }) => motion ?? []));
  assert.match(byPath.get('temeller/ikonlar.md')!.source, new RegExp(`\\n${kinds.size} hareket var`));
  const drawing = readFileSync(`${folder}.gitbook/assets/sema/ikonlar/hareket.svg`, 'utf8');
  // Her turun son bir saniyesi dinlenmedir.
  const turns = [...new Map([...drawing.matchAll(/animation:m\d+-(\d+) (\d+)ms [^;}]*\) (\d+)ms/g)].map(([, one, length, at]) => [one, { start: Number(at), end: Number(at) + Number(length) - 1000 }])).values()];
  assert.equal(turns.length, kinds.size);
  assert.ok(turns.every(({ start }, index) => start >= (turns[index - 1]?.end ?? 0)), 'aynı anda tek ikon oynar');
  assert.ok(turns.at(-1)!.end < 5000, 'kendiliğinden oynayan sıra beş saniyeden önce biter (WCAG 2.2.2)');
});

test('görseller yerinde, alternatif metinleri yazılı', () => {
  const problems: string[] = [];
  for (const { path, source } of pages) {
    for (const [, to] of source.matchAll(/(?:src|srcset|href)="([^"]*\.gitbook\/assets\/[^"]+)"/g)) if (!existsSync(folder + resolve(path, to!))) problems.push(`${path}: ${to} yok`);
    for (const [tag] of source.matchAll(/<img [^>]*>/g)) if (!/ alt="[^"]+"/.test(tag)) problems.push(`${path}: alt yok: ${tag}`);
  }
  // Sayfaya yazılan adres sitede `gorsel/` altındadır.
  for (const [path, { html }] of rendered)
    for (const [, src] of html.matchAll(/<img [^>]*src="([^"]+)"/g)) if (!src!.startsWith('/gorsel/') || !existsSync(`${folder}.gitbook/assets/${src!.slice(8)}`)) problems.push(`${path}: çizilen sayfada ${src} yok`);
  collect(problems);
});

test('canlı örneklerin kapak görseli var', () => {
  const problems: string[] = [];
  for (const { path, source } of pages)
    for (const [, url] of source.matchAll(/\{% embed url="([^"]+)" %\}/g)) {
      if (!url!.startsWith(address)) problems.push(`${path}: ${url} sitenin dışında`);
      const story = new URL(url!).searchParams.get('id');
      const has = (end: string) => existsSync(`${folder}.gitbook/assets/kapak/${story}${end}.png`);
      // Telefon kapağıyla aynı olan geniş ya da native kapak saklanmaz.
      const own = url!.includes('/native/') ? '-native' : '';
      const ends = [...(has(own) ? [own, `${own}-koyu`] : ['-dar', '-dar-koyu']), ...(own ? [] : ['-dar', '-dar-koyu'])];
      for (const end of ends) if (!has(end)) problems.push(`${path}: kapak/${story}${end}.png yok`);
    }
  collect(problems);
});

test('yan yana duran ekranların kapakları aynı boydadır: başlıklar ve butonlar tek satırda kalır', () => {
  const problems: string[] = [];
  let compared = 0;
  for (const page of pages) {
    const rows = [...page.source.matchAll(/\{% columns %\}[\s\S]*?\{% endcolumns %\}/g)].map(([row]) => [...row.matchAll(/\{% embed url="([^"]+)" %\}/g)].map(([, url]) => new URL(url!).searchParams.get('id')!)).filter((stories) => stories.length > 1);
    if (rows.length === 0) continue;
    const boxes = new Map([...render(page, byPath, '/').html.matchAll(/<div class="canli" data-adres="[^"]*?id=([\w-]+)[^>]*>(.*?)<\/div>/gs)].map(([, story, inner]) => [story!, /class="dar"><img [^>]*width="(\d+)" height="(\d+)"/.exec(inner!)?.slice(1).join('×')]));
    for (const stories of rows) {
      compared += stories.length;
      if (new Set(stories.map((story) => boxes.get(story) ?? 'ölçü yok')).size > 1 || !boxes.get(stories[0]!)) problems.push(`${page.path}: ${stories.map((story) => `${story} ${boxes.get(story)}`).join(', ')}`);
    }
  }
  collect(problems);
  assert.ok(compared >= 3, 'ilk sayfada yan yana üç canlı ekran durur');
});

test('Bileşenler kartındaki parçalar kendi oranını taşır: aynı yükseklikte dizilir, kenar payı kesilir', () => {
  const { html } = render(byPath.get('README.md')!, byPath, '/');
  const pieces = [...html.matchAll(/<span style="--oran:([\d.]+);--pay:([\d.]+)%"><img [^>]*width="(\d+)" height="(\d+)"/g)].map(([, ...values]) => values.map(Number));
  assert.equal(pieces.length, 3);
  for (const [ratio, edge, width, height] of pieces as [number, number, number, number][]) {
    const inner = width / (1 + (2 * edge) / 100);
    assert.ok(Math.abs(width - inner - 48) < 0.1, `pay iki yanda 24 px: ${(width - inner) / 2}`);
    assert.ok(Math.abs(inner / ratio - (height - 48)) < 1, `oran ${ratio}, görsel ${width}×${height}`);
  }
});

test('koyu temada sarı, yeşil, mercan ve kâğıt kart ışıklı kalır; öteki kartlar sayfanın temasındadır', () => {
  const tones = (path: string, name: 'kart' | 'git') =>
    [...render(byPath.get(path)!, byPath, '/').html.matchAll(new RegExp(`<a class="${name}"[^>]*>`, 'g'))].map(([tag]) => `${/data-ton="([^"]+)"/.exec(tag)![1]}${/ data-lit[ >]/.test(tag) ? ' ışıklı' : ''}`);
  const all = (name: 'kart' | 'git', paths: string[]) => [...new Set(paths.flatMap((path) => tones(path, name)))].sort();
  const lit = ['notice ışıklı', 'play ışıklı', 'record ışıklı', 'success ışıklı'];
  const isLit = (tone: string) => /^(notice|play|record|success)/.test(tone);
  assert.deepEqual(all('kart', ['README.md']).filter((tone) => tone.endsWith('ışıklı')), ['play ışıklı', 'success ışıklı']);
  assert.deepEqual(all('kart', ['temeller/README.md', 'bilesenler/README.md', 'metin/README.md']).filter(isLit), lit);
  const links = all('git', pages.map(({ path }) => path));
  assert.deepEqual(links.filter(isLit), lit);
  const themed = links.filter((tone) => /^(brand|calm|finale|page|welcome)/.test(tone));
  assert.ok(themed.length > 1 && themed.every((tone) => !tone.endsWith('ışıklı')), themed.join(', '));
  // Zemini renkli olmayan kart: tonu yalnızca küçük işaretindedir, kendisi sayfanın temasında kalır.
  const plain = pages.flatMap(({ path }) => (path === 'README.md' ? [] : [...render(byPath.get(path)!, byPath, '/').html.matchAll(/<a class="kart" data-tur="(?:yazi|resim)"[^>]*>/g)].map(([tag]) => tag)));
  assert.ok(plain.length > 0);
  assert.deepEqual(plain.filter((tag) => tag.includes('data-lit')), []);
});

test('çekilen hiçbir görsel boş değil', () => {
  const pictures = globSync('kitap/.gitbook/assets/{bilesen,kapak,marka,temel}/**/*.png', { cwd: root });
  assert.ok(pictures.length > 2000, `${pictures.length} görsel bulundu`);
  collect(pictures.filter((file) => colorsIn(readFileSync(root + file)) < 2).sort());
});

test('çekilen görsellerin toplamı bileşen başına 200 KB payın altında', () => {
  const assets = `${folder}.gitbook/assets/`;
  const total = (readdirSync(assets, { recursive: true }) as string[]).filter((name) => name.endsWith('.png')).reduce((sum, name) => sum + statSync(assets + name).size, 0);
  assert.ok(total < pictureLimit, `${(total / 1e6).toFixed(1)} MB, sınır ${pictureLimit / 1e6} MB`);
});

test('elle yazılan sayfalarda her sayfanın görseli var, cümle en çok 22 kelime, uzun tire yok', () => {
  const problems: string[] = [];
  for (const { path, source, generated } of pages.filter((page) => !page.generated)) {
    if (!/<figure>|data-card-cover|data-size="line"/.test(source)) problems.push(`${path}: görsel yok`);
    if (generated) continue;
    const text = source.replace(/```[\s\S]*?```/g, '').replace(/\{%.*?%\}/g, '').replace(/<[^>]+>/g, '\n').replace(/`[^`]*`/g, 'kod').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
    if (/[—–]/.test(text)) problems.push(`${path}: uzun tire var`);
    for (const line of text.split('\n').flatMap((line) => line.split('|')))
      for (const sentence of line.split(/[.!?:](?:\s|$)/)) {
        const words = sentence.replace(/[*_>#-]/g, ' ').trim().split(/\s+/).filter((word) => /[\p{L}\d]/u.test(word));
        if (words.length > 22) problems.push(`${path}: ${words.length} kelime: ${sentence.trim()}`);
      }
  }
  collect(problems);
});

test('üretilen sayfalar taze', async () => collect(await stale()));
