// Marka klasörünün denetimi: ne eksik, nerede, ne işe yarar. Liste marka kurulurken izlenecek sıradadır.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { characterMotionNames, characterPlaces, silentMoments, soundNames } from '../src/names.ts';
import { appIcons, familiesOf } from './art.ts';
import { draftMark } from './city.ts';
import { beatTolerance, checkHaptics } from './feel.ts';
import { europeanCharacters, lackingCharacters, neededCharacters } from './fonts.ts';
import { brandIds, readBrand, root, type Brand } from './read.ts';
import { fits, shapes } from './schema.ts';
import { readFont } from './sfnt.ts';
import { settleTouchOf, strikesOf } from './strike.ts';

export interface Problem {
  /** Dosya ve alan, marka klasörüne göre */
  where: string;
  message: string;
  /** `note` derlemeyi durdurmaz: marka bu parçayı bilerek boş bırakmış olabilir. */
  level: 'error' | 'note';
}

type Json = { [key: string]: unknown };
const isObject = (value: unknown): value is Json => typeof value === 'object' && value !== null && !Array.isArray(value);

/** `{ref: {brand: {500: {$value}}}}` → `ref.brand.500` */
function idsOf(node: Json, path: string[] = [], out: string[] = []): string[] {
  if ('$value' in node) out.push(path.join('.'));
  else for (const [name, child] of Object.entries(node)) if (!name.startsWith('$') && isObject(child)) idsOf(child, [...path, name], out);
  return out;
}

const tokensDir = join(root, 'packages/tokens/tokens');
const readJson = (file: string): Json => JSON.parse(readFileSync(file, 'utf8')) as Json;

/** Markanın vermesi gereken ham değerler ve onları okuyan token'lar. Liste elle tutulmaz, token kaynağından çıkar. */
export function neededValues(): Map<string, string[]> {
  const shared = new Set(readdirSync(join(tokensDir, 'ref')).flatMap((file) => idsOf(readJson(join(tokensDir, 'ref', file)))));
  const needed = new Map<string, string[]>();
  const visit = (node: Json, path: string[]): void => {
    for (const [name, child] of Object.entries(node)) {
      if (isObject(child)) visit(child, name.startsWith('$') ? path : [...path, name]);
      else for (const [, id] of (Array.isArray(child) ? JSON.stringify(child) : String(child)).matchAll(/\{(ref\.[^{}]+)\}/g)) if (id && !shared.has(id)) needed.set(id, [...new Set([...(needed.get(id) ?? []), path.join('.')])]);
    }
  };
  for (const file of readdirSync(join(tokensDir, 'semantic'))) visit(readJson(join(tokensDir, 'semantic', file)), []);
  const order = (id: string) => tokenFiles.indexOf(fileOf(id));
  return new Map([...needed].sort(([a], [b]) => order(a) - order(b) || a.localeCompare(b, 'en', { numeric: true })));
}

/** Hangi ham değer hangi dosyada durur. */
export const fileOf = (id: string): 'color' | 'type' | 'shape' | 'motion' => (/^ref\.(font-family|font-weight)\./.test(id) ? 'type' : id.startsWith('ref.radius.') ? 'shape' : id.startsWith('ref.easing.') ? 'motion' : 'color');
const tokenFiles = ['color', 'type', 'shape', 'motion'] as const;

/** `brand` verilmezse klasörden okunur. Test, bir yeri bozulmuş markayı verir. */
export function checkBrand(id: string, brand: Brand = readBrand(id)): Problem[] {
  const problems: Problem[] = [];
  const say = (level: Problem['level']) => (where: string, message: string) => void problems.push({ level, where, message });
  const error = say('error');
  const note = say('note');
  identity(brand, error);
  tokens(brand, error);
  fonts(brand, error, note);
  logo(brand, error, note);
  pictures(brand, error, note);
  emblem(brand, error, note);
  character(brand, error, note);
  sounds(brand, error, note);
  haptics(brand, error, note);
  music(brand, error, note);
  icons(brand, error, note);
  return problems;
}

