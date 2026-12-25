// Belge sayfalarının adresleri. Tarayıcıya bağlı değildir: denetim betikleri de bağlantıları bununla doğrular.
export const tokensPage = 'temel-tokenlar--belge';
export const mapPage = 'temel-harita--belge';
/** `to`: sayfanın içindeki yer. Bölümde bölümün, gezginde token'ın, haritada parçanın kimliğidir. */
export const pageUrl = (id: string, to?: string) => `./?path=/docs/${id}${to === undefined ? '' : `#${to}`}`;
/** Token'ın değeri, yolu ve onu kullananlar. */
export const tokenUrl = (id: string) => pageUrl(tokensPage, id);
/** Parçanın haritadaki yeri. */
export const mapUrl = (id: string) => pageUrl(mapPage, id);
