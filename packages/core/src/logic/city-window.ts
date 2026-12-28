import { dayTimes, firstCities, type CityName } from '@ds/art';
import { cityViewBox, emblemShape, emblemWindow, type Segment } from '@ds/brand';
import { cityOf } from './city.ts';

const [, , boxWidth = 1, boxHeight = 1] = emblemShape.viewBox.split(' ').map(Number);
export const windowWidth = boxWidth;
export const windowHeight = boxHeight;

/** Adın tabandaki yeri: ortası, eni ve boyu, amblem boyunun oranı. Tabanı olmayan amblemde ad altta durur. */
export const windowLabel = (emblemShape.base !== undefined && emblemWindow.label) || null;

/** Büyütülmüş parça. Elipsin yarıçapları büyür, yolu olan parça `scale` kadar büyür. */
export type GrownSegment = Segment & { readonly scale: number };

export interface WindowSegment {
  city: CityName;
  /** Şehrin göründüğü biçim. */
  segment: GrownSegment;
  /** Çerçeve: aynı biçimin biraz büyüğü. */
  frame: GrownSegment;
  /** Şehir çiziminin yeri. */
  view: { x: number; y: number; width: number; height: number };
  /** İçine girilecek parça. */
  isOwn: boolean;
}

const grown = (segment: Segment, rx: number, ry: number): GrownSegment => ({ ...segment, rx, ry, scale: rx / segment.rx });

/** Soldan sağa sabah, öğle, öğleden sonra, akşam. Şehir kendi saatinin parçasında durur, öbürleri ilk şehirlerdir. */
export function windowSegments(city: CityName): WindowSegment[] {
  const own = Math.max(0, dayTimes.indexOf(cityOf(city).time));
  const { segmentScale, frame } = emblemWindow;
  return emblemShape.segments.map((segment, index) => {
    const [rx, ry] = [segment.rx * segmentScale, segment.ry * segmentScale];
    return {
      city: index === own ? city : (firstCities[index] ?? city),
      segment: grown(segment, rx, ry),
      frame: grown(segment, rx + frame, ry + frame),
      view: cityViewBox(segment),
      isOwn: index === own,
    };
  });
}

/** Parçanın kabı dolduracak kadar büyümesi: kabın dört köşesi de parçanın içinde kalır. */
export function enterScale({ segment: { rx, ry, rotate } }: WindowSegment): number {
  const angle = (rotate * Math.PI) / 180;
  const reach = [-1, 1].map((side) => {
    const [x, y] = [(side * boxWidth) / 2, boxHeight / 2];
    return Math.hypot((x * Math.cos(angle) + y * Math.sin(angle)) / rx, (y * Math.cos(angle) - x * Math.sin(angle)) / ry);
  });
  return Math.max(...reach);
}
