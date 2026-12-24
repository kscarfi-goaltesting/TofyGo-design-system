// Turu yürütür: uygulamayı açar, her hikâyenin görüntüsünü alır. Uygulama çökerse yeniden açar, kaldığı yerden sürer.
// Emülatör ya da simülatör açık, uygulama kurulu olmalı.
//   node tour/run.ts --platform android --part 1/3 --out KLASÖR
//   --filter=dialog--,--default   yalnızca bu parçalardan birini içeren hikâyeler
//   --tree                        Android: `default` hikâyelerinin erişilebilirlik ağacı da alınır
//   --name android-dar            görüntülerin klasörü ve sonuçtaki adı, verilmezse platformun adı
//   --light                       koyu tema gezilmez
import { mkdirSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { parseArgs } from 'node:util';
import { devices, type Platform } from './device.ts';
import { known, type Result } from './known.ts';
import { encode, half, stitch } from './picture.ts';
import type { Hello, Order, Ready } from './protocol.ts';
import { dumpTree, touchable, type Node } from './tree.ts';

const { values: o } = parseArgs({
  options: {
    platform: { type: 'string', default: 'android' },
    name: { type: 'string' },
    part: { type: 'string', default: '1/1' },
    filter: { type: 'string', default: '' },
    out: { type: 'string', default: '.tmp/tur' },
    port: { type: 'string', default: '8099' },
    tree: { type: 'boolean', default: false },
    light: { type: 'boolean', default: false },
  },
});
/** Uygulama bu süreler (ms) içinde ses vermezse çökmüş ya da takılmış sayılır. `change`: ekran önceki hikâyede kaldıysa bu kadar beklenir. */
const patience = { open: 120_000, story: 45_000, change: 30_000 };
/** Hareketi hiç durmayan hikâyede en fazla bu kadar kare alınır. */
const frames = 5;
/** Uzun sayfanın en fazla bu kadar ekranı alınır. */
const longest = 10;

const device = devices[o.platform as Platform];
const platform = (o.name ?? o.platform) as Result['platform'];
const folder = join(o.out, platform);
mkdirSync(folder, { recursive: true });

interface Turn {
  say: Hello | Ready;
  reply: (order: Order) => void;
}
let hear: ((turn: Turn) => void) | null = null;
const server = createServer((request, response) => {
  const parts: Buffer[] = [];
  request.on('data', (part: Buffer) => parts.push(part)).on('end', () => hear?.({ say: JSON.parse(Buffer.concat(parts).toString()), reply: (order) => response.end(JSON.stringify(order)) }));
}).listen(Number(o.port), 'localhost');

/** Bir şey yapar ve uygulamanın sıradaki sözünü bekler. Söz gelmezse `null`. */
const after = (time: number, act: () => void) =>
  new Promise<Turn | null>((done) => {
    const late = setTimeout(() => done(null), time);
    hear = (turn) => {
      clearTimeout(late);
      done(turn);
    };
    act();
  });

async function open(): Promise<Turn> {
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const turn = await after(patience.open, () => device.open(`tour?port=${o.port}&part=${o.part}&filter=${o.filter}`));
    if (turn) return turn;
    console.log(`Uygulama ${attempt}. açılışta ses vermedi.\n${device.crash()}`);
  }
  throw new Error('Uygulama açılmıyor');
}

/** İki kare aynı olunca ekran durmuştur. `old` önceki hikâyenin karesidir: telefon hâlâ onu gösteriyorsa yeni hikâye daha çizilmemiştir. */
function steady(old?: Buffer) {
  let last = device.shot();
  for (const until = Date.now() + patience.change; old?.equals(last) && Date.now() < until; ) last = device.shot();
  for (let at = 1; at < frames; at += 1) {
    const next = device.shot();
    if (next.equals(last)) return { shot: next, moving: false };
    last = next;
  }
  return { shot: last, moving: true };
}

