import { TrashIcon } from '@ds/icons';
import { Card, Link, Stack, Text, AppProvider } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const go = () => {};
/** Native önizlemede bağlantı `a` değil `span` olarak çizilir, denetçi onu cümlenin parçası saymaz. */
const audit = { ignore: ['target'], why: 'Cümlenin içindeki bağlantı 48 px kuralının dışındadır, satır aralığını bozardı.' };

const meta = {
  id: 'link',
  title: 'Bileşenler/Eylem/Link',
  component: Link,
  args: { children: 'My Passport', href: '#passport', onPress: go },
  parameters: { center: true },
} satisfies Meta<typeof Link>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Cümlenin içinde. Yazının boyunu cümleden alır. */
export const InSentence: Story = {
  render: (args) => (
    <Text>
      Your stamps live in <Link {...args} />.
    </Text>
  ),
  parameters: { audit },
};
/** Tek başına durur ve 48 px dokunma alanı alır. */
export const Standalone: Story = { args: { standalone: true, children: 'See all my stamps', href: '#stamps' } };
/** Uygulamanın dışına çıkar. Yalnızca ParentGate arkasında, yetişkin ekranında. */
export const External: Story = {
  args: { external: true, standalone: true, children: 'Privacy notice', href: 'https://example.com/privacy' },
  parameters: { audience: 'adult' },
};

/** Silme sayfasına götürür. Silmenin kendisi orada, butonla yapılır. */
export const Danger: Story = {
  args: { tone: 'danger', icon: TrashIcon, standalone: true, children: 'Delete the account', href: '#delete' },
  parameters: { audience: 'adult' },
};

/** Cümlenin içinde ve tek başına, uygulamanın içinde ve dışında. */
export const Overview: Story = {
  parameters: { audit },
  render: () => (
    <Stack gap="lg">
      <Card>
        <Stack gap="xs">
          <Text size="question">
            Open <Link href="#map" onPress={go}>the map</Link> first.
          </Text>
          <Text>
            Your stamps live in <Link href="#passport" onPress={go}>My Passport</Link>.
          </Text>
          <Link standalone href="#stamps" onPress={go}>
            See all my stamps
          </Link>
        </Stack>
      </Card>
      <AppProvider audience="adult">
        <Card>
          <Stack gap="xs">
            <Text>
              We keep only what the app needs. The{' '}
              <Link external href="https://example.com/privacy">
                privacy notice
              </Link>{' '}
              lists every item, and you can{' '}
              <Link href="#data" onPress={go}>
                download or delete the data at any time
              </Link>
              .
            </Text>
            <Text size="helper" tone="soft">
              Read more in the{' '}
              <Link href="#help" onPress={go}>
                help pages
              </Link>
              .
            </Text>
            <Link standalone external href="https://example.com/contact">
              Contact us
            </Link>
            <Link standalone tone="danger" icon={TrashIcon} href="#delete" onPress={go}>
              Delete the account
            </Link>
          </Stack>
        </Card>
      </AppProvider>
    </Stack>
  ),
};