type Say = (where: string, message: string) => void;

function identity({ id, json }: Brand, error: Say): void {
  const file = 'brand.json';
  if (json.id !== id) error(`${file} → id`, `"${json.id}" yazıyor, klasörün adı "${id}". İkisi aynı olmalı.`);
  if (!json.name?.trim()) error(`${file} → name`, 'markanın ekranda görünen adını yaz.');
  if (!/^[a-z][a-z0-9]{1,3}$/.test(json.prefix ?? '')) error(`${file} → prefix`, 'sınıf ve CSS değişkeni öneki: iki ile dört küçük harf, örneğin "ab" yazarsan --ab-text-default olur.');
  if (!/^@[a-z0-9][a-z0-9-]*$/.test(json.scope ?? '')) error(`${file} → scope`, 'paketlerin kapsamı: @ işaretiyle başlar, örneğin "@acme".');
  if (json.prefix === 'ds' || json.scope === '@ds') error(file, '"ds" ortak kodun kendi önekidir, marka başka bir önek seçer.');
  if (!['rounded', 'pill'].includes(json.shape)) error(`${file} → shape`, 'kontrollerin köşesi: "rounded" köşe ölçeğini kullanır, "pill" buton, alan ve sekmeyi hap yapar.');
  if (!json.description?.trim()) error(`${file} → description`, 'markanın kime ne hissettirdiğini bir cümleyle yaz.');
  if (!json.about?.trim()) error(`${file} → about`, 'aynı cümlenin kısa İngilizcesi: "a banking app for small shops". Yapay zekâ araçlarına söylenir.');
  for (const other of brandIds()) {
    if (other === id) continue;
    const { prefix, scope } = readBrand(other).json;
    if (prefix === json.prefix) error(`${file} → prefix`, `"${prefix}" önekini ${other} kullanıyor.`);
    if (scope === json.scope) error(`${file} → scope`, `"${scope}" kapsamını ${other} kullanıyor.`);
  }
}

function tokens(brand: Brand, error: Say): void {
  const written = new Set<string>();
  for (const file of tokenFiles) {
    if (!brand.has('tokens', `${file}.json`)) error(`tokens/${file}.json`, 'dosya yok.');
    else for (const id of idsOf(readJson(brand.path('tokens', `${file}.json`)))) written.add(id);
  }
  const needed = neededValues();
  for (const [id, users] of needed) if (!written.has(id)) error(`tokens/${fileOf(id)}.json → ${id}`, `değer yok. ${users.length > 3 ? `${users.slice(0, 3).join(', ')} ve ${users.length - 3} token daha` : users.join(', ')} bunu okur.`);
  for (const id of written) if (!needed.has(id) && !brandOnly.test(id)) error(`tokens/${fileOf(id)}.json → ${id}`, 'hiçbir token okumuyor. Adını düzelt ya da satırı sil.');
  if (brand.has('tokens/color.json')) sameColor(readJson(brand.path('tokens/color.json')), [], error);
  if (brand.has('tokens/shape.json')) corners(readJson(brand.path('tokens/shape.json')), error);
}

/** Rengin iki yazılışı vardır: `hex` okunmak, `components` hesap için. Biri değişip öbürü kalırsa ekran eski renkte kalır. */
function sameColor(node: Json, path: string[], error: Say): void {
  const value = node.$value;
  if (!isObject(value)) {
    for (const [name, child] of Object.entries(node)) if (isObject(child)) sameColor(child, [...path, name], error);
    return;
  }
  const { hex, components } = value;
  if (typeof hex !== 'string' || !Array.isArray(components)) return;
  const written = `#${components.map((part) => Math.round(Number(part) * 255).toString(16).padStart(2, '0')).join('')}`;
  if (written !== hex.toLowerCase()) error(`tokens/color.json → ${path.join('.')}`, `\`hex\` ${hex} diyor, \`components\` ${written}. Ekrana çıkan ikincisidir. İkisini birlikte yazmak için: pnpm marka:renk`);
}

