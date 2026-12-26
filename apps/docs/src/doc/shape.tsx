import { brand } from '@ds/brand';
import type { ControlShape } from '@ds/core';
import { plainCode } from './tables.tsx';

export const shapeNames: Record<ControlShape, string> = { rounded: 'Yuvarlak köşe', pill: 'Hap' };

/** İki biçimin kuralı. Tablodaki köşe ve yan boşluk yuvarlak köşenindir; hapınki yükseklikten hesaplanır. */
export const shapeRule = `Hapta köşe yüksekliğin yarısıdır, iki yana yüksekliğin sekizde biri eklenir. Varsayılan \`${brand.shape}\`: marka \`brand.json\` içinden seçer. Bir grupta iki biçim karışmaz.`;

export const ShapeRule = () => <p className="doc-glance__note">{plainCode(shapeRule)}</p>;
