// Üretilen sayfalar: bileşenler, gruplar, örnek ekranlar, hareket tarifleri ve listeler. Kaynak kodun yanındaki belgedir.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { poses } from '@ds/art';
import { iconCategories, iconMeta } from '@ds/icons/meta';
import type { ComponentDoc } from '../../docs/src/doc.ts';
import { momentCode, nativeSetup, recipeNames, split } from '../../docs/src/doc/motion-code.ts';
import { poseUses } from '../../docs/src/doc/poses.ts';
import { gestures, resultText, sayEnglish, sayTurkish, subjects } from '../../docs/src/pages/screen-reader.ts';
import { byScale, defaultText, sizeTable, sizeText } from '../../docs/src/doc/sizes.ts';
// Paketin girişinde bileşen de var; Node .tsx dosyasını çalıştırmaz.
/* eslint-disable ds/no-deep-import */
import { enMessages, trMessages } from '../../../packages/core/src/messages/all.ts';
import { platformCode } from '../../../packages/mcp-server/src/platform-code.ts';
/* eslint-enable ds/no-deep-import */
import { catalog, rootCode, turkishWords } from '../../../scripts/lib/ai-catalog.ts';
import { readApi, withoutRetired, type ComponentApi, type PropApi, type TypeApi } from '../../../scripts/lib/api.ts';
import { components, kebab, root, type Component } from '../../../scripts/lib/components.ts';
import { site } from '../../../scripts/lib/site.ts';
import { pictureOf } from './kesimler.ts';
import { drawings, kb, manifest, phoneWeights, sounds, tokens, weightNames, weights, type TokenRow } from './sema.ts';

/** Sitenin yayınlandığı adres. GitBook içindeki canlı örnekler de buradan açılır. */
export const address = `${site}/`;
export type Tone = 'page' | 'calm' | 'welcome' | 'record' | 'notice' | 'success' | 'play' | 'brand' | 'finale' | 'accent';

interface Group {
  name: string;
  tone: Tone;
  /** GitBook'taki ikon. Bizdeki karşılığı `isaret.ts` içindedir. */
  icon: string;
  text: string;
}
export const groups: Group[] = [
  { name: 'Yazı ve düzen', tone: 'record', icon: 'align-left', text: 'Ekranın iskeleti: başlık, metin, kutu, yüzey ve boşluk.' },
  { name: 'Eylem', tone: 'accent', icon: 'hand-pointer', text: 'Dokununca bir iş yapan parçalar. Ekranda tek ana iş vardır.' },
  { name: 'Form', tone: 'calm', icon: 'pen-to-square', text: 'Yazma, seçme ve ayarlama. Alanın adı hep görünür.' },
  { name: 'Gezinme', tone: 'success', icon: 'compass', text: 'Nerede olduğunu gösterir, başka yere götürür.' },
  { name: 'Açılır katman', tone: 'welcome', icon: 'layer-group', text: 'Ekranın üstünde açılan parçalar. Kapanınca kaldığınız yere dönersiniz.' },
  { name: 'Veri ve içerik', tone: 'notice', icon: 'table', text: 'Liste, tablo, görsel ve kart. Bilgiyi okunur hâle getirir.' },
  { name: 'Soru', tone: 'brand', icon: 'circle-question', text: 'Sorunun kendisi, şıkları, ipucu ve cevap anı.' },
  { name: 'Ses ve konuşma', tone: 'play', icon: 'volume-high', text: 'Dinleme ve konuşma. Her sesin yanında görünen bir işaret vardır.' },
  { name: 'Oyun', tone: 'success', icon: 'gamepad', text: 'Kelime oyunlarının parçaları.' },
  { name: 'Yolculuk', tone: 'finale', icon: 'passport', text: 'Harita, pasaport, damga ve pati. Kazanılan hiçbir şey eksilmez.' },
  { name: 'Tofy', tone: 'page', icon: 'face-smile', text: 'Yol arkadaşının sahnesi ve sözleri.' },
  { name: 'Durum', tone: 'record', icon: 'hourglass-half', text: 'Beklerken, boşken ve bağlantı yokken ekranda duranlar.' },
  { name: 'Rapor', tone: 'notice', icon: 'chart-simple', text: 'Ebeveyn ve öğretmen için sakin özetler. Sıralama ve kıyas yoktur.' },
];
export const groupPath = (name: string) =>
  `bilesenler/grup-${name.toLocaleLowerCase('tr').normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ı', 'i').replace(/\W+/g, '-')}.md`;
export const toneOf = (component: Component): Tone => groups.find(({ name }) => name === component.group)!.tone;

const suffix = ({ web, native }: { web: boolean; native: boolean }) => (web && native ? '' : web ? '.web' : '.native');
const folder = (name: string) => `${root}apps/docs/src/components/${name}/${name}`;
const byName = new Map(components.map((component) => [component.name, component]));

/** Dosyadaki hikâyelerin kimlikleri, yazıldığı sırayla. */
const storiesIn = (path: string) => [...readFileSync(path, 'utf8').matchAll(/^export const (\w+)/gm)].map(([, name]) => kebab(name!));
const storyFile = (name: string) => `${folder(name)}${suffix(byName.get(name)!)}.stories.tsx`;
/** Bileşenin ilk hikâyesi: canlı örnek ve kapak görseli budur. */
export const firstStory = (name: string): string => storiesIn(storyFile(name))[0]!;

export const readDoc = async (name: string): Promise<ComponentDoc> => ((await import(`${folder(name)}.doc.ts`)) as { default: ComponentDoc }).default;

// ─── Markdown parçaları ────────────────────────────────────────────

const quoted = (value: string) => `"${value.replaceAll('"', '\\"')}"`;
/** Ön bilgi. `tone`, `suzgec` ve `uretildi` bizim alanlarımızdır; GitBook bilmediği alanı atlar. `suzgec` verilen sayfada site bir süzgeç açar, alanın içinde bu örnek durur. */
export const front = ({ description, icon, tone, keywords, suzgec }: { description: string; icon: string; tone: Tone; keywords?: string[]; suzgec?: string }, command = 'node scripts/kitap.ts') =>
  `---\ndescription: ${quoted(description)}\nicon: ${icon}\ntone: ${tone}\n${keywords?.length ? `keywords:\n${keywords.map((word) => `  - ${quoted(word)}\n`).join('')}` : ''}${suzgec ? `suzgec: ${quoted(suzgec)}\n` : ''}uretildi: ${quoted(`Bu dosyayı ${command} yazar. Elle değiştirme.`)}\n---\n`;
const cell = (text: string) => text.replaceAll('|', '\\|').replaceAll('\n', ' ');
const table = (head: string[], rows: string[][]) => [`| ${head.join(' | ')} |`, `|${head.map(() => ' --- ').join('|')}|`, ...rows.map((row) => `| ${row.map(cell).join(' | ')} |`)].join('\n');
const list = (items: string[]) => items.map((item) => `- ${item}`).join('\n');
const attribute = (text: string) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
/** Açık ve koyu görseli olan çizim. */
const figure = (up: string, path: string, alt: string) =>
  `<figure><picture><source srcset="${up}.gitbook/assets/${path}-koyu.png" media="(prefers-color-scheme: dark)"><img src="${up}.gitbook/assets/${path}.png" alt="${attribute(alt)}"></picture></figure>`;
/** Yol dosyaya göre yazılır: aynı klasörde `button.md`, üst klasörde `../temeller/renk.md`. */
export const relative = (from: string, to: string): string => {
  const [fromFolder, toFolder] = [from, to].map((path) => (path.includes('/') ? path.slice(0, path.lastIndexOf('/')) : ''));
  if (fromFolder === toFolder) return to.slice(to.lastIndexOf('/') + 1);
  return (fromFolder ? '../' : '') + to;
};
const link = (from: string, name: string) => `[${name}](${relative(from, `bilesenler/${kebab(name)}.md`)})`;

