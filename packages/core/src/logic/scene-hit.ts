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
