import type { IconData, IconMotion, IconMotionName, IconMotionTrack } from './types.ts';

/**
 * İkonların mikro etkileşimleri. Tek tur oynar, son karede kalır.
 * `origin` ve `translate` 24'lük ızgaradadır; ikonun kendi ızgarasındaki değerler için `motionFor` kullanılır.
 * `toggle` durum değiştirir: açılırken ileri, kapanırken geri oynatılır.
 */
export const iconMotions: Record<IconMotionName, IconMotion> = {
  // Hoparlör içeri çekilir, iki dalga sırayla yayılır.
  listen: {
    duration: 420,
    tracks: [
      {
        part: 'body',
        property: 'scale',
        keyframes: [
          { at: 0, value: 1 },
          { at: 0.24, value: 0.9 },
          { at: 0.62, value: 1 },
          { at: 1, value: 1 },
        ],
        easing: 'settle',
        origin: [7, 12],
      },
      {
        part: 'wave-near',
        property: 'scale',
        keyframes: [
          { at: 0, value: 0.55 },
          { at: 0.16, value: 0.55 },
          { at: 0.66, value: 1 },
          { at: 1, value: 1 },
        ],
        easing: 'settle',
        origin: [11, 12],
      },
      {
        part: 'wave-near',
        property: 'opacity',
        keyframes: [
          { at: 0, value: 0 },
          { at: 0.16, value: 0 },
          { at: 0.4, value: 1 },
          { at: 1, value: 1 },
        ],
        easing: 'flow',
      },
      {
        part: 'wave-far',
        property: 'scale',
        keyframes: [
          { at: 0, value: 0.6 },
          { at: 0.4, value: 0.6 },
          { at: 1, value: 1 },
        ],
        easing: 'settle',
        origin: [11, 12],
      },
      {
        part: 'wave-far',
        property: 'opacity',
        keyframes: [
          { at: 0, value: 0 },
          { at: 0.4, value: 0 },
          { at: 0.66, value: 1 },
          { at: 1, value: 1 },
        ],
        easing: 'flow',
      },
    ],
  },

  // Önce geriye kurulur, sonra bir tur atar.
  retry: {
    duration: 420,
    tracks: [
      {
        part: 'all',
        property: 'rotate',
        keyframes: [
          { at: 0, value: 0 },
          { at: 0.26, value: -28 },
          { at: 1, value: 360 },
        ],
        easing: 'lift',
      },
    ],
  },

  // İşaret amblem gibi basar: küçük gelir, yerine oturur.
  correct: {
    duration: 320,
    tracks: [
      {
        part: 'all',
        property: 'scale',
        keyframes: [
          { at: 0, value: 0.4 },
          { at: 1, value: 1 },
        ],
        easing: 'settle',
      },
      {
        part: 'all',
        property: 'rotate',
        keyframes: [
          { at: 0, value: -16 },
          { at: 1, value: 0 },
        ],
        easing: 'settle',
      },
      {
        part: 'all',
        property: 'opacity',
        keyframes: [
          { at: 0, value: 0 },
          { at: 0.3, value: 1 },
          { at: 1, value: 1 },
        ],
        easing: 'flow',
      },
    ],
  },

  // Sakin bir tam tur. Sallanma ve parlama yok.
  'not-yet': {
    duration: 420,
    tracks: [
      {
        part: 'all',
        property: 'rotate',
        keyframes: [
          { at: 0, value: 0 },
          { at: 1, value: 360 },
        ],
        easing: 'flow',
      },
    ],
  },

  // Mikrofonun başı kalkar ve ayağına oturur.
  speak: {
    duration: 400,
    tracks: [
      {
        part: 'capsule',
        property: 'translateY',
        keyframes: [
          { at: 0, value: 0 },
          { at: 0.35, value: -1.5 },
          { at: 1, value: 0 },
        ],
        easing: 'settle',
      },
      {
        part: 'capsule',
        property: 'scaleY',
        keyframes: [
          { at: 0, value: 1 },
          { at: 0.35, value: 1.06 },
          { at: 0.7, value: 0.94 },
          { at: 1, value: 1 },
        ],
        easing: 'settle',
        origin: [12, 14],
      },
      {
        part: 'stand',
        property: 'scale',
        keyframes: [
          { at: 0, value: 1 },
          { at: 0.35, value: 1 },
          { at: 0.7, value: 0.94 },
          { at: 1, value: 1 },
        ],
        easing: 'settle',
        origin: [12, 21],
      },
    ],
  },

  // Ayraç yukarıdan iner ve sayfaya takılır.
  favorite: {
    duration: 360,
    tracks: [
      {
        part: 'all',
        property: 'translateY',
        keyframes: [
          { at: 0, value: 0 },
          { at: 0.36, value: -2.5 },
          { at: 1, value: 0 },
        ],
        easing: 'settle',
      },
      {
        part: 'all',
        property: 'scaleY',
        keyframes: [
          { at: 0, value: 1 },
          { at: 0.36, value: 1.05 },
          { at: 0.68, value: 0.88 },
          { at: 1, value: 1 },
        ],
        easing: 'settle',
        origin: [12, 22],
      },
    ],
  },

  // Ok yarım tur döner ve orada kalır.
  toggle: {
    duration: 280,
    tracks: [
      {
        part: 'all',
        property: 'rotate',
        keyframes: [
          { at: 0, value: 0 },
          { at: 1, value: 180 },
        ],
        easing: 'flow',
      },
    ],
  },

  // Sekme seçilince ikon kalkar, basar ve oturur.
  select: {
    duration: 380,
    tracks: [
      {
        part: 'all',
        property: 'scale',
        keyframes: [
          { at: 0, value: 1 },
          { at: 0.32, value: 1.1 },
          { at: 0.6, value: 0.92 },
          { at: 1, value: 1 },
        ],
        easing: 'settle',
      },
      {
        part: 'all',
        property: 'rotate',
        keyframes: [
          { at: 0, value: 0 },
          { at: 0.32, value: -8 },
          { at: 1, value: 0 },
        ],
        easing: 'settle',
      },
    ],
  },

  // Ok kalkar, tablaya basar, tabla esner.
  download: {
    duration: 400,
    tracks: [
      {
        part: 'arrow',
        property: 'translateY',
        keyframes: [
          { at: 0, value: 0 },
          { at: 0.36, value: -1.75 },
          { at: 0.64, value: 1 },
          { at: 1, value: 0 },
        ],
        easing: 'lift',
      },
      {
        part: 'tray',
        property: 'scaleY',
        keyframes: [
          { at: 0, value: 1 },
          { at: 0.56, value: 1 },
          { at: 0.72, value: 0.86 },
          { at: 1, value: 1 },
        ],
        easing: 'settle',
        origin: [12, 21.5],
      },
    ],
  },

  // Kutu bir kez basar, pes bir vuruş gibi.
  thump: {
    duration: 320,
    tracks: [
      {
        part: 'all',
        property: 'scaleY',
        keyframes: [
          { at: 0, value: 1 },
          { at: 0.36, value: 0.88 },
          { at: 1, value: 1 },
        ],
        easing: 'settle',
        origin: [12, 22],
      },
    ],
  },

  // Telefon bir kez basar, izi iki yana açılır. Sallanmaz: his de tek vuruştur.
  vibrate: {
    duration: 380,
    tracks: [
      {
        part: 'phone',
        property: 'scale',
        keyframes: [
          { at: 0, value: 1 },
          { at: 0.32, value: 0.88 },
          { at: 1, value: 1 },
        ],
        easing: 'settle',
      },
      ...(['wave-left', 'wave-right'] as const).flatMap((part): IconMotionTrack[] => [
        {
          part,
          property: 'translateX',
          keyframes: [
            { at: 0, value: part === 'wave-left' ? 2.5 : -2.5 },
            { at: 0.32, value: part === 'wave-left' ? 2.5 : -2.5 },
            { at: 1, value: 0 },
          ],
          easing: 'settle',
        },
        {
          part,
          property: 'opacity',
          keyframes: [
            { at: 0, value: 0 },
            { at: 0.32, value: 0 },
            { at: 0.6, value: 1 },
            { at: 1, value: 1 },
          ],
          easing: 'flow',
        },
      ]),
    ],
  },
};

export interface ResolvedIconMotion {
  duration: number;
  /** Her parçanın izleri. `all` varsa ikonun tamamına uygulanır */
  parts: Readonly<Record<string, readonly (IconMotionTrack & { origin: readonly [number, number] })[]>>;
}

/**
 * İkonun hareketini kendi ızgarasına çevirir ve parçalara göre toplar.
 * Merkezi olmayan ize ikonun ortasını yazar. Hareketi yoksa `undefined` döner.
 */
export function motionFor(icon: IconData, name: IconMotionName | undefined = icon.motion): ResolvedIconMotion | undefined {
  if (!name) return undefined;
  const k = icon.grid / 24;
  const parts: Record<string, (IconMotionTrack & { origin: readonly [number, number] })[]> = {};
  for (const track of iconMotions[name].tracks) {
    const moves = track.property === 'translateX' || track.property === 'translateY';
    (parts[track.part] ??= []).push({
      ...track,
      origin: track.origin ? [track.origin[0] * k, track.origin[1] * k] : [icon.grid / 2, icon.grid / 2],
      keyframes: moves && k !== 1 ? track.keyframes.map((f) => ({ at: f.at, value: f.value * k })) : track.keyframes,
    });
  }
  return { duration: iconMotions[name].duration, parts };
}
