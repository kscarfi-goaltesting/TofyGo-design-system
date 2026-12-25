import type { ImageUrl, SvgText } from './types.ts';

/**
 * SVG metnini `<img src>` adresine çevirir. Çizimler bu yolla gösterilir: tarayıcı resmi bir kez
 * çizer, sayfaya binlerce öğe girmez ve aynı çizim iki kez dursa bile iç kimlikler çakışmaz.
 */
export function svgToUrl(svg: SvgText): ImageUrl {
  return `data:image/svg+xml,${svg.replace(/["#%<>?[\\\]^`{|}\n]/g, encodeURIComponent)}`;
}
