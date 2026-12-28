import { Text } from '@ds/react-native';
import { previewFolder } from '../../docs/src/doc/preview-folder.ts';

const carried = ['theme', 'audience', 'contrast', 'motion', 'locale', 'text', 'sound'];

/** Başka markanın aynı örneği: kendi derlemesinden, çerçevede gelir. */
export function OtherBrand({ id, globals }: { id: string; globals: Record<string, string> }) {
  const brand = globals.brand!;
  if (import.meta.env.DEV) return <Text>{`Geliştirirken her marka ayrı açılır: BRAND=${brand} pnpm storybook:native`}</Text>;
  const values = carried.map((name) => `${name}:${globals[name]}`).join(';');
  return <iframe src={`${previewFolder('native', brand, 'native')}iframe.html?id=${id}&viewMode=story&globals=${values}`} title={`${id}, başka markayla`} style={{ flex: 1, inlineSize: '100%', border: 'none' }} />;
}
