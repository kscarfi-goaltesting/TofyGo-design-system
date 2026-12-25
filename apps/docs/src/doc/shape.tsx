import { brand } from '@ds/brand';
import type { ControlShape } from '@ds/core';

export const shapeNames: Record<ControlShape, string> = { rounded: 'Yuvarlak köşe', pill: 'Hap' };

/** İki biçimin kuralı. Tablodaki köşe ve yan boşluk yuvarlak köşenindir; hapınki yükseklikten hesaplanır. */
export function ShapeRule() {
  return (
    <p className="doc-glance__note">
      Hapta köşe yüksekliğin yarısıdır, iki yana yüksekliğin sekizde biri eklenir. Varsayılan <code>{brand.shape}</code>: marka <code>brand.json</code> içinden seçer. Bir grupta iki biçim karışmaz.
    </p>
  );
}
