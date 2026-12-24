/** Sıranın ölçüleri: buton, ayraç ve aralarındaki boşluk. */
export interface RowSizes {
  tool: number;
  separator: number;
  gap: number;
}

/**
 * Sıraya ilk kaç parça sığar? Hepsi sığmıyorsa sonda "More" butonuna yer ayrılır.
 * Ayraç sıranın ucunda durmaz: iki öbeği ayırmıyorsa görünmez.
 */
export function fitting(items: readonly { type?: string | undefined }[], room: number, { tool, separator, gap }: RowSizes): number {
  const width = (count: number) => items.slice(0, count).reduce((sum, item) => sum + gap + (item.type === 'separator' ? separator : tool), -gap);
  if (width(items.length) <= room) return items.length;
  let count = items.length - 1;
  while (count > 0 && width(count) + gap + tool > room) count -= 1;
  while (count > 0 && items[count - 1]!.type === 'separator') count -= 1;
  return count;
}
