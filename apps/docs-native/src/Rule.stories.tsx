import { View } from 'react-native';
import { getTokens } from '@tofygo/tokens/native';
import type { RuleExamples } from '../../docs/src/doc.ts';
import type { Meta, StoryObj } from '../../docs/src/story.ts';

const files = import.meta.glob<RuleExamples>('../../docs/src/components/*/*.native.rules.tsx', { import: 'default', eager: true });
const rules = Object.fromEntries(Object.entries(files).map(([path, examples]) => [path.split('/').at(-2)!, examples]));
const { space } = getTokens();

/** Yalnızca native'de bulunan bir bileşenin kural çizimi. Belge sayfası bunu telefon çerçevesinde açar. */
function Rule({ component, rule, side }: { component: string; rule: string; side: 'do' | 'dont' }) {
  // token-dışı: çizim pencerenin ortasında durur
  return <View style={{ minHeight: '100vh' as `${number}%`, padding: space.md, justifyContent: 'center' }}>{rules[component]?.[rule]?.[side]}</View>;
}

const meta = {
  id: 'kural',
  title: 'Kurallar/Çizim',
  component: Rule,
  args: { component: 'SwipeActions', rule: 'name-the-row', side: 'do' },
  parameters: { bleed: true },
} satisfies Meta<typeof Rule>;
export default meta;

export const Drawing: StoryObj<typeof meta> = {};