export const cards = (from: string, items: { title: string; text: string; to: string; cover?: string }[]) => {
  const up = from.includes('/') ? '../' : '';
  return `<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody>${items
    .map(({ title, text, to, cover }) => {
      const target = relative(from, to);
      return `<tr><td><strong>${attribute(title)}</strong></td><td>${attribute(text)}</td><td><a href="${target}">${target}</a></td><td>${cover ? `<a href="${up}.gitbook/assets/${cover}">${cover}</a>` : ''}</td></tr>`;
    })
    .join('')}</tbody></table>`;
};
/** Storybook'taki belge sayfası; `to` verilince sayfanın o bölümünde ya da o satırında açılır. */
const storybook = (page: string, to?: string) => `${address}storybook/?path=/docs/${page}${to === undefined ? '' : `#${to}`}`;
/** Eşi olan sayfanın ilk satırı Storybook'taki eşine götürür. Site o satırı kapağa taşır. */
const tokensThere = `Storybook'ta [token gezgini](${storybook('temel-tokenlar--belge', 'gezgin')}) değerin yolunu, [harita](${storybook('temel-harita--belge')}) onu okuyan parçaları gösterir.`;
const frame = (kind: 'storybook' | 'native', story: string) => `${address}${kind}/iframe.html?id=${story}&viewMode=story&example=1`;
/** Canlı örnek: iki platform iki sekmede. Site bunu kapak görseliyle, tembel yüklenen tek çerçeveye çevirir. `device=phone` verilen ekranı telefon genişliğinde tutar. */
const live = (story: string, { web, native, phone }: { web: boolean; native: boolean; phone?: boolean }) =>
  [
    '{% tabs %}',
    ...(web ? ['{% tab title="React" %}', `{% embed url="${frame('storybook', story)}${phone ? '&device=phone' : ''}" %}`, '{% endtab %}'] : []),
    ...(native ? ['{% tab title="React Native" %}', `{% embed url="${frame('native', story)}" %}`, '{% endtab %}'] : []),
    '{% endtabs %}',
  ].join('\n\n');
export const codeTabs = (items: { tab: string; files: { title: string; lang: string; code: string }[] }[]) =>
  ['{% tabs %}', ...items.flatMap(({ tab, files }) => [`{% tab title="${tab}" %}`, ...files.map(({ title, lang, code }) => `{% code title="${title}" %}\n\`\`\`${lang}\n${code.trim()}\n\`\`\`\n{% endcode %}`), '{% endtab %}']), '{% endtabs %}'].join('\n\n');
const both = (code: string, title: string, { web, native }: { web: boolean; native: boolean }) =>
  codeTabs([
    ...(web ? [{ tab: 'React', files: [{ title, lang: 'tsx', code: platformCode(code, 'web') }] }] : []),
    ...(native ? [{ tab: 'React Native', files: [{ title, lang: 'tsx', code: platformCode(code, 'native') }] }] : []),
  ]);
const page = (...parts: (string | false | undefined)[]) => `${parts.filter(Boolean).join('\n\n')}\n`;

const audiences = { child: 'Çocuk', adult: 'Yetişkin' };
const platformText = ({ web, native }: { web: boolean; native: boolean }) => (web && native ? 'React ve React Native' : web ? 'Yalnızca React' : 'Yalnızca React Native');
/** Token değerinin okunur hâli. */
const modes: Record<string, string> = { light: 'açık', dark: 'koyu', child: 'çocuk', adult: 'yetişkin' };
export const tokenText = ({ value, type }: TokenRow): string => {
  const mark = (text: string) => (type === 'color' && text.startsWith('#') ? `\`${text}\`` : text);
  if (typeof value === 'string') return mark(value);
  const shown = Object.entries(value).filter(([mode]) => modes[mode]);
  if (new Set(shown.map(([, text]) => text)).size === 1) return mark(shown[0]![1]);
  // Bölünmez boşluk: modun adı ile değeri aynı satırda kalır.
  return shown.map(([mode, text]) => `${modes[mode]}\u00a0${mark(text)}`).join(', ');
};

const propRow = ({ name, type, required, default: fallback, text, adult, only }: PropApi) => {
  const notes = [only && `Yalnızca ${only === 'web' ? 'React' : 'React Native'}.`, adult && 'Yalnızca yetişkin ekranında.'].filter(Boolean).join(' ');
  return [`\`${name}\`${required ? ' (zorunlu)' : ''}`, `\`${type}\``, fallback ? `\`${fallback}\`` : '', [text, notes].filter(Boolean).join(' ')];
};
/** Her bileşende bulunan prop'lar ayrı tabloda durur: asıl tablo kısa kalır. */
const common = new Set(['testID', 'accessibilityLabel', 'className', 'id', 'ref', 'style']);
const propTable = ({ props }: TypeApi) => {
  const own = props.filter(({ name }) => !common.has(name));
  return own.length > 0 && table(['Prop', 'Tip', 'Varsayılan', 'Ne yapar'], own.map(propRow));
};

const recipeFile = (id: string, file: string) => `${root}apps/docs/src/recipes/${id}/${file}`;
/** Anların kopyalanan kodu, iki sekmede. Birkaç satıra sığmayan hareketin tarifi de aynı sekmededir. */
function motionCode({ id, web, native }: Component, { moments }: ComponentDoc['motion']): string | false {
  const codes = moments.map((moment) => ({ when: moment.when.replaceAll('`', ''), code: momentCode(id, moment) }));
  const found = codes.filter((entry) => entry.code !== null);
  if (found.length === 0) return false;
  const css = found.flatMap(({ when, code }) => (split(code!.web).css ? [`/* ${when} */\n${split(code!.web).css}`] : []));
  const jsx = [...new Set(found.map(({ code }) => split(code!.web).jsx).filter(Boolean))];
  const lines = found.flatMap(({ when, code }) => (code!.native ? [`// ${when}\n${code!.native}`] : []));
  const used = [...new Set(found.flatMap(({ code }) => code!.recipe ?? []))];
  const recipe = (file: string, lang: string) => used.filter((name) => existsSync(recipeFile(name, file))).map((name) => ({ title: recipeNames[name]!, lang, code: readFileSync(recipeFile(name, file), 'utf8') }));
  return codeTabs([
    ...(web ? [{ tab: 'React', files: [...(css.length ? [{ title: `${id}.css`, lang: 'css', code: css.join('\n\n') }] : []), ...(jsx.length ? [{ title: 'Bileşenle', lang: 'tsx', code: jsx.join('\n') }] : []), ...recipe('web.css', 'css')] }] : []),
    ...(native ? [{ tab: 'React Native', files: [...(lines.length ? [{ title: 'Reanimated', lang: 'tsx', code: `${nativeSetup(lines.join('\n'))}\n\n${lines.join('\n\n')}` }] : []), ...recipe('native.tsx', 'tsx')] }] : []),
  ]);
}

/** Boy tablosu: Storybook'takiyle aynı işlevden, token değerlerinden. */
function sizes({ name, id, audience }: Component, api: ComponentApi): string | false {
  const part = api.parts.find((entry) => entry.name === name) ?? api.parts[0]!;
  const found = sizeTable(name, id, part.props.find((prop) => prop.name === 'size'), tokens, audience);
  if (!found) return false;
  return table(
    ['Boy', ...found.columns.map(({ label }) => label), 'Varsayılan'],
    found.rows.map(({ size, defaults, cells }) => [`**${size}**`, ...cells.map((token) => (token ? sizeText(token) : '')), defaultText(defaults, audience)]),
  );
}

