import { cities, cityViewBox, dayTimes, firstCities, pawShape, pawWindow, type CityName, type Toe } from '@tofygo/art';

const [, , boxWidth = 1, boxHeight = 1] = pawShape.viewBox.split(' ').map(Number);
export const windowWidth = boxWidth;
export const windowHeight = boxHeight;

export interface WindowToe {
  city: CityName;
  toe: Toe;
  /** Şehrin göründüğü yarıçaplar; çerçeve bunun dışındadır. */
  rx: number;
  ry: number;
  frame: number;
  /** Şehir çiziminin yeri. */
  view: { x: number; y: number; width: number; height: number };
  /** İçine girilecek parmak. */
  isOwn: boolean;
}

/** Soldan sağa sabah, öğle, öğleden sonra, akşam. Şehir kendi saatinin parmağında durur, öbürleri ilk şehirlerdir. */
export function windowToes(city: CityName): WindowToe[] {
  const own = dayTimes.indexOf(cities[city].time);
  return pawShape.toes.map((toe, index) => ({
    city: index === own ? city : firstCities[index]!,
    toe,
    rx: toe.rx * pawWindow.toeScale,
    ry: toe.ry * pawWindow.toeScale,
    frame: pawWindow.frame,
    view: cityViewBox(toe),
    isOwn: index === own,
  }));
}

/** Parmağın kabı dolduracak kadar büyümesi: kabın dört köşesi de parmağın içinde kalır. */
export function enterScale({ toe, rx, ry }: WindowToe): number {
  const angle = (toe.rotate * Math.PI) / 180;
  const reach = [-1, 1].map((side) => {
    const [x, y] = [(side * boxWidth) / 2, boxHeight / 2];
    return Math.hypot((x * Math.cos(angle) + y * Math.sin(angle)) / rx, (y * Math.cos(angle) - x * Math.sin(angle)) / ry);
  });
  return Math.max(...reach);
}
