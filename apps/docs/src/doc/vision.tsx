/**
 * Renk görüşü benzetimi. Dönüşümler Machado, Oliveira ve Fernandes (2009) tablosundan, tam şiddette.
 * Kabul denetimi (`scripts/acceptance.ts`) durumların renk görmeden ayrıldığını aynı tabloyla ölçer.
 */
const matrices: Record<string, number[]> = {
  protanopia: [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998],
  deuteranopia: [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881],
  tritanopia: [1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.3039],
  gray: [0.2126, 0.7152, 0.0722, 0.2126, 0.7152, 0.0722, 0.2126, 0.7152, 0.0722],
};

export const visionModes = [
  { value: 'none', title: 'Bütün renkler' },
  { value: 'gray', title: 'Gri ton' },
  { value: 'protanopia', title: 'Kırmızıyı görmeyen' },
  { value: 'deuteranopia', title: 'Yeşili görmeyen' },
  { value: 'tritanopia', title: 'Maviyi görmeyen' },
];

/** Sayfada bir kez durur; `html[data-vision]` süzgeci buradan okur. */
export function VisionFilters() {
  return (
    <svg className="tg-hidden" aria-hidden="true" focusable="false">
      <defs>
        {Object.entries(matrices).map(([name, m]) => (
          <filter key={name} id={`vision-${name}`} colorInterpolationFilters="linearRGB">
            <feColorMatrix type="matrix" values={[0, 3, 6].map((row) => `${m.slice(row, row + 3).join(' ')} 0 0`).join(' ') + ' 0 0 0 1 0'} />
          </filter>
        ))}
      </defs>
    </svg>
  );
}
