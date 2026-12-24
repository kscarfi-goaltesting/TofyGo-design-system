/**
 * Geliştirici uyarılarını derlenmiş pakette `process.env.NODE_ENV` koşulunun arkasına alır. Uygulamanın ürün derlemesi hem çağrıyı hem
 * metnini eler: uyarının boyu kullanıcıya inmez. Kaynakta yalnızca `warnOnce(…)` yazılır.
 */
export const devOnly = {
  name: 'tofygo-uyari',
  transform: (code: string, id: string): string | null =>
    /\/(core|react|react-native)\/src\//.test(id) && !id.endsWith('/logic/dev.ts') && /\bwarnOnce\(/.test(code) ? code.replace(/\bwarnOnce\(/g, "process.env.NODE_ENV !== 'production' && warnOnce(") : null,
};
