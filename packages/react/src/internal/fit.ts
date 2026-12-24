import { useEffect, useEffectEvent, useLayoutEffect, type RefObject } from 'react';

/** Seçim satırları: ya hepsi yan yana ya hepsi alt alta. */
export const choiceForms = ['row', 'stack'] as const;
/** SegmentedControl: sığmayınca önce ikonlar gider, sonra yan boşluk biraz daralır. O da yetmezse parçalar rahat payla alt satıra iner. */
export const segmentForms = ['full', 'plain', 'close', 'plain'] as const;
/** Bütün genişliği kaplayan dizide parçalar eşittir, yan boşluğun daralması göze batmaz: ikon ondan sonra gider. */
export const wideSegmentForms = ['full', 'snug', 'plain', 'close', 'tight', 'plain'] as const;

/** Toplama hatası kadar pay. Tarayıcı 1/64 piksel taşan diziyi böler; büyük pay, bölünecek diziye sığdı dedirtir. */
const rounding = 0.01;

/** Parçalar yan yana, kendi enlerinde kutuya sığıyor mu? Kutunun `data-measure` hâlinde sorulur. */
function fits(row: HTMLElement): boolean {
  const style = getComputedStyle(row);
  const parts = [...row.children].filter((part) => getComputedStyle(part).position !== 'absolute');
  const outer = (part: Element) => {
    const { marginLeft, marginRight } = getComputedStyle(part);
    return part.getBoundingClientRect().width + parseFloat(marginLeft) + parseFloat(marginRight);
  };
  const needed = parts.reduce((sum, part) => sum + outer(part), (parts.length - 1) * (parseFloat(style.columnGap) || 0));
  return needed <= row.getBoundingClientRect().width - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight) + rounding;
}

/**
 * Yan yana dizinin görünüşünü sığmasına göre seçer: RadioGroup, CheckboxGroup ve SegmentedControl.
 * Yazının eni dile, fonta ve yazı boyuna bağlıdır; sabit bir kırılım bunu bilemez, bu yüzden ölçülür.
 * `forms` en rahat görünüşten başlar. Sığan ilki `data-fit` olur. Sonuncusu, hiçbiri sığmayınca kalandır.
 */
export function useFit(row: RefObject<HTMLElement | null>, forms: readonly string[], active = true) {
  const place = () => {
    const box = row.current;
    // Kapalı bir bölümün içindeyken ölçü yoktur; bölüm açılınca gözlemci yeniden çağırır.
    if (!box || !active || box.offsetWidth === 0) return;
    // Ölçü bir anlık tek satırdır, tarayıcı onu ekrana çizmez.
    box.toggleAttribute('data-measure', true);
    const form = forms.find((name) => {
      box.dataset.fit = name;
      return fits(box);
    });
    box.dataset.fit = form ?? forms.at(-1)!;
    box.toggleAttribute('data-measure', false);
  };
  useLayoutEffect(place);

  const resized = useEffectEvent(place);
  useEffect(() => {
    const box = row.current;
    if (!box || !active) return;
    let frame = 0;
    // Görünüş değişince kutunun boyu da değişir: iş bir sonraki kareye kalmazsa tarayıcı gözlemi yarıda keser.
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => resized());
    });
    // Yazısı kadar duran kutu genişleyen kabını fark etmez; kabı da izlenir. Parçalar fontla birlikte değişir.
    const field = box.closest('.tg-field') ?? box;
    for (const part of [box, field.parentElement, ...box.children]) if (part) observer.observe(part);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [row, active]);
}
