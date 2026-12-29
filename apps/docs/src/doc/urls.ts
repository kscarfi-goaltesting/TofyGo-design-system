// Belge sayfalarının adresleri. Tarayıcıya bağlı değildir: denetim betikleri de bağlantıları bununla doğrular.
export const tokensPage = 'temel-tokenlar--belge';
export const mapPage = 'temel-harita--belge';
/** `to`: sayfanın içindeki yer. Bölümde bölümün, gezginde token'ın, haritada parçanın kimliğidir. */
export const pageUrl = (id: string, to?: string) => `./?path=/docs/${id}${to === undefined ? '' : `#${to}`}`;
/** Token'ın değeri, yolu ve onu kullananlar. */
export const tokenUrl = (id: string) => pageUrl(tokensPage, id);
/** Parçanın haritadaki yeri. */
export const mapUrl = (id: string) => pageUrl(mapPage, id);

/** Kitapta adı başka olan sayfalar. Haritanın eşi yoktur: yalnızca burada, canlı gezilir. */
const bookNames: Record<string, string | null> = { baslangic: 'baslangic', katki: 'katki', 'temel-character': 'temeller/tofy', 'temel-markalar': 'baslangic/yeni-marka', 'temel-harita': null };
/** Sayfanın kitaptaki eşi, sitenin köküne göre: `button--belge` → `bilesenler/button/`. */
export const bookPath = (page: string): string | null => {
  const name = page.replace(/--belge$/, '');
  const known = bookNames[name];
  if (known !== undefined) return known && `${known}/`;
  const [, kind = '', rest = name] = /^(temel|ekranlar)-(.+)$/.exec(name) ?? [];
  return `${kind === 'temel' ? 'temeller' : kind || 'bilesenler'}/${rest}/`;
};
/** Kitabın kökü, Storybook'un adresinden: `/site/storybook/` ve `/site/marka/<id>/storybook/` → `/site/`. Tek başına açılan Storybook'un yanında kitap yoktur, yayındaki (`site`) açılır. */
export const bookRoot = (pathname: string, site: string): string => /^(.*?)(?:marka\/[\w-]+\/)?(?:storybook|native)\/[^/]*$/.exec(pathname)?.[1] ?? `${site}/`;
