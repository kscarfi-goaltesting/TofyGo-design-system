// Kitabın kendisi: menü, bloklar, bağlantılar, görseller, sözler ve tazelik.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';
import { root } from '../../../scripts/lib/components.ts';
import { stale } from '../../../scripts/kitap.ts';
import { pictureLimit } from '../src/gorsel-siniri.ts';
import { files, folder, frontMatter, read, summary } from '../src/kitap.ts';
import { parse, render, resolve, type Rendered } from '../src/markdown.ts';
import { address } from '../src/sayfalar.ts';

const { pages, byPath } = read();
const collect = (problems: string[]) => assert.deepEqual(problems, [], `\n${problems.slice(0, 20).join('\n')}`);

test('SUMMARY bütün sayfaları içerir, her sayfa SUMMARY içindedir', () => {
  const listed = summary().map(({ path }) => path);
  assert.deepEqual([...listed].sort(), files().filter((path) => path !== 'SUMMARY.md').sort());
  assert.equal(new Set(listed).size, listed.length, 'aynı sayfa iki kez yazılmış');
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
