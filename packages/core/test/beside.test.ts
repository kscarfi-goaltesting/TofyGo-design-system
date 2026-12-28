import { describe, expect, it } from 'vitest';
import { roomBeside, type BesideOptions, type Placed } from '../src/index.ts';

type Rect = [x: number, y: number, width: number, height: number];
interface Box extends Placed {
  parentElement: Box | null;
  children: Box[];
}
/** Yeri elle verilen kutu ve içindekiler. */
function box([x, y, width, height]: Rect, ...children: Box[]): Box {
  const made: Box = { parentElement: null, children, getBoundingClientRect: () => ({ x, y, width, height }) };
  for (const child of children) child.parentElement = made;
  return made;
}

const options: BesideOptions = { ratio: 1.4, gap: 8, most: 173, least: 96, screen: 390 };
/** 390 px'lik telefon: üstte kart, altında ortada 120 px'lik mikrofon. */
const mic = () => box([135, 563, 120, 120]);
const room = (target: Box, more: Partial<BesideOptions> = {}) => roomBeside(target, { ...options, ...more });

describe('yanındaki yer', () => {
  it('komşu yoksa figür ekranın kenarına kadar büyür, sınırını aşmaz', () => {
    const target = mic();
    box([0, 0, 390, 844], target);
    expect(room(target)).toBe(135 - 8 - 8);
    expect(room(target, { most: 100 })).toBe(100);
  });

  it('üstteki kartın altında kalır: başı karta değmez', () => {
    const target = mic();
    box([0, 0, 390, 844], box([24, 200, 342, 315]), box([24, 540, 342, 260], target));
    expect(room(target)).toBe(Math.floor((683 - 8 - 515) / 1.4));
  });

  it('yandaki kartın yanında kalır: ikisinin arasına sığar', () => {
    const target = box([896, 321, 120, 120]);
    box([0, 0, 1280, 800], box([32, 269, 700, 315]), box([664, 269, 584, 315], target));
    expect(room(target, { screen: 1280 })).toBe(896 - 8 - 8 - 732);
  });

  it('sığmıyorsa hiç gelmez', () => {
    const target = box([112, 397, 96, 96]);
    box([0, 0, 320, 568], box([40, 192, 240, 170]), target);
    expect(room(target, { screen: 320 })).toBe(0);
  });

  it('altta, öbür yanda duran ve boyu olmayan komşu yer daraltmaz; arkasındaki zemin de engel değildir', () => {
    const target = mic();
    box([0, 0, 390, 844], box([0, 0, 390, 844]), box([20, 720, 350, 60]), box([262, 400, 100, 300]), box([0, 600, 0, 40]), target);
    expect(room(target)).toBe(119);
  });

  it('her basamaktaki komşuya bakar: ekranın üst çubuğu da engeldir', () => {
    const target = mic();
    box([0, 0, 390, 844], box([0, 0, 390, 520]), box([0, 520, 390, 324], box([24, 540, 342, 260], target)));
    expect(room(target)).toBe(Math.floor((683 - 8 - 520) / 1.4));
  });

  it('taşanı kesen kabın dışına çıkmaz', () => {
    const target = mic();
    const card = box([20, 100, 350, 640], target);
    box([0, 0, 390, 844], card);
    expect(room(target, { clips: (near) => near === card })).toBe(135 - 8 - 8 - 20);
  });

  it('hedef kutunun içindeyse ayaklar hedefin altıyla bir hizadadır', () => {
    const target = box([111, 539, 168, 168]);
    box([0, 0, 390, 844], box([24, 200, 342, 315]), target);
    expect(room(target, { inset: 24 })).toBe(Math.floor((683 - 8 - 515) / 1.4));
  });

  it('sağdan sola ekranda öbür yana bakar', () => {
    const target = box([250, 563, 120, 120]);
    box([0, 0, 390, 844], box([0, 540, 200, 200]), target);
    expect(room(target, { rtl: true })).toBe(0);
    expect(room(target, { rtl: false, least: 0 })).toBe(250 - 8 - 8 - 200);
    const other = box([20, 563, 120, 120]);
    box([0, 0, 390, 844], other);
    expect(room(other, { rtl: true })).toBe(173);
  });
});