function componentPage(component: Component, doc: ComponentDoc, api: ComponentApi): string {
  const { name, id, web, native, audience } = component;
  const path = `bilesenler/${id}.md`;
  const picture = (file: string, alt: string) => `${figure('../', `bilesen/${id}/${file}`, alt)}\n\n`;
  const example = readFileSync(`${folder(name)}${suffix(component)}.example.tsx`, 'utf8');
  const shared = api.parts[0]!.props.filter((prop) => common.has(prop.name));
  const boxes = sizes(component, api);
  const own = api.vars.map((css) => tokens.find((token) => token.css === css)).filter((token): token is TokenRow => token?.layer === 'component');
  const read = api.vars.map((css) => tokens.find((token) => token.css === css)).filter((token): token is TokenRow => token?.layer === 'semantic');
  const stories = storiesIn(storyFile(name));
  return page(
    front({ description: doc.summary, icon: groups.find((group) => group.name === component.group)!.icon, tone: toneOf(component), keywords: [name, turkishWords[name]!, catalog[name]![1], component.group, ...audience.map((kind) => audiences[kind])] }) + `\n# ${name}`,
    table(['Grup', 'Platform', 'Kitle', 'Deneyin'], [[`[${component.group}](${relative(path, groupPath(component.group))})`, platformText(component), audience.map((kind) => audiences[kind]).join(' ve '), `[Storybook'ta ${stories.length} hâl](${storybook(`${id}--belge`)})`]]),

    // İlk ekranda ikisi birden görünür: ne zaman kullanıldığı ve örneği. Bu yüzden başka bir bölüm araya girmez.
    '## Ne zaman kullanılır',
    list(doc.when),

    '## Canlı örnek',
    live(`${id}--${stories[0]}`, component),
    native && (web ? 'React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.' : 'Önizleme tarayıcıdadır, cihazdaki görünüm değildir.'),

    '## Başkasını seçin',
    list(doc.whenNot.map(({ text, use }) => (use ? `${text}: ${use === 'AppProvider' ? '`AppProvider`' : link(path, use)}` : text))),

    '## Doğru ve yanlış',
    ...doc.rules.map(
      ({ id: rule, do: good, dont, why }) =>
        `{% columns %}\n{% column width="50%" %}\n\n${picture(`${rule}-yap`, `Doğru: ${good}`)}{% hint style="success" %}\n**Doğru.** ${good}\n{% endhint %}\n\n{% endcolumn %}\n\n{% column width="50%" %}\n\n${picture(`${rule}-yapma`, `Yanlış: ${dont}`)}{% hint style="danger" %}\n**Yanlış.** ${dont}\n{% endhint %}\n\n{% endcolumn %}\n{% endcolumns %}\n\n**Neden?** ${why}`,
    ),

    '## Parçaları',
    // Yalnızca native olanın parça çizimi telefon çerçevesindedir, numaraları orada durur.
    web
      ? `{% columns %}\n{% column width="50%" %}\n\n${picture('parcalar', `${name} bileşeninin numaralı parçaları: ${doc.anatomy.parts.map((part, index) => `${index + 1} ${part.name}`).join(', ')}`)}{% endcolumn %}\n\n{% column width="50%" %}\n\n${doc.anatomy.parts.map((part, index) => `${index + 1}. **${part.name}.** ${part.text}`).join('\n')}\n\n{% endcolumn %}\n{% endcolumns %}`
      : doc.anatomy.parts.map((part, index) => `${index + 1}. **${part.name}.** ${part.text}`).join('\n'),

    boxes && '## Boylar',
    boxes,

    '## Davranış',
    table(['Durum', 'Ne olur'], doc.behavior.map(({ topic, text }) => [`**${topic}**`, text])),

    '## Hareket',
    doc.motion.moments.length > 0
      ? table(['Ne zaman', 'Ne olur', "Token'lar"], doc.motion.moments.map(({ when, what, tokens: used }) => [`**${when}**`, what, used.map((token) => `\`${token}\``).join(' ')]))
      : 'Bu bileşen kıpırdamaz. Göz, ekrandaki asıl harekete kalır.',
    motionCode(component, doc.motion),

    '## Metin',
    doc.writing.rules.length > 0 && list(doc.writing.rules),
    doc.writing.examples.length > 0 && table(['Kime', 'Yazın', 'Yazmayın'], doc.writing.examples.map(({ audience: kind, good, bad }) => [audiences[kind], `*${good}*`, `*${bad}*`])),

    '## Erişilebilirlik',
    `**Ekran okuyucu şöyle okur:**\n\n${doc.accessibility.says.map((text) => `> ${text}`).join('\n>\n')}`,
    doc.accessibility.keyboard.length > 0 && table(['Tuş', 'Ne yapar'], doc.accessibility.keyboard.map(({ keys, does }) => [keys.split(', ').map((key) => `<kbd>${key}</kbd>`).join(' '), does])),
    doc.accessibility.notes !== undefined && doc.accessibility.notes.length > 0 && list(doc.accessibility.notes),

    '## Kod',
    'Olduğu gibi çalışır. Her derlemede denenir.',
    both(example, `${name}Example.tsx`, component),

    "## Prop'lar",
    ...api.parts.flatMap((part, index) => [api.parts.length > 1 && `### ${part.name}`, (index > 0 || api.parts.length > 1) && part.text, propTable(part) || 'Kendine özgü prop yoktur.']),
    ...api.types.flatMap((type) => [`### ${type.name}`, type.text, propTable(type)]),
    shared.length > 0 && `<details>\n\n<summary>Bütün bileşenlerde bulunan prop'lar</summary>\n\n${table(['Prop', 'Tip', 'Varsayılan', 'Ne yapar'], shared.map(propRow))}\n\n</details>`,

    "## Token'lar",
    own.length > 0
      ? `Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: \`packages/tokens/tokens/component\`.\n\n<details>\n\n<summary>${name} okur: ${own.length} bileşen token'ı</summary>\n\n${table(['Token', 'Değer', 'Bağlı olduğu'], byScale(own).map((token) => [`\`${token.id}\``, tokenText(token), token.chain[0] ? `\`${token.chain[0]}\`` : '']))}\n\n</details>`
      : 'Kendi token\'ı yoktur. Anlamsal değerleri doğrudan okur.',
    read.length > 0 && `Doğrudan okuduğu anlamsal değerler: ${byScale(read).map((token) => `\`${token.id}\``).join(' ')}`,

    '## Yakın bileşenler',
    cards(path, [
      ...(playersOf[name] ? [{ title: 'Telefonda sesi bağlamak', text: playersOf[name], to: 'baslangic/ses-ve-video.md' }] : []),
      ...doc.related.map((other) => (other === 'AppProvider' ? { title: other, text: 'Tema, dil, kitle, ses ve hareket ayarı', to: 'baslangic/kurulum.md' } : { title: other, text: summaries.get(other) ?? '', to: `bilesenler/${kebab(other)}.md` })),
    ]),
  );
}
/** React Native'de çalıcısını ya da mikrofonunu uygulamadan bekleyen bileşenler. */
const playersOf: Record<string, string> = {
  AudioButton: 'React Native’de çalıcıyı uygulama verir. Hazır kodu burada.',
  AudioPlayer: 'React Native’de çalıcıyı uygulama verir. Hazır kodu burada.',
  WordCard: 'React Native’de çalıcıyı uygulama verir. Hazır kodu burada.',
  VideoPlayer: 'React Native’de oynatıcıyı uygulama verir. Hazır kodu burada.',
  SpeakButton: 'React Native’de mikrofonu uygulama verir. Hazır kodu burada.',
};
const summaries = new Map<string, string>();

function groupPage(group: Group, docs: Map<string, ComponentDoc>): string {
  const path = groupPath(group.name);
  const members = components.filter((component) => component.group === group.name);
  // Yedi durumun cevabı kitapta canlı açılır (`canli/cevaplar`). Tablo onun altında kapanan satıra iner; betik yoksa açık durur.
  const folded = path === groupPath('Açılır katman') ? ['<details open>', '<summary>Bütün durumlar</summary>', '</details>'] : [];
  const choices = members.flatMap(({ name }) => docs.get(name)!.whenNot.filter(({ use }) => use && use !== 'AppProvider').map(({ text, use }) => [link(path, name), text, link(path, use!)]));
  return page(
    front({ description: group.text, icon: group.icon, tone: group.tone }) + `\n# ${group.name}`,
    `Bu grupta ${members.length} bileşen var. Birini seçin, örneğini ve kurallarını görün.`,
    cards(path, members.map((component) => ({ title: component.name, text: docs.get(component.name)!.summary, to: `bilesenler/${component.id}.md`, cover: `${pictureOf(component)}.png` }))),
    '## Hangisini seçmeli',
    ...folded.slice(0, 2),
    'Aklınızdaki bileşen soldaysa ve durum buna uyuyorsa sağdakini alın.',
    table(['Şunun yerine', 'Durum buysa', 'Bunu alın'], choices),
    ...folded.slice(2),
    '## Kim için, nerede',
    table(['Bileşen', 'Platform', 'Kitle', 'Boylar'], members.map((component) => [link(path, component.name), platformText(component), component.audience.map((kind) => audiences[kind]).join(' ve '), component.sizes.map((size) => `\`${size}\``).join(' ')])),
  );
}

// ─── Örnek ekranlar ────────────────────────────────────────────────

