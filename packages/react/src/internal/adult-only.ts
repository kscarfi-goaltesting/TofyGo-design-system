import { warnOnce } from '@tofygo/core';
import { useTofy } from '../TofyProvider/context.ts';

const reasons = {
  FileUpload: 'Çocuk ekranında FileUpload durmaz: çocuktan dosya ya da fotoğraf istenmez. Onu ParentGate arkasındaki yetişkin ekranına taşı.',
  xs: 'Çocuk ekranında "xs" boy kullanılmaz: tablo ve araç çubuğu içindir. En küçük boy "sm".',
  critical: 'Çocuk ekranında "critical" buton durmaz: silme işini ParentGate arkasındaki yetişkin ekranına taşı.',
};

/** Yalnızca yetişkinin gördüğü parça çocuk ekranında çizilirse geliştiriciye bir kez yazar. Parça yine çizilir. */
export function useAdultOnly(part: keyof typeof reasons, used = true): void {
  const { audience } = useTofy();
  if (used && audience === 'child') warnOnce(`adult-only:${part}`, reasons[part]);
}
