import type { HiddenObjectTarget } from '../components/HiddenObject.ts';

/** Sahnenin boyu ve ölçüleri: dokunma alanı ve halkanın kenardan payı. */
export interface SceneSize {
  width: number;
  height: number;
  touch: number;
  edge: number;
}

const inside = (center: number, size: number, scene: number, edge: number) => Math.max(size / 2 + edge, Math.min(center, scene - size / 2 - edge));

/** Nesnenin sahnedeki ortası ve boyu, piksel. Küçük nesne dokunma alanı kadar büyür, kenardaki nesnenin halkası sahnede kalır. */
export function sceneBox(object: HiddenObjectTarget, scene: SceneSize) {
  const width = Math.max(object.width * scene.width, scene.touch);
  const height = Math.max(object.height * scene.height, scene.touch);
  return {
    x: inside((object.x + object.width / 2) * scene.width, width, scene.width, scene.edge),
    y: inside((object.y + object.height / 2) * scene.height, height, scene.height, scene.edge),
    width,
    height,
  };
}

/** Dokunulan nesne. Üst üste binen iki nesneden küçüğü öndedir: vapurun önündeki martı gibi. */
export function sceneHit(objects: readonly HiddenObjectTarget[], point: { x: number; y: number }, scene: SceneSize): string | undefined {
  return objects
    .map((object) => ({ id: object.id, box: sceneBox(object, scene) }))
    .filter(({ box }) => Math.abs(point.x - box.x) <= box.width / 2 && Math.abs(point.y - box.y) <= box.height / 2)
    .sort((a, b) => a.box.width * a.box.height - b.box.width * b.box.height)[0]?.id;
}

/** Sahneye gelen karakterin karesi: en küçük ve en büyük boyu, saydam payları. Paylar kareye orandır. */
export interface GuestFigure {
  narrow: number;
  wide: number;
  /** Kutusundan hep kırpılan pay: `characterFrame`. */
  frame: { inline: number; bottom: number };
  /** Hareketin kendi çiziminin payı: `characterMotions` içindeki `trim`. */
  trim: { top: number; start: number; end: number };
}

/** Karakterin karesi sahnenin eninin bu kadarıdır, iki boyunun arasında kalır. */
const SHARE = 0.3;

/**
 * Sevinen karakterin yeri: sahnenin alt kenarında, verilen nesnelerin hiçbirini örtmediği köşe. Önce sağa bakılır. İki köşede de
 * nesne varsa karakter gelmez. Tek nesne kaldıysa o az önce bulunmuştur: aranan bir şey kalmamıştır, karakter hep gelir.
 */
export function guestSpot(objects: readonly HiddenObjectTarget[], scene: SceneSize, { narrow, wide, frame, trim }: GuestFigure): (Partial<Record<'left' | 'right', number>> & { width: number }) | undefined {
  const side = Math.min(wide, Math.max(narrow, scene.width * SHARE));
  const [width, height] = [side * (1 - trim.start - trim.end), side * (1 - trim.top - frame.bottom)];
  const clear = (left: number) =>
    objects.every((object) => {
      const box = sceneBox(object, scene);
      return box.y + box.height / 2 + scene.edge <= scene.height - height || Math.abs(box.x - left - width / 2) >= (box.width + width) / 2 + scene.edge;
    });
  const right = clear(scene.width - width);
  const left = !right && clear(0);
  if (!right && !left && objects.length > 1) return undefined;
  return { [left ? 'left' : 'right']: (frame.inline - trim[left ? 'start' : 'end']) * side, width: side * (1 - 2 * frame.inline) };
}
