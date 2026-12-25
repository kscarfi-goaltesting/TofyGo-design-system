import { mapPath, type Path } from './geometry.ts';
import type { Joint, Layer, Motion } from './ir.ts';
import type { Ease, Track } from './track.ts';

/** Markanın dört eğrisi. `leap` yalnızca damlalarda: hızlı çıkar, yavaşlar (kaynak/src/rig/anim.mjs, `yuk`). */
const lift: Ease = [0.3, 0, 0.2, 1];
const press: Ease = [0.6, 0, 1, 0.6];
const settle: Ease = [0.2, 1.4, 0.4, 1];
const flow: Ease = [0.45, 0, 0.2, 1];
const leap: Ease = [0.333, 0.667, 0.667, 1];

const passport = '#8350DA';
const empty = '#D7CBF7';
const night = '#3A2462';
const paper = '#FFF4E0';
const streetLight = '#FFD966';

const FPS = 60;
const at = (ms: number): number => Math.round(ms * FPS) / 1000;
type Step = [ms: number, value: number[], ease?: Ease];
const keys = (steps: Step[]): Track => steps.map(([ms, v, e]) => ({ t: at(ms), v, ...(e ? { ease: e } : {}) }));
const fixed = (...v: number[]): Track => [{ t: 0, v }];