/** Köşe ölçeği keskinden yumuşağa çıkar, sıfırın altına inmez. */
function corners(json: Json, error: Say): void {
  const steps = isObject(json.ref) && isObject(json.ref.radius) ? json.ref.radius : {};
  let last = 0;
  for (const name of Object.keys(steps).filter((key) => /^\d+$/.test(key)).sort((a, b) => Number(a) - Number(b))) {
    const step = steps[name];
    const px = isObject(step) && isObject(step.$value) ? Number(step.$value.value) : NaN;
    if (Number.isNaN(px)) continue;
    if (px < 0) error(`tokens/shape.json → ref.radius.${name}`, `${px} px yazıyor. Köşe sıfırdan küçük olmaz.`);
    else if (px < last) error(`tokens/shape.json → ref.radius.${name}`, `${px} px, bir önceki basamak ${last} px. Basamaklar keskinden yumuşağa sıralanır.`);
    last = Math.max(last, px);
  }
  for (const name of ['tag', 'bar']) {
    const step = steps[name];
    if (isObject(step) && isObject(step.$value) && Number(step.$value.value) < 0) error(`tokens/shape.json → ref.radius.${name}`, `${step.$value.value} px yazıyor. Köşe sıfırdan küçük olmaz.`);
  }
}
/** Token'ların değil dosyaların okuduğu değerler: dört eğri ikon hareketlerine, karakterin ve çizimlerin rengi denetime girer. */
const brandOnly = /^ref\.(easing|character|drawing)\b/;

function fonts(brand: Brand, error: Say, note: Say): void {
  const { faces, licence } = brand.fonts;
  if (!faces.length) return error('fonts/fonts.json → faces', 'yazı yüzlerini yaz: dosya adı, aile, ağırlık. En az biri normal (400), biri kalın (700).');
  if (faces.map((face, index) => fits(face, shapes.face, `fonts/fonts.json → faces[${index}].`, error)).includes(false)) return;
  const type = brand.has('tokens/type.json') ? readJson(brand.path('tokens/type.json')) : {};
  const at = (...path: string[]): unknown => path.reduce<unknown>((node, name) => (isObject(node) ? node[name] : undefined), type);
  for (const role of ['title', 'text']) {
    const value = at('ref', 'font-family', role, '$value');
    const family = Array.isArray(value) ? value[0] : value;
    if (typeof family === 'string' && !faces.some((face) => face.family === family)) error('fonts/fonts.json → faces', `"${family}" ailesi yok. tokens/type.json onu ${role === 'title' ? 'başlıkta' : 'metinde'} kullanıyor.`);
  }
  const unmade = faces.filter(({ file }) => !brand.has('fonts', `${file}.woff2`) || !brand.has('fonts', `${file}.ttf`)).map(({ file }) => file);
  if (unmade.length || !brand.has('fonts/fonts.css')) error('fonts/', `web ve telefon dosyası yok: ${(unmade.length ? unmade : ['fonts.css']).join(', ')}. Özgün fontu fonts.json içindeki \`source\` ile göster, sonra: pnpm marka:font ${brand.id}`);
  for (const { file } of faces.filter((face) => brand.has('fonts', `${face.file}.ttf`))) {
    const font = readFont(readFileSync(brand.path('fonts', `${file}.ttf`)));
    const [lacking, others] = [lackingCharacters(font, neededCharacters), lackingCharacters(font, europeanCharacters)];
    if (lacking.length) error(`fonts/${file}.ttf`, `fontta şu harfler yok: ${lacking.join(' ')}. Metinler bu harflerde başka bir fonta geçer. Türkçe harfleri tam bir font seç: pnpm marka:font ${brand.id}`);
    else if (others.length) note(`fonts/${file}.ttf`, `Lehçe, Çekçe, Rumence gibi dillerin ${others.length} harfi yok: ${others.slice(0, 8).join(' ')}. Bu dillerdeki bir ad başka bir fontla yazılır.`);
  }
  if (!licence?.trim()) error('fonts/fonts.json → licence', 'fontların lisansını yaz.');
  if (!brand.has('LICENSE-THIRD-PARTY.md')) error('LICENSE-THIRD-PARTY.md', 'fontların ve alınan çizimlerin lisans metinleri burada durur.');
}

