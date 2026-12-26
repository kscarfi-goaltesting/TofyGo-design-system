import { brandedWith } from '/home/user/tofygo-design-system/packages/brand/src/branded.ts';
import { readFileSync } from 'node:fs';
const b = JSON.parse(readFileSync('/home/user/tofygo-design-system/brands/tofygo/brand.json','utf8'));
const n = brandedWith(b);
console.log(n('.ds-overlay__title { font: var(--ds-type-display-wide) } className="ds-button" "ds-button--primary" ds-alert-dialog__cancel'));
