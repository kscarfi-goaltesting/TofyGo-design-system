import { warnOnce } from '@ds/core';
import { useApp } from '../AppProvider/context.ts';

const reasons = {
  FileUpload: 'Çocuk ekranında FileUpload durmaz: çocuktan dosya ya da fotoğraf istenmez. Onu ParentGate arkasındaki yetişkin ekranına taşı.',
  xs: 'Çocuk ekranında "xs" boy kullanılmaz: tablo ve araç çubuğu içindir. En küçük boy "sm".',
  danger: 'Çocuk ekranında "danger" buton durmaz: silme işini ParentGate arkasındaki yetişkin ekranına taşı.',
};

/** Yalnızca yetişkinin gördüğü parça çocuk ekranında çizilirse geliştiriciye bir kez yazar. Parça yine çizilir. */
export function useAdultOnly(part: keyof typeof reasons, used = true): void {
  const { audience } = useApp();
  if (used && audience === 'child') warnOnce(`adult-only:${part}`, reasons[part]);
}
