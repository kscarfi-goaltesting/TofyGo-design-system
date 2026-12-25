// Titreşim dilinin sözlüğü: iki telefonun hazır vuruşları ve kuralları. Adlar `expo-haptics` içindeki adlardır.
import { momentNames } from '../src/names.ts';
import type { Brand } from './read.ts';

/** iPhone'un dokunma stilleri, hafiften ağıra. `success`, `warning` ve `error` bilerek yoktur: uyarı titreşimidir, çocuğa verilmez. */
export const iosStyles = ['selection', 'light', 'soft', 'medium', 'rigid', 'heavy'] as const;

/**
 * Android'in hazır titreşimleri, hafiften ağıra. Cihaz kendi motoruna göre çizer; `impactAsync` ise düz uğultu verir, kullanılmaz.
 * `reject` bilerek yoktur: çift vuruşlu ret işaretidir.
 */
export const androidEffects = [
  'segment-frequent-tick', 'clock-tick', 'text-handle-move', 'toggle-off', 'toggle-on',
  'segment-tick', 'context-click', 'gesture-end', 'keyboard-release', 'virtual-key-release',
  'virtual-key', 'confirm', 'gesture-start', 'keyboard-tap', 'keyboard-press',
  'long-press', 'drag-start',
] as const;

/** Tarayıcıda tek vuruşun en uzunu, ms. Uzunu vuruş değil uğultudur. */
export const longestWebBeat = 60;
/** Titreşimin vuruşu ile sesin vuruşu arasındaki en büyük fark, ms. Bundan fazlası iki ayrı olay gibi hissedilir. */
export const beatTolerance = 25;

/**
 * Aynı vuruşu paylaşabilen hisler. iPhone'da altı hazır vuruş vardır, anlam daha çoktur: bunlar aynı ekranda art arda gelmez
 * ya da biri ötekinin devamıdır. Bu listede olmayan yeni bir çift, derlemede uyarı verir.
 */
export const alike = [['tick', 'toggle-off'], ['toggle-on', 'turn'], ['hold', 'stamp', 'danger']] as const satisfies readonly (readonly string[])[];

const warnings = ['success', 'warning', 'error', 'reject'];
type Say = (where: string, message: string) => void;

/** `haptics/haptics.json` denetimi: bilinmeyen an, his ya da stil, sırasız vuruş ve sesinden kopuk vuruş derlemeyi durdurur. */
export function checkHaptics({ haptics, sounds }: Pick<Brand, 'haptics' | 'sounds'>, error: Say, note: Say = () => {}): void {
  const file = 'haptics/haptics.json';
  const feels = haptics?.feels ?? {};
  const moments = haptics?.moments ?? {};
  const known = { ios: iosStyles, android: androidEffects } as const;
  for (const [name, feel] of Object.entries(feels)) {
    if (!Object.values(moments).includes(name)) error(`${file} → feels.${name}`, 'hiçbir an bu hissi istemiyor. Satırı sil ya da `moments` içinde kullan.');
    for (const device of ['web', 'ios', 'android'] as const) {
      const where = `${file} → feels.${name}.${device}`;
      const beats: readonly unknown[] = Array.isArray(feel[device]) ? feel[device] : [];
      if (!beats.length) error(where, 'vuruş yok. En az bir satır yaz: [0, …].');
      let last = -1;
      for (const beat of beats) {
        const [at, how] = Array.isArray(beat) ? (beat as unknown[]) : [];
        if (!Number.isInteger(at) || (at as number) < 0) error(where, `${JSON.stringify(beat)}: ilk değer vuruşun yeridir, anın başından ms.`);
        else if ((at as number) <= last) error(where, `vuruşlar sırayla yazılır, ${String(at)} ms ${last} ms'den sonra gelemez.`);
        else last = at as number;
        if (device === 'web') {
          if (!Number.isInteger(how) || (how as number) < 1 || (how as number) > longestWebBeat) error(where, `${JSON.stringify(beat)}: ikinci değer titreşimin süresidir, 1 ile ${longestWebBeat} ms arası.`);
        } else if (warnings.includes(how as string)) error(where, `"${String(how)}" uyarı titreşimidir, burada kullanılmaz.`);
        else if (!(known[device] as readonly unknown[]).includes(how)) error(where, `"${String(how)}" diye bir vuruş yok. Olanlar: ${known[device].join(', ')}.`);
      }
    }
  }
  for (const device of ['ios', 'android'] as const) {
    const names = Object.keys(feels);
    names.forEach((name, index) => {
      const twin = names.slice(0, index).find((other) => JSON.stringify(feels[other]![device]) === JSON.stringify(feels[name]![device]));
      if (twin && !alike.some((group: readonly string[]) => group.includes(name) && group.includes(twin))) note(`${file} → feels.${name}.${device}`, `"${twin}" ile aynı vuruş: parmak ikisini ayıramaz. Birini değiştir ya da ikisi aynı ekranda karşılaşmıyorsa bırak.`);
    });
  }
  for (const [moment, feel] of Object.entries(moments)) {
    const where = `${file} → moments.${moment}`;
    if (!(momentNames as readonly string[]).includes(moment)) error(where, 'böyle bir an yok. Liste: packages/brand/src/names.ts.');
    const own = feels[feel];
    if (!own) error(where, `"${feel}" diye bir his yok. Olanlar: ${Object.keys(feels).join(', ')}.`);
    // Ses ile titreşim aynı anda başlar: ikisinin vuruşu ayrı yerdeyse çocuk iki ayrı olay hisseder.
    const beats = sounds?.[moment]?.beats;
    if (!own || !beats) continue;
    for (const device of ['web', 'ios', 'android'] as const)
      for (const [at] of own[device] ?? []) if (!beats.some((beat) => Math.abs(beat - at) <= beatTolerance)) error(where, `${device} titreşimi ${at} ms'de vuruyor, sesin vuruşları ${beats.join(', ')} ms. Aradaki fark en çok ${beatTolerance} ms olur.`);
  }
}
