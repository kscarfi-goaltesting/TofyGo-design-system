/** Çizimin kimliği: bütün yollarının rakamları. Dosyadaki ve ekrandaki aynı çizim aynı kimliği alır. `printed`: baskı dokusu (süzgeç) taşıyan eş çizim. */
export function artKey(paths: string[], printed = false): string {
  const digits = paths.join('|').replace(/[^\d|]/g, '');
  let hash = 0x811c9dc5;
  for (let i = 0; i < digits.length; i++) hash = Math.imul(hash ^ digits.charCodeAt(i), 0x01000193);
  return `d:${printed ? 'p' : ''}${paths.length}-${digits.length}-${(hash >>> 0).toString(16)}`;
}
