import { SwipeActions } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';
import screen from './ClassPage.stories.tsx';
import { ClassPage, type ClassPageProps } from './ClassPage.tsx';

/** Kaydırınca en çok iki iş çıkar, adları kısadır. Ötekiler çocuğun kartındadır. */
const short: Record<string, string> = { task: 'Give a task', out: 'Take out' };
const SwipeRow: ClassPageProps['RowMenu'] = ({ label, items, children }) => (
  <SwipeActions menuLabel={label} actions={items.flatMap((item) => (item.type !== 'separator' && short[item.id] ? [{ ...item, label: short[item.id]! }] : []))}>
    {children}
  </SwipeActions>
);

const meta = {
  id: 'ekranlar-sinif',
  title: 'Ekranlar/Sınıf sayfası',
  component: ClassPage,
  args: { ...screen.args, RowMenu: SwipeRow },
  decorators: screen.decorators,
  render: screen.render,
  parameters: screen.parameters,
} satisfies Meta<typeof ClassPage>;
export default meta;

/** Telefon uygulamasında satır sola da kaydırılır. Aynı işler üç noktanın menüsündedir. */
export const Swipe: StoryObj<typeof meta> = {};