export interface Screen {
  id: string;
  title: string;
  story: string;
  file: string;
  /** Ekranın ne olduğu: kodun üstündeki açıklama. */
  text: string;
  /** Belgesinde `device: 'phone'` yazan ekran kitapta da telefon genişliğinde durur. */
  phone: boolean;
  stories: { id: string; name: string; text: string; web: boolean; native: boolean }[];
}
const screenLook: Record<string, { tone: Tone; icon: string; rules: string[] }> = {
  karsilama: { tone: 'welcome', icon: 'hand', rules: ['Çocuktan ad, okul ya da adres istenmez.', 'Her adımda tek ana buton vardır.', 'İlk damga hemen basılır; çocuk yolculuğun nereye gittiğini görür.'] },
  soru: { tone: 'brand', icon: 'circle-question', rules: ['Tofy, cevap verilmeden önce ekranda durmaz.', 'İlk yanlışta doğru şık açılmaz.', 'Çocuk çıkarken soru sorulmaz.'] },
  cevap: { tone: 'success', icon: 'check', rules: ['Sonuç renk, işaret ve cümleyle birlikte anlatılır.', 'Şıklar yerinden oynamaz.', 'Dokunuş hareketi sonuna götürür; çocuk beklemez.'] },
  konusma: { tone: 'play', icon: 'microphone', rules: ['Duyulmayan söz yanlış sayılmaz.', 'Yardım basamak basamak artar: örnek, yavaş örnek, başka bir yol.', 'Mikrofon izni ekran açılınca değil, ilk dokunuşta istenir.'] },
  oyunlar: { tone: 'play', icon: 'gamepad', rules: ['Can, süre ve puan yoktur; ilerleme yalnızca artar.', 'Yanlış parça sarı olur, çocuk beklemeden yeniden dener.', 'Geri butonu yüklenirken ve bağlantı yokken de durur.'] },
  pasaport: { tone: 'finale', icon: 'passport', rules: ['Basılan damga hiç silinmez.', 'Gidilmeyen şehir kilitli görünmez.', 'Gelinmeyen gün boş kalır, eksik sayılmaz.'] },
  'gun-sonu': { tone: 'finale', icon: 'moon', rules: ['“Bir tane daha” denmez; kapatmak ödüldür.', 'Yalnızca bugün bitenler söylenir.', 'Ekranda tek Tofy vardır: telefonda vedada gelir, geniş ekranda günün yanında durur.'] },
  'ebeveyn-raporu': { tone: 'notice', icon: 'house', rules: ['Yüzde, sıralama ve kıyas yoktur.', 'Rapor yapılacak tek işle biter.', 'Tofy bu ekranda durmaz.'] },
  ayarlar: { tone: 'calm', icon: 'gear', rules: ['Sesler kapalı başlar; karar vermeden önce örnek dinlenir.', 'Çocuk bu ekrana ebeveyn kapısından geçmeden gelmez.', 'Silme en sonda durur, buton ne sileceğini söyler.'] },
  'aile-hesabi': { tone: 'calm', icon: 'user-plus', rules: ['Kurulum ebeveyn kapısının arkasındadır.', 'Çocuğun gerçek adı ve fotoğrafı istenmez.', 'Hata yalnızca yazılan alandan çıkınca söylenir.'] },
  'ogretmen-paneli': { tone: 'record', icon: 'chalkboard-user', rules: ['Çocuklar ada göre dizilir; puan sütunu yoktur.', 'Her sayının arkasındaki çocuklar bir basış uzaktadır.', 'Tofy ve amblem bu ekranda durmaz.'] },
  sinif: { tone: 'record', icon: 'users', rules: ['Çocuklar ada göre dizilir; puan, sıra ve yüzde yoktur.', 'Görev butonu kime gideceğini basmadan önce yazar.', 'Geri alınabilen iş sorulmaz, bildirim geri getirir.'] },
  'sinif-formu': { tone: 'page', icon: 'people-group', rules: ['Hata yalnızca gönderince çıkar, düzelince hemen kalkar.', 'Her hata alanının altında ve üstteki özette aynı cümledir.', 'Silme buton üstünde ne sileceğini söyler.'] },
};
/** Karttaki resmi açılışı değil, sonraki adımı olan ekran ve oraya götüren buton. Karşılama Tofy ile açılır; sayfanın başında zaten bir Tofy durur. */
export const cardStep: Record<string, string> = { karsilama: 'Open it' };
/** Ekranın Örnek ekranlar sayfasındaki resmi. */
export const cardOf = ({ id, story }: Pick<Screen, 'id' | 'story'>) => `kapak/${story}${cardStep[id] ? '-adim' : ''}-dar.png`;
export function screens(): Screen[] {
  const base = `${root}apps/docs/src/screens/`;
  if (!existsSync(base)) return [];
  const found = readdirSync(base).flatMap((name): Screen[] => {
    const [file, story] = [`${base}${name}/${name}.tsx`, `${base}${name}/${name}.stories.tsx`];
    if (!existsSync(file) || !existsSync(story)) return [];
    const source = readFileSync(story, 'utf8');
    const id = /id: 'ekranlar-([\w-]+)'/.exec(source)?.[1];
    const title = /title: 'Ekranlar\/([^']+)'/.exec(source)?.[1];
    if (!id || !title) throw new Error(`${story}: ekranın \`id\`si ya da \`title\`ı okunamadı, kitapta sayfası olmazdı.`);
    if (!screenLook[id]) throw new Error(`apps/kitap/src/sayfalar.ts: "${id}" ekranı \`screenLook\` içinde yok, kitapta sayfası olmazdı.`);
    // Tek platformun hikâyesi ayrı dosyadadır ve yalnızca o platformun sekmesinde açılır.
    const stories = ([['', true, true], ['.web', true, false], ['.native', false, true]] as const).flatMap(([platform, web, native]) => {
      const own = `${base}${name}/${name}${platform}.stories.tsx`;
      return existsSync(own) ? [...readFileSync(own, 'utf8').matchAll(/(?:\/\*\* ([^\n]*?) \*\/\n)?export const (\w+)/g)].map(([, text, story]) => ({ id: `ekranlar-${id}--${kebab(story!)}`, name: story!, text: text ?? '', web, native })) : [];
    });
    // Ekranın üstündeki açıklama sayfanın da açıklamasıdır; bir satır da olabilir, birkaç satır da.
    const text = new RegExp(`/\\*\\*((?:(?!\\*/)[^])*)\\*/\\nexport function ${name}\\b`).exec(readFileSync(file, 'utf8'))?.[1]?.replace(/\s*\n\s*\*?\s*/g, ' ').trim();
    if (!text) throw new Error(`${file}: ${name} bileşeninin üstünde açıklama yok, kitaptaki sayfası açıklamasız kalırdı.`);
    const phone = readFileSync(`${base}${name}/${name}.doc.ts`, 'utf8').includes("device: 'phone'");
    return [{ id, title, story: stories[0]!.id, file, text, phone, stories }];
  });
  const order = Object.keys(screenLook);
  return found.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
}
const storyNames: Record<string, string> = {
  Default: 'İlk hâli',
  Correct: 'Doğru cevap',
  NotYet: 'Henüz değil',
  Loading: 'Yüklenirken',
  Offline: 'Bağlantı yokken',
  EmptyMap: 'Boş harita',
  FirstOpen: 'İlk açılış',
  FirstVisit: 'İlk ziyaret',
  FullClass: 'Kalabalık sınıf',
  LastStep: 'Son adım',
  LongSentence: 'Uzun cümle',
  NewClass: 'Yeni sınıf',
  NotLoaded: 'Ekran açılmayınca',
  QuietWeek: 'Sessiz hafta',
  Refreshed: 'Aşağı çekince yenilenir',
  Saved: 'Kaydedilmiş sınıf',
  Stamped: 'Yeni damgayla',
  Swipe: 'Satır kaydırılır',
  WithKeyboard: 'Klavye açıkken',
  WebPage: 'Web sitesinde',
};
/** Kitap Türkçedir: hikâyenin İngilizce adı başlığa çıkmaz. */
function storyTitle(name: string): string {
  const title = storyNames[name];
  if (!title) throw new Error(`apps/kitap/src/sayfalar.ts: "${name}" hâlinin Türkçe adı \`storyNames\` içinde yok.`);
  return title;
}
function screenPage(screen: Screen): string {
  const path = `ekranlar/${screen.id}.md`;
  const code = readFileSync(screen.file, 'utf8');
  const used = [...new Set([...code.matchAll(/import (?:type )?\{([^}]*)\} from '@ds\/ui'/g)].flatMap(([, names]) => names!.split(',').map((name) => name.trim())))].filter((name) => byName.has(name));
  const look = screenLook[screen.id]!;
  const platforms = { web: true, native: true, phone: screen.phone };
  return page(
    front({ description: screen.text, icon: look.icon, tone: look.tone, keywords: [screen.title, 'örnek ekran'] }) + `\n# ${screen.title}`,
    `[Bu ekranı Storybook'ta](${storybook(`ekranlar-${screen.id}--belge`)}) telefon, tablet ve masaüstü boyunda deneyin.`,
    '## Canlı ekran',
    ...(screen.stories.length > 1 ? screen.stories.flatMap((story) => [`### ${storyTitle(story.name)}`, story.text, live(story.id, { ...platforms, web: story.web, native: story.native })]) : [live(screen.story, platforms)]),
    'React Native sekmesi tarayıcıdaki önizlemedir. Ekrandaki veri örnektir.',
    '## Bu ekranın kuralları',
    list(look.rules),
    '## Kullandığı bileşenler',
    `Ekran ${used.length} hazır bileşenden kurulur. Kendi rengi ve ölçüsü yoktur.`,
    cards(path, used.map((name) => ({ title: name, text: summaries.get(name)!, to: `bilesenler/${kebab(name)}.md` }))),
    '## Kod',
    'Kopyalayın, verileri kendi verinizle değiştirin.',
    both(code, `${screen.file.split('/').at(-1)}`, platforms),
  );
}

