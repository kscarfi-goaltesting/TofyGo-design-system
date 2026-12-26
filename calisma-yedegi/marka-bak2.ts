import { checkBrand } from '/home/user/tofygo-design-system/packages/brand/build/check.ts';
for (const id of ['tofygo', 'pirpir', 'kerte']) for (const { where, message, level } of checkBrand(id)) console.log(id, level, where, message.slice(0, 200));