/** Hikâyenin karesi. Önüne başka bir pencere geçtiyse kapatılır ve yeniden çekilir; kapanmıyorsa adı `cover` içinde döner. */
async function look(old?: Buffer) {
  for (let left = 3; ; left -= 1) {
    const seen = steady(old);
    const cover = device.cover();
    if (!cover || !left) return { ...seen, cover };
    console.log(`Uygulamanın önünde başka bir pencere var: ${cover}`);
    await wait(2000);
  }
}

device.prepare(o.port);
const began = Date.now();
let turn = await open();
const { stops: planned, broken } = turn.say as Hello;
const stops = planned.filter(({ theme }) => !o.light || theme === 'light');
console.log(`${stops.length} durak, açılış ${Math.round((Date.now() - began) / 1000)} sn`);
const results: Result[] = [];
const trees: Record<string, Node[] | null> = {};
let before: Buffer | undefined;

for (const stop of stops) {
  const start = Date.now();
  const strips: Parameters<typeof stitch>[0][number][] = [];
  const errors: string[] = [];
  let moving = false;
  let same = false;
  let order: Order = { go: stop };
  for (;;) {
    const next = await after(patience.story, () => turn.reply(order));
    if (!next) {
      errors.push(`İşaret gelmedi.\n${device.crash()}`);
      turn = await open();
      break;
    }
    turn = next;
    const { density, offset, screen, height, top, bottom, ...ready } = turn.say as Ready;
    errors.push(...ready.errors);
    const px = (size: number) => Math.round(size * density);
    const seen = await look(strips.length === 0 ? before : undefined);
    if (seen.cover) errors.push(`Ekranı başka bir pencere örtüyor: ${seen.cover}`);
    if (strips.length === 0) same = before?.equals(seen.shot) ?? false;
    before = seen.shot;
    moving ||= seen.moving;
    const stuck = strips.at(-1)?.offset === px(offset);
    if (!stuck) strips.push({ picture: device.read(seen.shot), offset: px(offset) });
    const more = offset + screen < height - 1;
    if (!more || stuck || strips.length === longest) {
      writeFileSync(join(folder, `${stop.id}-${stop.theme}.png`), encode(half(stitch(strips, px(top), px(bottom)))));
      if (o.tree && stop.id.endsWith('--default')) {
        const xml = dumpTree();
        if (xml) {
          mkdirSync(join(o.out, 'sonuc/erisim'), { recursive: true });
          writeFileSync(join(o.out, 'sonuc/erisim', `${stop.id}.xml`), xml);
        }
        trees[stop.id] = xml ? touchable(xml) : null;
      }
      break;
    }
    order = { scroll: (px(offset) + px(screen) - px(top) - px(bottom)) / density };
  }
  const result: Result = { platform, ...stop, result: errors.length === 0 ? 'drawn' : strips.length ? 'error' : 'silent', seconds: (Date.now() - start) / 1000, screens: strips.length, ...(moving && { moving }), ...(same && { same }), ...(errors.length && { errors }) };
  results.push(result);
  console.log(`${result.result.padEnd(6)} ${stop.id} ${stop.theme} ${result.seconds.toFixed(1)} sn${same ? ' (ekran önceki hikâyedekiyle aynı)' : ''}${errors.length ? `\n${errors.join('\n')}` : ''}`);
}
turn.reply({ done: true });
server.close();

writeFileSync(join(o.out, `sonuc-${platform}-${o.part.replace('/', '-')}.json`), JSON.stringify({ results, broken, trees }, null, 1));
const bad = results.filter(({ id, result }) => result !== 'drawn' && !known[id]);
const healed = Object.keys(known).filter((id) => results.some((result) => result.id === id && result.result === 'drawn'));
console.log(`\n${results.length} görüntü, ${results.filter(({ result }) => result === 'drawn').length} sağlam, ${bad.length} beklenmeyen hata, ${broken.length} açılmayan dosya.`);
if (healed.length) console.log(`Artık çiziliyor, tour/known.ts listesinden çıkar: ${healed.join(', ')}`);
for (const { file, error } of broken) console.log(`Açılmadı: ${file}\n${error}`);
process.exit(bad.length || broken.length ? 1 : 0);