const ellipse = (cx: number, cy: number, rx: number, ry: number, degrees = 0): Path => {
  const k = 0.5523;
  const r = (degrees * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  const d = [-1, 0, -1, -k, -k, -1, 0, -1, k, -1, 1, -k, 1, 0, 1, k, k, 1, 0, 1, -k, 1, -1, k, -1, 0];
  return mapPath(d, (x, y) => [cx + x * rx * c - y * ry * s, cy + x * rx * s + y * ry * c]);
};

/** Pati: site/kit/pati/TofyGo-ilerleme-0…4.svg içindeki biçimlerin aynısı. Sıra değişmez. */
export const skills = ['reading', 'listening', 'speaking', 'writing'] as const;
const toes = [
  { x: 76, y: 152, path: ellipse(76, 152, 46, 54, -24) },
  { x: 182, y: 78, path: ellipse(182, 78, 44, 58, -6) },
  { x: 298, y: 78, path: ellipse(298, 78, 44, 58, 6) },
  { x: 404, y: 152, path: ellipse(404, 152, 46, 54, 24) },
];
const pad: Path = [
  240, 167, 336, 167, 400, 225, 400, 289, 400, 337, 364, 362, 316, 362, 288, 362, 268, 350, 240, 350, 212, 350, 192, 362, 164, 362,
  116, 362, 80, 337, 80, 289, 80, 225, 144, 167, 240, 167,
];

const fill = (path: Path, colour: string): Layer['groups'] => [{ fill: colour, shapes: [{ path: [{ t: 0, v: path }] }] }];
const joint = (name: string, x: number, y: number, scale: Track): Joint => ({ name, anchor: [x, y], position: fixed(x, y), scale });
const stage = { width: 480, height: 384, fps: FPS };

/**
 * Bir parmağın dolması: 120 ms kalkar, 80 ms basar ve mürekkep o anda kalır, 140 ms oturur.
 * Süreler `motion.emblem-*`, boylar `scale.lifted` ve `scale.pressed` token'larıyla aynıdır; `test/motion/generate.test.ts` karşılaştırır.
 */
export const LIFT = 120;
export const PRESS = 80;
export const SETTLE = 140;
export const LIFTED = 112;
export const PRESSED = 92;

/** Dört parmak 110 ms arayla dolar; dördüncüden 400 ms sonra yastık basar. */
export const pawFill = (): Motion => {
  const frames = at(1400);
  const parts = [...toes.map((t, i) => ({ ...t, name: skills[i]! as string, start: i * 110, settle: SETTLE })), { x: 240, y: 265, path: pad, name: 'pad', start: 950, settle: 240 }];
  return {
    ...stage,
    name: 'paw-fill',
    frames,
    loop: false,
    still: frames,
    joints: parts.map((p) =>
      joint(p.name, p.x, p.y, keys([
        ...(p.start ? ([[p.start, [100, 100], lift]] as Step[]) : ([[0, [100, 100], lift]] as Step[])),
        [p.start + LIFT, [LIFTED, LIFTED], press],
        [p.start + LIFT + PRESS, [PRESSED, PRESSED], settle],
        [p.start + LIFT + PRESS + p.settle, [100, 100]],
      ])),
    ),
    layers: parts.flatMap((p): Layer[] => [
      { name: `${p.name}-empty`, parent: p.name, from: 0, to: frames, groups: fill(p.path, empty) },
      {
        name: p.name,
        parent: p.name,
        from: 0,
        to: frames,
        groups: fill(p.path, passport),
        opacity: keys([[p.start + LIFT, [0], press], [p.start + LIFT + PRESS, [100]]]),
      },
    ]),
    markers: parts.map((p) => ({ name: p.name, from: at(p.start), frames: at(LIFT + PRESS + p.settle) })),
  };
};

/** Bekleme: parmaklar 480 ms arayla dolar, sonra birlikte boşalır. Yüzde ve halka yok. */
export const pawLoading = (): Motion => {
  const frames = at(2400);
  return {
    ...stage,
    name: 'paw-loading',
    frames,
    loop: true,
    still: at(1900),
    joints: toes.map((t, i) => {
      const start = i * 480;
      return joint(skills[i]!, t.x, t.y, keys([
        [start, [100, 100], lift],
        [start + LIFT, [LIFTED, LIFTED], press],
        [start + LIFT + PRESS, [PRESSED, PRESSED], settle],
        [start + LIFT + PRESS + SETTLE, [100, 100]],
      ]));
    }),
    layers: [
      { name: 'pad', from: 0, to: frames, groups: fill(pad, empty) },
      ...toes.flatMap((t, i): Layer[] => {
        const start = i * 480;
        return [
          { name: `${skills[i]}-empty`, parent: skills[i]!, from: 0, to: frames, groups: fill(t.path, empty) },
          {
            name: skills[i]!,
            parent: skills[i]!,
            from: 0,
            to: frames,
            groups: fill(t.path, passport),
            opacity: keys([[start + LIFT, [0], press], [start + LIFT + PRESS, [100]], [1920, [100], flow], [2280, [0]]]),
          },
        ];
      }),
    ],
  };
};

/** Damganın çerçevesi, site/kit/damga dosyalarındaki kareyle aynı; içinde şehir yerine pati var. 400 birimlik alan. */
const seal = [200, 6, 332, 6, 394, 68, 394, 200, 394, 332, 332, 394, 200, 394, 68, 394, 6, 332, 6, 200, 6, 68, 68, 6, 200, 6];

/** Genel damga basışı: havada belirir, 80 ms'de basar, mürekkep halkası yayılır, −6° eğik kalır. */
export const stampPress = (): Motion => {
  const frames = at(900);
  const size = 304 / 400;
  const place = (scale: number) => (x: number, y: number): [number, number] => [256 + (x - 200) * size * scale, 256 + (y - 200) * size * scale];
  const mark = (path: Path): Path => mapPath(path, (x, y) => place(1)(200 + (x - 240) * 0.56, 200 + (y - 191) * 0.56));
  const down = 200;
  const landed = down + PRESS;
  const drops = Array.from({ length: 12 }, (_, i): Layer => {
    const angle = (i / 12) * 2 * Math.PI + 0.3;
    const big = i % 3 === 0 ? 1.5 : 1;
    const ring = (r: number): number[] => [256 + Math.cos(angle) * r, 256 + Math.sin(angle) * r];
    return {
      name: 'drop',
      from: Math.floor(at(landed)),
      to: Math.ceil(at(landed + 380)),
      groups: fill(ellipse(0, 0, 8 * big, 10.5 * big), passport),
      transform: {
        anchor: [0, 0],
        position: keys([[landed, ring(148), leap], [landed + 380, ring(236)]]),
        rotation: fixed((angle * 180) / Math.PI + 90),
        scale: keys([[landed, [100, 100], leap], [landed + 380, [0, 0]]]),
      },
    };
  });
  return {
    name: 'stamp-press',
    width: 512,
    height: 512,
    fps: FPS,
    frames,
    loop: false,
    still: frames,
    joints: [
      {
        name: 'stamp',
        anchor: [256, 256],
        position: fixed(256, 256),
        rotation: keys([[0, [-12], lift], [LIFT, [-14]], [down, [-14], press], [landed, [-6]]]),
        scale: keys([[0, [146, 146], lift], [LIFT, [158, 158]], [down, [158, 158], press], [landed, [PRESSED, PRESSED], settle], [landed + 240, [100, 100]]]),
      },
    ],
    layers: [
      ...drops,
      {
        name: 'stamp',
        parent: 'stamp',
        from: 0,
        to: frames,
        opacity: keys([[0, [0], lift], [LIFT, [100]]]),
        groups: [
          ...fill(mapPath(seal, place(1)), night),
          ...fill(mapPath(seal, place(0.945)), paper),
          ...fill(mapPath(seal, place(0.9)), streetLight),
          ...[...toes.map((t) => t.path), pad].flatMap((p) => fill(mark(p), passport)),
        ],
      },
    ],
    markers: [{ name: 'press', from: at(down), frames: at(PRESS) }],
  };
};