// ─── Hareket tarifleri ─────────────────────────────────────────────

export const recipes = [
  { id: 'basis', icon: 'hand-pointer', title: 'Basış', text: 'İner ve koyulaşır. Bırakınca döner, koyu ton biraz geç silinir.', when: 'Dokunulan her parçada: buton, şık, kart.', alt: 'Buton iner ve geri döner.' },
  { id: 'belirme', icon: 'arrow-up', title: 'Yerine kayma', text: 'Balon, ipucu ve kart 16 px alttan gelir. Yazı beklemeden okunur.', when: 'Ekrana sonradan gelen parçada.', alt: 'Kart alttan yerine kayar.' },
  { id: 'sirayla', icon: 'list-ol', title: 'Sırayla gelme', text: 'Parmak arası 110 ms, harf arası 40 ms, çubuk arası 60 ms.', when: 'Yan yana duran küçük parçalarda.', alt: 'Dört parmak sırayla basar.' },
  { id: 'uzun-yol', icon: 'route', title: 'Uzun yol', text: '64 px’ten uzağa giden harf ya da kart kalkar, ötekilerin üstünden kayar, varınca oturur. Sesi o an duyulur.', when: 'Bir parça yerinden uzağa gidince: harf yuvasına, kart sırasına.', alt: 'Harf ötekilerin üstünden kayar, yerine oturur.' },
  { id: 'isaret', icon: 'check', title: 'İşaretin basması', text: 'Tik eğik gelir, düz oturur. Yetişkin ekranında eğim yoktur.', when: 'Seçimde ve cevap anında.', alt: 'Tik eğik gelir, düz oturur.' },
  { id: 'kart', icon: 'clone', title: 'Kartın dönmesi', text: 'Kart ortasından döner. Yarıda dokunulursa oradan geri döner.', when: 'Kelime kartında ve hafıza oyununda.', alt: 'Kart döner, arkası görünür.' },
  { id: 'cubuk', icon: 'bars-progress', title: 'Çubuğun dolması', text: 'Genişlik değil konum değişir; ekran yeniden dizilmez, takılmaz.', when: 'İlerleme çubuğunda.', alt: 'Çubuk soldan sağa dolar.' },
  { id: 'damga', icon: 'stamp', title: 'Damganın basması', text: 'Yukarıda bekler, hızlı basar, mürekkep halkası açılır.', when: 'Görev ya da şehir bitince.', alt: 'Damga basılır, halkası açılır.' },
  { id: 'panel', icon: 'window-maximize', title: 'Alttan gelen panel', text: 'Açılırken akar, kapanırken daha hızlı gider.', when: 'Seçim ve ayrıntı ekranın üstünde açılınca.', alt: 'Panel alttan gelir.' },
  { id: 'azaltilmis', icon: 'pause', title: 'Azaltılmış hareket', text: 'Token okuyan her hareket kendiliğinden azalır. Kendi oynatıcınız varsa sorun.', when: 'Kendi videonuzu ya da çiziminizi oynatırken.', alt: 'Tam ve azaltılmış hareket yan yana.' },
] as const;
function recipePage({ id, icon, title, text, when, alt }: (typeof recipes)[number]): string {
  const read = (file: string) => (existsSync(`${root}apps/docs/src/recipes/${id}/${file}`) ? readFileSync(`${root}apps/docs/src/recipes/${id}/${file}`, 'utf8') : undefined);
  const [web, css, native] = [read('web.tsx')!, read('web.css'), read('native.tsx')!];
  const names = [...new Set([...`${css ?? ''}${web}`.matchAll(/--ds-((?:motion|delay|offset|scale|tilt|opacity)-[\w-]+)/g)].map(([, name]) => name!))];
  const used = names.map((name) => tokens.find((token) => token.css === `--ds-${name}`)).filter((token): token is TokenRow => Boolean(token));
  return page(
    front({ description: text, icon, tone: 'welcome', keywords: ['hareket', 'animasyon', title] }) + `\n# ${title}`,
    `[Hareketi Storybook'ta deneyin](${storybook('temel-hareket--belge', 'tarif')})`,
    `<figure><img src="../.gitbook/assets/sema/hareket/${id}.svg" alt="${alt}"></figure>`,
    `**Yeri:** ${when}`,
    used.length > 0 && `## Token'lar\n\nSüre ve eğri elle yazılmaz. İki platform da aynı adı okur.\n\n${table(['Token', 'Değer', 'Ne için'], used.map((token) => [`\`${token.id}\``, tokenText(token), token.description ?? '']))}`,
    '## Kod',
    'Storybook’taki örnek, bu kodun kendisidir.',
    codeTabs([
      { tab: 'React', files: [{ title: `${id}.tsx`, lang: 'tsx', code: web }, ...(css ? [{ title: 'web.css', lang: 'css', code: css }] : [])] },
      { tab: 'React Native', files: [{ title: `${id}.tsx`, lang: 'tsx', code: native }] },
    ]),
    id !== 'azaltilmis' && '{% hint style="info" %}\nCihazda hareket azaltma açıksa bu hareket kendiliğinden kısalır. Ayrıca kod yazmanız gerekmez.\n{% endhint %}',
  );
}

// ─── Listeler ──────────────────────────────────────────────────────

/** Token aileleri, okunduğu sırayla. Kod yazan `fill` diye, tasarlayan "Dolgu" diye arar. */
const tokenFamilies: Record<string, Record<string, string>> = {
  Renk: { text: 'Yazı rengi', fill: 'Dolgu', surface: 'Yüzey', border: 'Kenar rengi', icon: 'İkon rengi', tone: 'Marka tonu', chart: 'Grafik', day: 'Günün saati', person: 'Kişi rengi', game: 'Oyun kartı', logo: 'Logo rengi', scrim: 'Örtü' },
  Yazı: { type: 'Yazı stili', measure: 'Satır uzunluğu' },
  'Boşluk ve boyut': { space: 'Boşluk', inner: 'İç boşluk', size: 'Boy', 'default-size': 'Varsayılan boy', radius: 'Köşe', pill: 'Hap payı', 'line-width': 'Çizgi kalınlığı', layer: 'Katman sırası', breakpoint: 'Kırılım' },
  Hareket: { motion: 'Hareket', ease: 'Eğri', budget: 'Süre bütçesi', beat: 'Vuruş anı', delay: 'Bekleme', offset: 'Kayma', scale: 'Ölçek', tilt: 'Eğim', opacity: 'Opaklık' },
};
function tokenList(): string {
  const semantic = tokens.filter((token) => token.layer === 'semantic');
  const familyOf = ({ id }: TokenRow) => id.split('.')[0]!;
  const named = new Set(Object.values(tokenFamilies).flatMap(Object.keys));
  for (const token of semantic) if (!named.has(familyOf(token))) throw new Error(`"${familyOf(token)}" token ailesinin Türkçe adı yok: apps/kitap/src/sayfalar.ts, tokenFamilies`);
  return page(
    front({ description: `Kodda ve tasarımda kullanılan ${semantic.length} anlamsal değer, adı ve karşılığıyla.`, icon: 'list', tone: 'calm', keywords: ['token listesi', 'css değişkeni'], suzgec: 'fill.primary, #8350da, köşe' }) + '\n# Token listesi',
    tokensThere,
    'Web’de adın başına `--ds-` gelir, nokta tire olur: `space.md` için `--ds-space-md`. React Native’de `useTokens()` aynı adı verir: `t.space.md`. Satırında “CSS’te yok” yazan değer yalnızca kodda okunur.',
    // Aile kapalı gelir: sayfa bütün listesiyle bir ekranda gezilir, aranan aile dokununca açılır. Betik gerekmez.
    ...Object.entries(tokenFamilies).flatMap(([kind, families]) => [
      `## ${kind}`,
      ...Object.entries(families).map(([family, name]) => `<details>\n\n<summary>${name} (${family})</summary>\n\n${table(['Token', 'Değer', 'Ne için'], byScale(semantic.filter((token) => familyOf(token) === family)).map((token) => [`\`${token.id}\``, tokenText(token), `${token.description ?? ''}${token.css ? '' : '. CSS’te yok'}`]))}\n\n</details>`),
    ]),
    '## Bileşen token’ları',
    `${tokens.filter((token) => token.layer === 'component').length} bileşen token'ı daha var. Her biri kendi bileşeninin sayfasında, en alttadır.`,
  );
}
function iconList(): string {
  return page(
    front({ description: `Pakette bulunan ${iconMeta.length} ikon, kategorilere göre.`, icon: 'icons', tone: 'success', keywords: ['ikon listesi'] }) + '\n# İkon listesi',
    `[İkonu Storybook'ta adıyla bulun](${storybook('temel-ikonlar--belge', 'bul')})`,
    'Altındaki ad dosyanın adıdır. Koddaki adı büyük harfle başlar ve `Icon` ile biter: `listen` için `ListenIcon`.',
    ...iconCategories.flatMap(({ id, label }) => {
      const members = iconMeta.filter((meta) => meta.category === id);
      return [
        `## ${label.tr}`,
        `<figure><img src="../.gitbook/assets/sema/ikon/${id}.svg" alt="${label.tr}: ${members.length} ikon"></figure>`,
        `<details>\n\n<summary>${label.tr}: adları ve arama kelimeleri</summary>\n\n${table(['Kodda', 'Arama kelimeleri', 'Nerede'], members.map((meta) => [`\`${meta.exportName}\``, meta.tags.tr.join(', '), meta.childAllowed ? 'Her ekranda' : 'Yalnızca yetişkin']))}\n\n</details>`,
      ];
    }),
  );
}
const isEmblem = (name: string) => ['emblem-fill', 'emblem-loading', 'stamp-press'].includes(name);
function motionList(): string {
  const path = 'temeller/tofy-hareketleri.md';
  const bears = manifest.motions.filter(({ name }) => !isEmblem(name));
  const row = ({ name, duration, loop, use, avoid }: (typeof bears)[number]) => [`\`${name}\``, `${duration} ms${loop ? ', döner' : ''}`, use, avoid];
  return page(
    front({ description: `Tofy’nin ${bears.length} hareketi. Her birinin tek bir yeri vardır.`, icon: 'person-walking', tone: 'page', keywords: ['Tofy', 'Lottie', 'hareket'] }) + '\n# Tofy’nin hareketleri',
    `[Hareketleri Storybook'ta oynatın](${storybook('temel-character--belge', 'hareketler')})`,
    cards(path, bears.map(({ name, alt, use }) => ({ title: name, text: `${alt.tr} ${use}`, to: 'bilesenler/character-stage.md', cover: `tofy/${name}.svg` }))),
    '## Yeri ve durmadığı yer',
    table(['Hareket', 'Süre', 'Yeri', 'Durmadığı yer'], bears.map(row)),
    '## Duran pozları',
    'Hareketin ardından ya da hareketsiz ekranda durur. `CharacterStage`’e `pose` verilir: `<CharacterStage motion="hello" pose="welcome" />`.',
    cards(path, Object.entries(poseUses).map(([name, use]) => ({ title: name, text: `${poses[name as keyof typeof poseUses].altTr} ${use}`, to: 'bilesenler/character-stage.md', cover: `tofy/poz/${name}.svg` }))),
    '## Pati ve damga',
    'Uygulamada bunları bileşenler çizer. Dosyalar tanıtım, video ve başka ekipler içindir.',
    table(['Hareket', 'Süre', 'Yeri', 'Durmadığı yer'], manifest.motions.filter(({ name }) => isEmblem(name)).map(row)),
  );
}
function soundList(): string {
  const kinds = [['wood', 'Tahta', 'Sonuç. Tok ve kısa: bir şey tamamlandı.'], ['paper', 'Kâğıt', 'Hareket. Sayfa, kart, adım.'], ['ink', 'Mürekkep', 'Kazanım. Damla ve seçim.'], ['voice', 'Islık', 'Tofy. Kelime söylemez, sesini duyurur.']] as const;
  return page(
    front({ description: `${sounds.length} ses, ne zaman çaldığı ve ne kadar sürdüğü.`, icon: 'music', tone: 'notice', keywords: ['efekt', 'ses listesi'] }) + '\n# Ses listesi',
    `[Sesleri Storybook'ta dinleyin](${storybook('temel-ses--belge', 'studyo')})`,
    '<figure><img src="../.gitbook/assets/sema/ses/aileler.svg" alt="Dört ses ailesi: tahta, kâğıt, mürekkep, ıslık"></figure>',
    'Çizgideki her nokta bir sestir; sağa gittikçe ses yükselir.',
    ...kinds.flatMap(([kind, name, text]) => [`## ${name}`, text, table(['Ne zaman', 'Kodda', 'Duyulan süre', 'Düzey'], sounds.filter((sound) => sound.kind === kind).map((sound) => [sound.when, `\`${sound.name}\``, `${sound.audible} ms`, `${String(sound.level).replace('.', ',')} LUFS`]))]),
  );
}
/** VoiceOver ve TalkBack'in elle denetim listesi. Satırlar Storybook sayfasıyla aynı dosyadan gelir. */
function screenReader(): string {
  const path = 'temeller/ekran-okuyucu.md';
  return page(
    front({ description: 'VoiceOver ve TalkBack ile elle bakılacak liste: ne yapılır, ne duyulur.', icon: 'ear-listen', tone: 'success', keywords: ['voiceover', 'talkback', 'elle denetim'] }) + '\n# Ekran okuyucu denetimi',
    `[Listeyi Storybook'ta açın](${storybook('temel-ekran-okuyucu--belge')})`,
    'Gerçek telefonda, gözünüz kapalı deneyin. Dili bir kez İngilizce, bir kez Türkçe yapın. Denenmeyen satır “Denenmedi” kalır.',
    '## Hareketler',
    table(['Listedeki adı', 'VoiceOver', 'TalkBack', 'Ne yapar'], gestures.map(({ name, ios, android, does }) => [name, ios, android, does])),
    ...subjects.flatMap(({ title, page: id, start, steps }) => [
      `## ${title}`,
      start,
      table(['Hareket', 'Beklenen okuma, EN', 'Beklenen okuma, TR', 'iOS', 'Android'], steps.map(({ does, hears, ios, android }) => [does, hears(enMessages, sayEnglish), hears(trMessages, sayTurkish), resultText(ios), resultText(android)])),
      byName.has(title) ? link(path, title) : `[Soru ekranını açın](${storybook(id)})`,
    ]),
  );
}
/** Hazır metin bir işlevse örnek değerle okunur. */
function performance(): string {
  const heavy = Object.entries(weights.components).sort(([, a], [, b]) => b - a);
  const motions = manifest.motions.filter(({ name }) => !isEmblem(name)).map(({ size }) => size.lottie.gzip / 1024);
  const path = 'temeller/performans.md';
  const { empty, modules, library } = phoneWeights;
  const mb = (value: number) => `${value.toLocaleString('tr', { maximumFractionDigits: 1 })} MB`;
  return page(
    front({ description: 'Ekran önce açılır, süs sonra gelir. Her dosyanın bir boy sınırı var.', icon: 'gauge-high', tone: 'success', keywords: ['boyut', 'yükleme', 'hız'] }) + '\n# Performans',
    `[Her bileşenin ağırlığını Storybook'ta görün](${storybook('temel-performans--belge', 'bilesenler')})`,
    '## Bütçe',
    `Web’de çocuğun soru ekranı bütün koduyla ${kb(weights.totals.question!.kb)}. Her sayının bir sınırı var, aşılırsa yayın durur.`,
    `<figure><img src="../.gitbook/assets/sema/performans/butce.svg" alt="${drawings['performans/butce']!.alt}"></figure>`,
    table(['Ne', 'Ölçülen', 'Sınır', 'Not'], weightNames.map(([id, name, note]) => [name, kb(weights.totals[id]!.kb), kb(weights.totals[id]!.limit), note])),
    '## Ne zaman ne iner',
    table(
      ['Ne zaman', 'Web’de ne iner'],
      [
        ['İlk açılışta', 'Ekrandaki bileşenlerin kodu, tek stil dosyası, üç font dosyası'],
        ['Ekrana gelince', `Tofy’nin oynatıcısı ve bir hareketi (${kb(Math.min(...motions))} ile ${kb(Math.max(...motions))} arası), damga ve şehir çizimi, aşağıda kalan fotoğraf`],
        ['İstenince', 'Efekt sesleri, öbür alfabelerin font dosyaları, ayrı yüklediğiniz ekranlar'],
      ],
    ),
    '## Ağır ekranı ayrı yükleyin',
    'Takvim, tablo ve uzun listeli seçim yetişkin ekranındadır. Çocuğun indirdiği dosyaya girmesin.',
    "{% tabs %}\n\n{% tab title=\"React\" %}\n\n```tsx\nconst Report = lazy(() => import('./Report.tsx'));\n\n<Suspense fallback={<LoadingState />}>\n  <Report />\n</Suspense>;\n```\n\n{% endtab %}\n\n{% tab title=\"Expo Router\" %}\n\n```tsx\n// app/family/report.tsx: her rota kendi dosyasıdır, ekran açılınca yüklenir.\nexport { Report as default } from '@/screens/Report';\n```\n\n{% endtab %}\n\n{% endtabs %}",
    '## Telefon uygulamasına ne ekler',
    'Telefonda kod, çizim ve font uygulamayla birlikte kurulur, ekran açılırken ağ beklenmez. Telefonun paketleyicisi kullanılmayan bileşeni atmaz: tek buton alsanız da kütüphanenin tamamı girer.',
    table(
      ['Boş Expo uygulamasına eklenen', 'Kod', 'Çizim, hareket, font'],
      [
        ['İstenen paketler: Reanimated, SVG, Lottie ve öbürleri', mb(modules.code - empty.code), mb(modules.assets - empty.assets)],
        ['TofyGo kütüphanesi', mb(library.code - modules.code), mb(library.assets - modules.assets)],
      ],
    ),
    `Boş uygulamanın kodu ${mb(empty.code)}. Sayılar Android paketindeki sıkıştırılmamış dosyalardır. Çizim ancak ekrana gelince açılır.`,
    '## Hareket neden takılmaz',
    list(['Yalnızca `transform` ve `opacity` canlanır. Tarayıcı sayfayı yeniden dizmez.', 'React Native’de hareket arayüz iş parçacığında koşar. JavaScript meşgulken de akar.', 'Ekrandan çıkan ya da arka sekmede kalan Tofy durur.', 'Ekranda aynı anda tek Tofy ve tek hareket vardır.']),
    '## En ağır on bileşen',
    'Tek başına alındığında web’de kaç KB geldiği. Bileşenler ortak parçaları paylaşır, bu sayılar toplanmaz.',
    table(['Bileşen', 'Boy'], heavy.slice(0, 10).map(([name, size]) => [link(path, name), kb(size)])),
    '{% hint style="info" %}\nSayılar elle yazılmaz. Web’de derlenmiş paket küçültülür, gzip 9 ile sıkıştırılır, React sayılmaz: `pnpm build && pnpm size`. Telefonda boş projeye kurulup ölçülür: `pnpm test:install`.\n{% endhint %}',
  );
}
function sample(value: unknown): string {
  if (typeof value === 'string') return value;
  if (typeof value !== 'function') return '';
  for (const args of [[3, 10], ['London', ['PDF', 'CSV']], [['PDF', 'CSV']], ['London', '5 MB'], ['London', 3, 5]]) {
    try {
      const text = (value as (...items: unknown[]) => unknown)(...args);
      if (typeof text === 'string' && !/NaN|undefined|\[object/.test(text)) return text;
    } catch {
      // Bu örnek değer bu metne uymuyor, sıradaki denenir.
    }
  }
  return '';
}
function messageList(): string {
  const turkish = trMessages as unknown as Record<string, Record<string, unknown>>;
  const sets = Object.entries(enMessages as unknown as Record<string, Record<string, unknown>>)
    .map(([group, texts]) => ({ group, rows: Object.entries(texts).map(([key, value]) => [`\`${key}\``, sample(value), sample(turkish[group]?.[key])]).filter(([, text]) => text) }))
    .filter(({ rows }) => rows.length > 0);
  return page(
    front({ description: 'Bileşenlerin içinde duran bütün sözler, İngilizce ve Türkçe.', icon: 'language', tone: 'brand', keywords: ['çeviri', 'messages', 'locale'] }) + '\n# Hazır metinler',
    `Bileşenler ${sets.reduce((sum, { rows }) => sum + rows.length, 0)} sözü hazır taşır. Sayı ve şehir adı geçen satırlarda örnek değer vardır. Birini değiştirmek için \`AppProvider\` bileşenine \`messages\` verin.`,
    '## Kendi butonunuzda',
    'Ortak sözler uygulamanın kendi parçalarında da kullanılır. Sağlayıcının dili değişince söz de değişir.',
    both("import { CloseIcon } from '@ds/icons';\nimport { commonTexts, IconButton, useMessages } from '@ds/ui';\n\nexport function CloseButton({ onClose }: { onClose: () => void }) {\n  const { close } = useMessages(commonTexts);\n  return <IconButton icon={CloseIcon} label={close} onPress={onClose} />;\n}", 'CloseButton.tsx', { web: true, native: true }),
    ...sets.flatMap(({ group, rows }) => [`## ${group === 'common' ? 'Ortak sözler' : group}`, table(['Anahtar', 'English', 'Türkçe'], rows as string[][])]),
  );
}

// ─── Bütün sayfalar ────────────────────────────────────────────────

/** Yol → içerik. Elle yazılan sayfalar burada yoktur. */
export async function pages(): Promise<Map<string, string>> {
  const docs = new Map(await Promise.all(components.map(async ({ name }) => [name, await readDoc(name)] as const)));
  for (const [name, { summary }] of docs) summaries.set(name, summary);
  const api = readApi();
  const files = new Map<string, string>();
  for (const component of components) files.set(`bilesenler/${component.id}.md`, componentPage(component, docs.get(component.name)!, withoutRetired(api[component.name]!, docs.get(component.name)!.retired)));
  for (const group of groups) files.set(groupPath(group.name), groupPage(group, docs));
  files.set(
    'bilesenler/README.md',
    page(
      front({ description: `React ve React Native için aynı ad ve aynı prop'larla ${components.length} bileşen.`, icon: 'cubes', tone: 'success' }) + '\n# Bileşenler',
      `Her sayfa aynı sırayla gider. Önce ne işe yaradığı ve kuralları gelir, sonra kodu. Tasarımcı ilk yarıyı, geliştirici ikinci yarıyı okur.`,
      cards('bilesenler/README.md', groups.map(({ name, text }) => ({ title: name, text: `${components.filter(({ group }) => group === name).length} bileşen. ${text}`, to: groupPath(name), cover: `sema/kapak/${groupPath(name).slice(11, -3)}.svg` }))),
      '## Hepsi bir arada',
      table(['Bileşen', 'Ne işe yarar', 'Kitle'], [...components].sort((a, b) => a.name.localeCompare(b.name)).map((component) => [link('bilesenler/README.md', component.name), docs.get(component.name)!.summary, component.audience.map((kind) => audiences[kind]).join(' ve ')])),
    ),
  );
  const ready = screens();
  for (const screen of ready) files.set(`ekranlar/${screen.id}.md`, screenPage(screen));
  files.set(
    'ekranlar/README.md',
    page(
      front({ description: 'Bileşenlerin bir araya gelmiş hâli. Kopyalayın, kendi verinizi koyun.', icon: 'mobile-screen', tone: 'finale' }) + '\n# Örnek ekranlar',
      'Bir bileşenin nasıl durduğunu en iyi ekran anlatır. Buradaki ekranlar iki platformda da aynı koddan çizilir.',
      cards('ekranlar/README.md', ready.map((screen) => ({ title: screen.title, text: screen.text, to: `ekranlar/${screen.id}.md`, cover: cardOf(screen) }))),
      '## Ekranların ortak kuralları',
      list(['Ekranda tek ana iş vardır, butonu en alttadır.', 'Renk, ölçü ve hareket bileşenden gelir. Ekran kodunda ham değer yoktur.', 'Aynı ekran telefonda, tablette ve masaüstünde kabına göre yerleşir.', 'Ekrandaki ad ve sayılar örnektir.']),
    ),
  );
  for (const recipe of recipes) files.set(`hareket/${recipe.id}.md`, recipePage(recipe));
  files.set('baslangic/kurulum.md', withRoots(readFileSync(`${root}kitap/baslangic/kurulum.md`, 'utf8')));
  files.set('baslangic/ilk-ekran.md', withFirstScreen(readFileSync(`${root}kitap/baslangic/ilk-ekran.md`, 'utf8')));
  files.set('baslangic/ses-ve-video.md', withAdapters(readFileSync(`${root}kitap/baslangic/ses-ve-video.md`, 'utf8')));
  files.set('temeller/token-listesi.md', tokenList());
  files.set('temeller/ikon-listesi.md', iconList());
  files.set('temeller/tofy-hareketleri.md', motionList());
  files.set('temeller/ses-listesi.md', soundList());
  files.set('temeller/ekran-okuyucu.md', screenReader());
  files.set('temeller/performans.md', performance());
  files.set('metin/hazir-metinler.md', messageList());
  files.set('SUMMARY.md', summary(ready));
  return files;
}

/** Kurulum sayfası elle yazılır; kök kodları (sırasıyla React ve React Native), Metro ayarı ve sürüm aralıkları tek kaynaktan dolar. */
function withRoots(source: string): string {
  const codes = [rootCode.web, rootCode.native];
  const { peerDependencies } = JSON.parse(readFileSync(`${root}packages/react-native/package.json`, 'utf8')) as { peerDependencies: Record<string, string> };
  // Tablodaki aralık paketin kendi aralığıdır.
  const ranged = source.replace(/^\| `([\w-]+)` \| `[^`]*` \|/gm, (row, name: string) => (peerDependencies[name] ? `| \`${name}\` | \`${peerDependencies[name]}\` |` : row));
  return ranged
    .replace(/(\{% code title="Root\.tsx" %\}\n```tsx\n)[\s\S]*?(\n```)/g, (_, head: string, end: string) => `${head}${codes.shift()!}${end}`)
    .replace(/(\{% code title="metro\.config\.js" %\}\n```js\n)[\s\S]*?(\n```)/, (_, head: string, end: string) => `${head}${rootCode.metro}${end}`);
}