function logo(brand: Brand, error: Say, note: Say): void {
  const { logo: own } = brand;
  if (!own.letters?.first) return error('logo/logo.json', 'logonun harf yolları yok. Yazıdan yalın bir logo çıkarmak için: pnpm marka:ciz ' + brand.id);
  fits(own, shapes.logo, 'logo/logo.json → ', error);
  const names = Object.keys(own.colors);
  for (const surface of ['default', 'page', 'record', 'welcome', 'accent', 'success', 'play', 'brand', 'finale']) {
    const name = own.forSurface[surface];
    if (!name) error(`logo/logo.json → forSurface.${surface}`, 'bu zeminde hangi logo durur, yaz.');
    else if (!names.includes(name)) error(`logo/logo.json → forSurface.${surface}`, `"${name}" renklerde yok. Olanlar: ${names.join(', ')}.`);
  }
  for (const file of appIcons.slice(0, 2)) if (!brand.has('app-icon', file)) error(`app-icon/${file}`, `uygulama simgesi yok. Yalın bir simge için: pnpm marka:ciz ${brand.id}`);
  const missing = appIcons.slice(2).filter((file) => !brand.has('app-icon', file));
  if (missing.length) note('app-icon/', `yok: ${missing.join(', ')}. Mağazaya çıkarken gerekir.`);
}

function pictures(brand: Brand, error: Say, note: Say): void {
  const { pictures: own } = brand;
  if (!Object.keys(own.cities).length) note('pictures/pictures.json → cities', 'şehir yok: pasaport, damga ve şehir penceresi yerin adını yazar, çizim göstermez.');
  if (!Object.keys(own.words).length) note('pictures/pictures.json → words', 'kelime çizimi yok: kelime kartları resimsiz kalır.');
  const file = 'pictures/pictures.json → ';
  for (const [name, city] of Object.entries(own.cities)) fits(city, shapes.city, `${file}cities.${name}.`, error);
  for (const [name, word] of Object.entries(own.words)) fits(word, shapes.word, `${file}words.${name}.`, error);
  for (const group of ['scenes', 'neighbours', 'teaching'] as const) for (const [name, picture] of Object.entries(own[group] ?? {})) fits(picture, shapes.picture, `${file}${group}.${name}.`, error);
  for (const [city, { time }] of Object.entries(own.cities)) if (!own.dayTimes.includes(time as string)) error(`pictures/pictures.json → cities.${city}.time`, `"${String(time)}" saatlerde yok. Olanlar: ${own.dayTimes.join(', ')}.`);
  for (const city of own.firstCities) if (!own.cities[city]) error('pictures/pictures.json → firstCities', `"${city}" şehirlerde yok.`);
  for (const family of familiesOf(brand)) {
    const files = family.names.flatMap((name) => {
      const file = family.files?.[name] ?? name;
      return family.pixels ? [`${file}.webp`] : family.webOnly ? [`${file}.svg`] : [`${file}.svg`, `${file}.webp`];
    });
    const missing = [...new Set(files)].filter((file) => !brand.has(family.from, file));
    if (missing.length) error(`${family.from}/`, `${missing.length} çizim yok: ${missing.slice(0, 6).join(', ')}${missing.length > 6 ? ' …' : ''}. Yalın çizim için: pnpm marka:ciz ${brand.id}`);
  }
  const drafts = familiesOf(brand).filter(({ pixels }) => !pixels).flatMap((family) => [...new Set(family.names.map((name) => family.files?.[name] ?? name))].map((name) => `${family.from}/${name}.svg`));
  const count = new Set(drafts.filter((path) => brand.has(path) && readFileSync(brand.path(path), 'utf8').startsWith(draftMark))).size;
  if (count) note('pictures/, logo/', `${count} çizim taslak: komut çizdi. Çizerin dosyası aynı adla üstüne konur.`);
}

