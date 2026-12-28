import { brand } from '@ds/brand';
// eslint-disable-next-line ds/no-deep-import -- ad çeviren işlev yalnızca bu depodaki araçlarındır, yayımlanan pakete girmez
import { brandedWith } from '../../../../packages/brand/src/branded.ts';

/** Koddaki tarafsız adları, okuyanın kurduğu paketteki adlarla yazar. */
export const branded = brandedWith(brand);
