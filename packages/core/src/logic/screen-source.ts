import { character, emblemShape } from '@ds/brand';

/** Ekrandaki bir kutu, piksel. Geçişin sol üst köşesinden ölçülür. */
export interface ScreenBox {
  x: number;
  y: number;
  width: number;
  height: number;
}
type Page = Pick<ScreenBox, 'width' | 'height'>;

/** Pasaportun katları, pasaportun payı olarak: ön kapak çizimdeki gibi altta sayfaların kenarını açıkta bırakır. */
const front = 0.84;
const edge = 0.03;
const share = (left: number, top: number, right: number, bottom: number) =>
  ({ left: `${100 * left}%`, top: `${100 * top}%`, width: `${100 * (right - left)}%`, height: `${100 * (bottom - top)}%` }) as const;
/** Yerler iki platformda da olduğu gibi stile yazılır. */
export const passportParts = {
  /** Kapağın altındaki sayfa. Yeni ekran bunun ortasında durur. */
  leaf: share(edge, edge, 1 - edge, front),
  /** Sayfaların alttan görünen kenarı. Üstü kapağın altına girer: iki parçanın arasından kapağın rengi sızmaz. */
  pages: share(0.1, front - edge / 2, 1 - edge, 0.955),
  front: share(0, 0, 1, front),
  /** Kapağın içinde: sırt çizgisi ve amblem */
  spine: share(0.13, 0.05, 0.16, 0.95),
  crest: { left: '36%', top: '34%', width: '40%' },
} as const;

/**
 * Karakterin uzattığı pasaport ekranı kapladığında nerede durur, karakterin elindeyken nerede? Yerleşimi ilk kutudur; `from` onu ortasından ele taşır.
 * Poz kendi kutusuna oranı bozulmadan sığar. Pasaport tutmayan karakterde `null`.
 */
export function heldPassport(pose: ScreenBox | null, page: Page) {
  const held = character?.passport;
  if (!held || !pose) return null;
  const drawn = Math.min(pose.width, pose.height * held.aspectRatio);
  const tall = drawn / held.aspectRatio;
  const ratio = (held.width * drawn) / (held.height * tall);
  // Pasaport kendi oranında büyür, sayfası ekranın dört kenarını da örter.
  const width = Math.max(page.width / (1 - 2 * edge), (page.height / (front - edge)) * ratio);
  const height = width / ratio;
  const [x, y] = [(page.width - width) / 2, page.height / 2 - (height * (front + edge)) / 2];
  return {
    x,
    y,
    width,
    height,
    corner: (held.corner / held.width) * width,
    from: {
      x: pose.x + pose.width / 2 + (held.x - 0.5) * drawn - x - width / 2,
      y: pose.y + pose.height / 2 + (held.y - 0.5) * tall - y - height / 2,
      scale: (held.width * drawn) / width,
      height: held.height * tall,
      turn: held.turn,
      lean: held.lean,
    },
  };
}

const [, , boxWidth = 1, boxHeight = 1] = emblemShape.viewBox.split(' ').map(Number);
/** Büyüyen iz ekranın köşesine değdiği boyu bu kadar aşar: hareket yavaşlamadan ekran kaplanmış olur, yeni ekran o an belirir. */
const over = 1.15;
/** Amblemi olmayan parçanın ortasındaki iz, parçanın kısa kenarının bu kadarıdır. */
const inside = 0.5;
/** İz son boyunun üçte birinde çizilir: tam boyu ekranın birkaç katıdır ve bellekte yer tutar. Kenarı büyürken ekranın dışına çıkar, bulanıklığı görünmez. */
const drawnAt = 3;

/**
 * Gece büyümeye nereden başlar, ekranı hangi boyda kaplar? İz ilk kutuda çizilir, `core` noktasından `from` ile `to` arasında ölçeklenir.
 * `isEmblem`: parça dört becerinin amblemidir, iz tam onun üstüne oturur. Damgada ve butonda ortalarına basılır. Kendi amblemi olmayan markada `null`.
 */
export function nightPrint(part: ScreenBox, page: Page, isEmblem: boolean) {
  const { own, core } = emblemShape;
  if (!own) return null;
  const start = isEmblem ? part.width : Math.min(part.width, part.height) * inside;
  const x = part.x + part.width / 2 + ((core.cx - boxWidth / 2) * start) / boxWidth;
  const y = part.y + part.height / 2 + ((core.cy - boxHeight / 2) * start) / boxWidth;
  // Ekranın dört köşesi de çekirdeğin içinde kalır.
  const reach = [0, page.width].flatMap((across) => [0, page.height].map((down) => Math.hypot((across - x) / core.rx, (down - y) / core.ry)));
  const unit = (Math.max(...reach) * over) / drawnAt;
  return {
    x: x - core.cx * unit,
    y: y - core.cy * unit,
    width: boxWidth * unit,
    height: boxHeight * unit,
    core: { x: core.cx * unit, y: core.cy * unit },
    from: start / (boxWidth * unit),
    to: drawnAt,
  };
}