function clips(brand: Brand, folder: 'emblem' | 'character', name: string, file: string | undefined, error: Say): void {
  const own = !file || brand.has(folder, 'lottie', `${name}.json`) ? name : file;
  for (const path of [`lottie/${own}.json`, `svg/${own}.svg`, `still/${own}.svg`, `still/${own}.png`]) if (!brand.has(folder, path)) error(`${folder}/${path}`, `"${name}" hareketinin dosyası yok.`);
}

function emblem(brand: Brand, error: Say, note: Say): void {
  const { emblem: own } = brand;
  if (!own) return note('emblem/emblem.json', 'markanın imza biçimi yok: beceri ilerlemesi dört yalın kareyle çizilir, köşeye iz basılmaz.');
  if (!own.name?.en || !own.name.tr) error('emblem/emblem.json → name', 'amblemin adı yok. Örnek: { "en": "leaf", "tr": "yaprak" }');
  if (own.viewBox !== '0 0 480 384') error('emblem/emblem.json → viewBox', `"0 0 480 384" olmalı, "${own.viewBox}" yazıyor. Bileşenlerin ayırdığı yer bu orandadır.`);
  if (own.segments?.length !== 4) error('emblem/emblem.json → segments', 'dört parça ister, sırasıyla: reading, listening, speaking, writing.');
  else own.segments.forEach((segment, index) => fits(segment, shapes.segment, `emblem/emblem.json → segments[${index}].`, error));
  if (own.core !== undefined) fits(own.core, shapes.core, 'emblem/emblem.json → core.', error);
  for (const name of ['emblem-fill', 'emblem-loading', 'stamp-press']) {
    if (!own.motions?.[name]) note(`emblem/emblem.json → motions.${name}`, 'hareket yok: bileşen aynı işi kendi çizimiyle yapar.');
    else {
      fits(own.motions[name], shapes.motion, `emblem/emblem.json → motions.${name}.`, error);
      clips(brand, 'emblem', name, own.motions[name].file, error);
    }
  }
}

/** Sonu beklenmeyen hareketler. Öbürlerinin bitişinde ekran ilerler: döngüye giren hareket çocuğu orada bırakır. */
const endless: readonly string[] = ['breathe', 'listen', 'speak', 'think', 'walk', 'rest'];

