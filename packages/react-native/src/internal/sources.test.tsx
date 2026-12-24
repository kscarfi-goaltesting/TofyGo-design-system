type Files = { readdirSync: (path: string, options: { recursive: true }) => string[]; readFileSync: (path: string, encoding: 'utf8') => string };
const { readdirSync, readFileSync } = jest.requireActual<Files>('node:fs');

/** Tek tek denenemeyen platform kuralları kaynaktan denetlenir: yeni yazılan bileşen de unutamaz. */
const sources = readdirSync('src', { recursive: true })
  .filter((path) => /\.tsx?$/.test(path) && !path.includes('.test.'))
  .map((path) => ({ path, code: readFileSync(`src/${path}`, 'utf8').replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, '') }));
const filesWith = (pattern: RegExp) => sources.filter(({ code }) => pattern.test(code)).map(({ path }) => path);
const count = (code: string, pattern: RegExp) => code.match(pattern)?.length ?? 0;

describe('kaynaklar', () => {
  it('her Pressable Android’in dokunma sesini kapatır', () => {
    const pressables = sources.filter(({ code }) => /<\w*Pressable\b/.test(code));
    expect(pressables.length).toBeGreaterThan(5);
    expect(pressables.filter(({ code }) => count(code, /<\w*Pressable\b/g) !== count(code, /\bandroid_disableSound\b/g)).map(({ path }) => path)).toEqual([]);
    // Yazının içindeki basış da sistem sesini çalar ve `Text` onu kapatamaz: satır içi bağlantı dışında kullanılmaz.
    expect(filesWith(/<(?:Native)?Text\b[^<]*?\bonPress=/).filter((path) => path !== 'Link/Link.tsx')).toEqual([]);
    expect(filesWith(/\bTouchable(Opacity|Highlight|WithoutFeedback|NativeFeedback)\b/)).toEqual([]);
  });

  it('canlı bölge yalnızca `useLiveRegion` ile kurulur: iOS’ta karşılığı yoktur', () => {
    expect(filesWith(/accessibilityLiveRegion|['"]?aria-live['"]?\s*[=:]/)).toEqual(['internal/announce.ts']);
  });
});
