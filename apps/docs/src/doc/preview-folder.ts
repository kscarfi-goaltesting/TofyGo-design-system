/**
 * Bir markanın derlenmiş önizlemesi, açık sayfaya göre. Varsayılan marka sitenin kökündedir, öbürleri `marka/<ad>/` altında.
 * Geliştirirken tek marka derlenir; native önizleme kendi sunucusundadır.
 */
export function previewFolder(platform: 'storybook' | 'native', brand: string, from: 'storybook' | 'native' = 'storybook'): string {
  if (brand === __BRAND__) {
    if (platform === from) return './';
    return import.meta.env.DEV ? `http://127.0.0.1:${platform === 'native' ? 6007 : 6006}/` : `../${platform}/`;
  }
  const root = __BRAND__ === __HOME__ ? '../' : '../../../';
  return brand === __HOME__ ? `${root}${platform}/` : `${root}marka/${brand}/${platform}/`;
}
