import { stampBox, stampOutline } from '@ds/core';

export interface StampShapeProps {
  /** Damgasını bekleyen yer: kesik çizgiyle çizilir. Verilmezse biçim doludur. */
  waiting?: boolean | undefined;
}

/** Markanın damga biçimi, çizimsiz. Rengi `--_shape` verir, enini kabı. */
export const StampShape = ({ waiting }: StampShapeProps) => (
  <svg className="ds-stamp-shape" data-waiting={waiting || undefined} viewBox={`0 0 ${stampBox} ${stampBox}`} aria-hidden="true" focusable="false">
    <path d={stampOutline} />
  </svg>
);