function character(brand: Brand, error: Say, note: Say): void {
  const { character: own } = brand;
  if (!own) return note('character/character.json', 'maskot yok: karakter isteyen yerler boş yer ayırmaz.');
  if (!own.name?.trim()) error('character/character.json → name', 'maskotun adını yaz.');
  for (const name of characterMotionNames) {
    const motion = own.motions?.[name];
    if (!motion) error(`character/character.json → motions.${name}`, 'hareket yok. Aynı klibi kullanacaksan `file` ile onu göster.');
    else {
      fits(motion, shapes.motion, `character/character.json → motions.${name}.`, error);
      if (motion.stand !== undefined) fits(motion.stand, shapes.stand, `character/character.json → motions.${name}.stand.`, error);
      clips(brand, 'character', name, motion.file, error);
      if (motion.loop && !endless.includes(name)) error(`character/character.json → motions.${name}.loop`, 'bu hareketin bitmesi beklenir: şehir kapısı, kutlama ve cevap ondan sonra açılır. Döngü değil, bir kez oynayan bir klip göster.');
      if (!motion.alt?.en || !motion.alt.tr) error(`character/character.json → motions.${name}.alt`, 'duruşu bir cümleyle anlat, iki dilde. Ekran okuyucu bunu söyler.');
    }
  }
  for (const place of characterPlaces) if (!own.poses?.[place]) error(`character/character.json → poses.${place}`, 'poz yok. Karşılama, uzun yükleme, boş ekran ve bağlantı ekranı bu dört adı ister; çizimi `file` ile gösterebilirsin.');
  for (const [name, pose] of Object.entries(own.poses ?? {})) {
    if ([...characterMotionNames, 'greet'].includes(name)) error(`character/character.json → poses.${name}`, 'bu ad bir hareketin. Poza başka bir ad ver.');
    fits(pose, shapes.pose, `character/character.json → poses.${name}.`, error);
    if (pose.passport === undefined) continue;
    if (name === 'welcome') fits(pose.passport, shapes.passport, `character/character.json → poses.${name}.passport.`, error);
    else error(`character/character.json → poses.${name}.passport`, 'pasaportun yeri yalnızca `welcome` pozunda okunur. Buradan sil.');
  }
}

function sounds(brand: Brand, error: Say, note: Say): void {
  if (!brand.sounds) return note('sounds/sounds.json', 'ses yok: uygulama sessiz çalışır, her anın görsel karşılığı durur.');
  for (const [name, sound] of Object.entries(brand.sounds)) {
    if ((silentMoments as readonly string[]).includes(name)) error(`sounds/sounds.json → ${name}`, 'bu an yalnızca hissedilir, ses almaz.');
    else if (!(soundNames as readonly string[]).includes(name)) error(`sounds/sounds.json → ${name}`, 'böyle bir an yok. Liste: packages/brand/src/names.ts.');
    if (!fits(sound, shapes.sound, `sounds/sounds.json → ${name}.`, error)) continue;
    for (const file of sound.files) if (!brand.has('sounds', `${file}.m4a`)) error(`sounds/${file}.m4a`, `"${name}" sesinin dosyası yok.`);
    const { beats = [], from = 0, audible, duration } = sound;
    if (beats.some((at, i) => at < 0 || at > duration || at <= (beats[i - 1] ?? -1))) error(`sounds/sounds.json → ${name}`, `\`beats\` sırayla ve sesin içinde olur (0-${duration} ms), ${beats.join(', ')} yazıyor.`);
    if (from + audible > duration) error(`sounds/sounds.json → ${name}`, `duyulan kısım ${from + audible} ms'de bitiyor, dosya ${duration} ms.`);
  }
  const touch = settleTouchOf(brand);
  for (const [name, strikes] of Object.entries(strikesOf(touch)))
    for (const at of strikes) {
      const beats = brand.sounds[name]?.beats;
      if (beats && !beats.some((beat) => Math.abs(beat - at) <= beatTolerance)) error(`sounds/sounds.json → ${name}`, `görüntü ${at} ms'de vuruyor, sesin vuruşları ${beats.join(', ')} ms. Sesi o ana bir nota düşecek biçimde kes, fark en çok ${beatTolerance} ms olur.`);
    }
  // Kutlama, sonucun sesi 400 ms sürünce yerini alır: geç gelen vuruş duyulmadan kesilirdi.
  for (const name of ['correct', 'not-yet', 'hint', 'match', 'object-found']) {
    const last = brand.sounds[name]?.beats?.at(-1) ?? 0;
    if (last > 300) error(`sounds/sounds.json → ${name}`, `son vuruş ${last} ms'de. Sonucun sesi en geç 300 ms'de söylenir, kalanı yankıdır.`);
  }
  const silent = soundNames.filter((name) => !brand.sounds?.[name]);
  if (silent.length) note('sounds/sounds.json', `sessiz kalan ${silent.length} an: ${silent.join(', ')}.`);
}

