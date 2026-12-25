import { useState } from 'react';
import { Footer, LanguageSwitch, Stack, ThemeSwitch, type FooterGroup, type ThemeChoice } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'tr', name: 'Türkçe' },
];
/** Dil ve tema seçimi örnektir: seçilen değer yalnızca burada durur. */
function Settings() {
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState<ThemeChoice>('auto');
  return (
    <>
      <LanguageSwitch languages={languages} value={language} onChange={setLanguage} />
      <ThemeSwitch value={theme} onChange={setTheme} />
    </>
  );
}

const go = () => {};
/** Bağlantılar örnektir, hiçbir yere gitmez. */
const links = (...labels: string[]) => labels.map((label, index) => ({ label, href: `#${index}`, onPress: go }));
const groups: FooterGroup[] = [
  { title: 'For parents', links: links('How it works', 'Privacy notice', 'Help') },
  { title: 'For schools', links: links('Class reports', 'Word lists', 'Pilot program') },
  { title: 'About us', links: [...links('Our story', 'Contact'), { label: 'Source code', href: 'https://example.com/code' }] },
];

const meta = {
  id: 'footer',
  title: 'Bileşenler/Gezinme/Footer',
  component: Footer,
  args: { logo: true, groups, legal: '© 2026. Version 1.4' },
  parameters: { bleed: true, audience: 'adult' },
} satisfies Meta<typeof Footer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Dil ve tema seçimi hak satırının yanında durur. */
export const WithSettings: Story = { args: { children: <Settings /> } };
/** Uygulamada ayarların sonu: tek öbek ve sürüm. */
export const EndOfSettings: Story = { args: { logo: false, groups: [{ title: 'Legal', links: links('Privacy notice', 'Terms of use') }], legal: 'Version 1.4 (212)' } };
/** Bağlantı yoksa logo ve hak satırı kalır. */
export const LegalOnly: Story = { args: { groups: [] } };
/** Uzun yazı kendi sütununda alt satıra iner. */
export const LongText: Story = {
  args: {
    groups: [
      { title: 'Veliler ve bakım verenler için', links: links('Kişisel verilerin korunması aydınlatma metni', 'Çocuğumun ilerlemesini nasıl görürüm?') },
      { title: 'Okullar', links: links('Sınıf raporları', 'Erişilebilirlik bildirimi') },
      { title: 'A', links: links('B') },
    ],
    legal: '© 2026. Sürüm 1.4. Bu sayfadaki metinlerin tamamı örnektir ve hiçbir kuruma ait değildir.',
  },
};

/** Tam hâli, ayarların sonu ve yalnızca hak satırı. */
export const Overview: Story = {
  render: (args) => (
    <Stack gap="xl" align="stretch">
      <Footer {...args}>
        <Settings />
      </Footer>
      <Footer {...args} {...EndOfSettings.args} />
      <Footer {...args} groups={[]} />
    </Stack>
  ),
};
