import { type Matrix, type Path, compose, identity, multiply, transform } from './geometry.ts';
import { type Track, valueAt } from './track.ts';

/** Lottie'nin ve canlı SVG'nin ortak ara biçimi. Birim: 512 × 512 piksellik sahne. */
export interface Shape {
  path: Track;
  open?: boolean;
}
export interface Group {
  shapes: Shape[];
  fill?: string;
  stroke?: string;
  width?: Track;
}
export interface Transform {
  anchor: [number, number];
  position: Track;
  /** Derece. */
  rotation?: Track;
  /** Yüzde. */
  scale?: Track;
}
/** Çizimi olmayan, yalnızca taşıyan katman. */
export interface Joint extends Transform {
  name: string;
  parent?: string;
}
export interface Layer {
  name: string;
  parent?: string;
  from: number;
  /** Bu karede artık görünmez. Hareketin sonuna kadar görünüyorsa kare sayısına eşittir. */
  to: number;
  groups: Group[];
  clip?: Shape;
  transform?: Transform;
  /** Yüzde. */
  opacity?: Track;
}
export interface Motion {
  name: string;
  width: number;
  height: number;
  fps: number;
  frames: number;
  loop: boolean;
  /** En anlamlı kare. */
  still: number;
  joints: Joint[];
  /** Alttan üste. */
  layers: Layer[];
  /** Adı olan bölümler: yalnızca o bölüm oynatılabilir. */
  markers?: { name: string; from: number; frames: number }[];
}

export interface Drawn {
  layer: string;
  d: Path;
  open: boolean;
  fill?: string;
  stroke?: string;
  width?: number;
  clip?: Path;
  opacity: number;
  /** Yarı saydam ve çok parçalı katmanın sırası: parçaları birbirinin içinden görünmesin diye birlikte saydamlaşır. */
  veil?: number;
}

export const transformAt = (t: Transform, frame: number): Matrix =>
  compose(
    valueAt(t.position, frame),
    t.rotation ? valueAt(t.rotation, frame)[0]! : 0,
    t.scale ? valueAt(t.scale, frame) : [100, 100],
    t.anchor,
  );

export const jointMatrix = (motion: Pick<Motion, 'joints'>, name: string | undefined, frame: number): Matrix => {
  if (!name) return identity;
  const joint = motion.joints.find((j) => j.name === name);
  if (!joint) throw new Error(`Eklem yok: ${name}`);
  const own = transformAt(joint, frame);
  return joint.parent ? multiply(jointMatrix(motion, joint.parent, frame), own) : own;
};

/** Bir karede görünen her şey, sahne koordinatında, alttan üste. */
export const drawAt = (motion: Motion, frame: number): Drawn[] => {
  const out: Drawn[] = [];
  const last = frame >= motion.frames;
  for (const [index, layer] of motion.layers.entries()) {
    if (frame < layer.from || (frame >= layer.to && !(last && layer.to >= motion.frames))) continue;
    const parent = jointMatrix(motion, layer.parent, frame);
    const matrix = layer.transform ? multiply(parent, transformAt(layer.transform, frame)) : parent;
    const opacity = layer.opacity ? valueAt(layer.opacity, frame)[0]! / 100 : 1;
    if (opacity <= 0) continue;
    const clip = layer.clip && transform(valueAt(layer.clip.path, frame), matrix);
    const veil = opacity < 1 && layer.groups.flatMap((g) => g.shapes).length > 1 ? { veil: index } : {};
    for (const group of layer.groups)
      for (const shape of group.shapes)
        out.push({
          layer: layer.name,
          d: transform(valueAt(shape.path, frame), matrix),
          open: shape.open === true,
          ...(group.fill ? { fill: group.fill } : {}),
          ...(group.stroke ? { stroke: group.stroke, width: valueAt(group.width!, frame)[0]! } : {}),
          ...(clip ? { clip } : {}),
          opacity,
          ...veil,
        });
  }
  return out;
};