/** İlk ekranın sekmelerdeki tam kodu, Storybook'ta oynanan ve tip denetiminden geçen dosyadır: sırasıyla React ve React Native. */
function withFirstScreen(source: string): string {
  const codes = (['web', 'native'] as const).map((side) => readFileSync(`${root}apps/docs/src/recipes/soru/${side}.tsx`, 'utf8').trim());
  return source.replace(/(\{% tab title="[^"]+" %\}\n\n\{% code title="QuestionScreen\.tsx" %\}\n```tsx\n)[\s\S]*?(\n```)/g, (_, head: string, end: string) => `${head}${codes.shift()!}${end}`);
}

/** Ses sayfasındaki dosyalar telefon uygulamasının kendi dosyalarıdır. */
function withAdapters(source: string): string {
  return source.replace(/(\{% code title="(audio\.ts|video\.tsx|speech\.ts)" %\}\n```tsx\n)[\s\S]*?(\n```)/g, (_, head: string, file: string, end: string) => `${head}${readFileSync(`${root}apps/mobile/src/adapters/${file}`, 'utf8').trim()}${end}`);
}

function summary(ready: Screen[]): string {
  const at = (title: string, path: string, depth = 0) => `${'  '.repeat(depth)}* [${title}](${path})`;
  return `${[
    '# Summary',
    '',
    at('TofyGo Design System', 'README.md'),
    '',
    '## Başlangıç',
    '',
    // Bölümün ilk sayfası bölümün adını taşır: menüde, yolda, başlıkta ve ana sayfadaki kartta aynı ad okunur.
    at('Başlangıç', 'baslangic/README.md'),
    at('Kurulum', 'baslangic/kurulum.md'),
    at('30 dakikada soru ekranı', 'baslangic/ilk-ekran.md'),
    at('Kancalar', 'baslangic/kancalar.md'),
    at('Ses, video ve mikrofon', 'baslangic/ses-ve-video.md'),
    at('Yeni marka çıkarma', 'baslangic/yeni-marka.md'),
    at('Sık sorulanlar', 'baslangic/sik-sorulanlar.md'),
    '',
    '## Temeller',
    '',
    at('Temeller', 'temeller/README.md'),
    at('İlkeler', 'temeller/ilkeler.md'),
    at('Renk', 'temeller/renk.md'),
    at('Koyu mod', 'temeller/koyu-mod.md'),
    at('Yazı', 'temeller/yazi.md'),
    at('Boşluk ve boyut', 'temeller/bosluk.md'),
    at('Hareket', 'temeller/hareket.md'),
    at('Tofy', 'temeller/tofy.md'),
    at('Tofy’nin hareketleri', 'temeller/tofy-hareketleri.md', 1),
    at('İkonlar', 'temeller/ikonlar.md'),
    at('İkon listesi', 'temeller/ikon-listesi.md', 1),
    at('Çizimler', 'temeller/cizimler.md'),
    at('Ses ve titreşim', 'temeller/ses.md'),
    at('Ses listesi', 'temeller/ses-listesi.md', 1),
    at('Dil', 'temeller/dil.md'),
    at('Erişilebilirlik', 'temeller/erisilebilirlik.md'),
    at('Ekran okuyucu denetimi', 'temeller/ekran-okuyucu.md', 1),
    at('Performans', 'temeller/performans.md'),
    at('Tokenlar', 'temeller/tokenlar.md'),
    at('Token listesi', 'temeller/token-listesi.md', 1),
    '',
    '## Hareket tarifleri',
    '',
    at('Hareket tarifleri', 'hareket/README.md'),
    ...recipes.map(({ id, title }) => at(title, `hareket/${id}.md`)),
    '',
    '## Bileşenler',
    '',
    at('Bileşenler', 'bilesenler/README.md'),
    ...groups.flatMap(({ name }) => [at(name, groupPath(name)), ...components.filter(({ group }) => group === name).map((component) => at(component.name, `bilesenler/${component.id}.md`, 1))]),
    '',
    '## Örnek ekranlar',
    '',
    at('Örnek ekranlar', 'ekranlar/README.md'),
    ...ready.map(({ id, title }) => at(title, `ekranlar/${id}.md`)),
    '',
    '## Metin',
    '',
    at('Metin', 'metin/README.md'),
    at('Çocuğa yazmak', 'metin/cocuk.md'),
    at('Ebeveyne yazmak', 'metin/ebeveyn.md'),
    at('Öğretmene yazmak', 'metin/ogretmen.md'),
    at('Yasak sözler', 'metin/yasak-sozler.md'),
    at('Hazır metinler', 'metin/hazir-metinler.md'),
    '',
    '## Birlikte çalışmak',
    '',
    at('Yapay zekâ ile çalışmak', 'yapay-zeka.md'),
    at('Katkı', 'katki.md'),
    at('Sürümler', 'surumler.md'),
  ].join('\n')}\n`;
}
