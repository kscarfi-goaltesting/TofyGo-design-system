/** Bir bakışta sayılan en çok iz. */
const mostPrints = 10;

/**
 * Raporda bir satır kaç amblem iziyle çizilir. Sayı küçük ve tamsa her iş bir izdir, bir bakışta sayılır.
 * Büyük ya da kesirli sayıda iz sayılmaz: `null` döner, satır çubukla çizilir.
 */
export const reportPrints = (values: readonly number[], max?: number): number | null => {
  const scale = max ?? Math.max(...values);
  return scale > 0 && scale <= mostPrints && [scale, ...values].every(Number.isInteger) ? scale : null;
};
