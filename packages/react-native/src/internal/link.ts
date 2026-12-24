/**
 * Adres uygulamanın dışına mı çıkıyor? `https:`, `mailto:` ve `//` ile başlayan her adres dışarıdır.
 * Çocuk ekranında dışarı çıkan bağlantı açılmaz; bunun için geliştiricinin `external` yazmayı hatırlaması gerekmez.
 */
export const isOutside = (href: string | undefined): boolean => href !== undefined && /^\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(href);