function haptics(brand: Brand, error: Say, note: Say): void {
  if (!brand.haptics) return note('haptics/haptics.json', 'titreşim dili yok: telefon hiçbir anda titremez.');
  checkHaptics(brand, error, note);
}

function music({ music: own, has }: Brand, error: Say, note: Say): void {
  if (!own) return note('music/music.json', 'müzik yok: ayarlarda müzik anahtarı çıkmaz.');
  for (const [name, { file, duration }] of Object.entries(own)) {
    if (!/^[a-z][a-z0-9-]*$/.test(name)) error(`music/music.json → ${name}`, 'ad küçük harf, rakam ve tireyle yazılır: "theme", "new-york".');
    if (!has('music', `${file}.m4a`)) error(`music/${file}.m4a`, `"${name}" müziğinin dosyası yok.`);
    if (!(duration > 0)) error(`music/music.json → ${name}.duration`, 'bir turun süresini ms olarak yaz. Müzik bu noktada başına döner.');
  }
}

function icons(brand: Brand, error: Say, note: Say): void {
  if (!brand.has('icons')) return note('icons/', 'markanın kendi ikonu yok: hepsi Solar Bold ve ortak çizimlerden gelir.');
  const file = brand.path('icons/icons.json');
  const own = existsSync(file) ? (readJson(file).icons as Record<string, { sha256?: string }>) : {};
  const drawn = readdirSync(brand.path('icons')).filter((name) => name.endsWith('.svg')).map((name) => name.slice(0, -4));
  const known = new Map((readJson(join(root, 'packages/icons/source/icons.json')).icons as { name: string; sameAs?: string }[]).map((icon) => [icon.name, icon]));
  for (const name of new Set([...drawn, ...Object.keys(own)])) {
    const icon = known.get(name);
    if (!icon) error(`icons/${name}.svg`, 'listede böyle bir ikon yok. Önce ekle: pnpm icons:new');
    else if (icon.sameAs) error(`icons/${name}.svg`, `bu ad "${icon.sameAs}" ile aynı çizimi kullanır, dosya okunmaz. Yerine icons/${icon.sameAs}.svg çiz.`);
  }
  for (const [name, { sha256 }] of Object.entries(own)) {
    if (!sha256) continue;
    if (!drawn.includes(name)) error(`icons/${name}.svg`, 'dosya yok.');
    else if (createHash('sha256').update(readFileSync(brand.path('icons', `${name}.svg`))).digest('hex') !== sha256) error(`icons/${name}.svg`, 'çizim marka kitindekinden farklı. Bilerek değiştiyse icons.json içindeki sha256 değerini yenile.');
  }
}

/** Okunur döküm: aynı dosyanın eksikleri tek adımdır, adımlar yapılacak sıradadır. Notlar altta kalır. */
export function report(id: string, problems: readonly Problem[]): string {
  const errors = problems.filter((p) => p.level === 'error');
  const notes = problems.filter((p) => p.level === 'note');
  const steps = new Map<string, string[]>();
  for (const { where, message } of errors) {
    const [file, field] = where.split(' → ') as [string, string?];
    steps.set(file, [...(steps.get(file) ?? []), field ? `${field}: ${message}` : message]);
  }
  return [
    ...(errors.length ? [`${id}: ${errors.length} eksik, ${steps.size} adım. Bu sırayla tamamla:`] : []),
    ...[...steps].flatMap(([file, lines], index) => (lines.length === 1 ? [`  ${index + 1}. ${file} → ${lines[0]}`] : [`  ${index + 1}. ${file} (${lines.length})`, ...lines.map((line) => `       ${line}`)])),
    ...(notes.length ? [`${id}: bilerek boş olabilir:`, ...notes.map((p) => `  · ${p.where}: ${p.message}`)] : []),
  ].join('\n');
}
