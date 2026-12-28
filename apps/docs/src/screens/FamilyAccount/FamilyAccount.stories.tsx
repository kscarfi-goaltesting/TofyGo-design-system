import { useRef, type ComponentType } from 'react';
import type { Meta, StoryObj } from '../../story.ts';
import { FamilyAccount, type FamilyAccountProps } from './FamilyAccount.tsx';

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

function FirstTryFails(props: FamilyAccountProps) {
  const failed = useRef(false);
  const send = async () => {
    await wait(700);
    if (failed.current) return;
    failed.current = true;
    throw new Error('offline');
  };
  return <FamilyAccount {...props} onSendCode={send} />;
}

/** Araç çubuğundaki dil, cihazın dilidir. */
const inLocale = (Screen: ComponentType<FamilyAccountProps>) =>
  function Shown(args: FamilyAccountProps, { globals }: { globals: Record<string, unknown> }) {
    return <Screen key={String(globals['locale'])} {...args} device={{ ...args.device, language: globals['locale'] === 'tr' ? 'tr' : 'en' }} />;
  };

const meta = {
  id: 'ekranlar-aile-hesabi',
  title: 'Ekranlar/Aile hesabı',
  component: FamilyAccount,
  args: {
    device: { language: 'en', today: '2026-12-28', timeZone: 'istanbul' },
    timeZones: [
      { value: 'los-angeles', label: 'Los Angeles (GMT-8)' },
      { value: 'denver', label: 'Denver (GMT-7)' },
      { value: 'chicago', label: 'Chicago (GMT-6)' },
      { value: 'mexico-city', label: 'Mexico City (GMT-6)' },
      { value: 'new-york', label: 'New York (GMT-5)' },
      { value: 'toronto', label: 'Toronto (GMT-5)' },
      { value: 'sao-paulo', label: 'São Paulo (GMT-3)' },
      { value: 'lisbon', label: 'Lisbon (GMT)' },
      { value: 'london', label: 'London (GMT)' },
      { value: 'berlin', label: 'Berlin (GMT+1)' },
      { value: 'madrid', label: 'Madrid (GMT+1)' },
      { value: 'paris', label: 'Paris (GMT+1)' },
      { value: 'rome', label: 'Rome (GMT+1)' },
      { value: 'athens', label: 'Athens (GMT+2)' },
      { value: 'cairo', label: 'Cairo (GMT+2)' },
      { value: 'istanbul', label: 'İstanbul (GMT+3)' },
      { value: 'nairobi', label: 'Nairobi (GMT+3)' },
      { value: 'baku', label: 'Baku (GMT+4)' },
      { value: 'dubai', label: 'Dubai (GMT+4)' },
      { value: 'delhi', label: 'Delhi (GMT+5:30)' },
      { value: 'singapore', label: 'Singapore (GMT+8)' },
      { value: 'seoul', label: 'Seoul (GMT+9)' },
      { value: 'tokyo', label: 'Tokyo (GMT+9)' },
      { value: 'sydney', label: 'Sydney (GMT+11)' },
    ],
    onSendCode: () => wait(700),
    // Sunucu taklidi: 000000 dışındaki her altı rakam tutar.
    onCheckCode: async (code) => {
      await wait(700);
      return code !== '000000';
    },
    onCreate: () => wait(900),
    onOpen: () => {},
    onBack: () => {},
    onDone: () => {},
  },
  render: inLocale(FamilyAccount),
  parameters: { bleed: true, audience: 'adult', screen: 'FamilyAccount' },
} satisfies Meta<typeof FamilyAccount>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Gizlilik yazısından dönüş: son adım açılır, seçilenler yerindedir. */
export const LastStep: Story = {
  args: { saved: { step: 3, draft: { email: 'deniz@example.com', password: 'example-2026', confirmed: 'deniz@example.com', nickname: 'Ada', picture: 'cat' } } },
};
/** Bağlantı kopuk: ilk kod gitmez, neden gitmediği yerinde yazar. İkinci deneme gider. */
export const Offline: Story = {
  args: { saved: { step: 1, draft: { email: 'deniz@example.com', password: 'example-2026' } } },
  render: inLocale(FirstTryFails),
};
