import { useState } from 'react';
import { WifiOffIcon } from '@ds/icons';
import { AppProvider, Banner, Button, Card, Heading, Stack, Text, type BannerProps } from '@ds/ui';
import { Again } from '../../again.tsx';
import type { Meta, StoryObj } from '../../story.ts';

/** Kapatılan şerit gider. */
const Closes = (banner: BannerProps) => <Again label="Show the banner">{(close) => <Banner {...banner} onClose={close} />}</Again>;

const meta = {
  id: 'banner',
  title: 'Bileşenler/Açılır katman/Banner',
  component: Banner,
  parameters: { bleed: true },
  args: { title: 'No internet right now', description: 'Lessons on this phone still work.', icon: WifiOffIcon },
} satisfies Meta<typeof Banner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Closable: Story = { render: (args) => <Closes {...args} /> };
export const WithAction: Story = {
  render: (args) => <Closes {...args} />,
  args: {
    action: (
      <Button variant="quiet" size="sm">
        Try again
      </Button>
    ),
  },
};
/** Yalnızca yetişkin ekranında. */
export const Danger: Story = {
  args: { tone: 'danger', icon: undefined, title: 'This account closes on 1 March', description: 'Download the reports before that day.' },
  parameters: { audience: 'adult' },
};

/** Zemin de tonun rengindedir. */
export const Tinted: Story = { render: (args) => <Closes {...args} />, args: { variant: 'tinted', tone: 'not-yet', icon: undefined, title: 'A new version is ready', description: 'It takes about one minute.' } };
/** Süre dolunca kendiliğinden kapanır, alttaki çizgi kalan süreyi gösterir. Üstünde durunca bekler. Yalnızca yetişkin ekranında çizilir. */
export const Timed: Story = {
  render: function Render(args) {
    const [shown, setShown] = useState(false);
    return (
      <Stack gap="none">
        {shown && <Banner {...args} onClose={() => setShown(false)} />}
        <Stack padding="md">
          <Heading level={2}>Class 4B</Heading>
          <Button variant="secondary" disabled={shown} onPress={() => setShown(true)}>
            Send the report
          </Button>
        </Stack>
      </Stack>
    );
  },
  args: { tone: 'correct', variant: 'tinted', icon: undefined, title: 'The report is on its way', description: 'Families get it in a few minutes.', closeAfter: 8000 },
  parameters: { audience: 'adult' },
};

/** Sayfanın üstünde: kapanınca altındaki sayfa yukarı gelir. */
export const OnPage: Story = {
  render: function Render(args) {
    const [shown, setShown] = useState(true);
    return (
      <Stack gap="none">
        {shown && <Banner {...args} onClose={() => setShown(false)} />}
        <Stack padding="md">
          <Heading level={2}>Choose a city</Heading>
          <Card onPress={() => {}}>
            <Stack gap="xs">
              <Heading level={3}>Istanbul</Heading>
              <Text>Four short tasks</Text>
            </Stack>
          </Card>
          <Card onPress={() => {}}>
            <Stack gap="xs">
              <Heading level={3}>Kyoto</Heading>
              <Text>Four short tasks</Text>
            </Stack>
          </Card>
          <Button variant="secondary" onPress={() => setShown(true)}>
            Show the banner
          </Button>
        </Stack>
      </Stack>
    );
  },
};

/** Bütün tonlar, iki zemin, eylem, kapatma ve uzun metin. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      <Closes icon={WifiOffIcon} title="No internet right now" description="Lessons on this phone still work." />
      <Closes tone="correct" title="You are back online" />
      <Closes
        tone="not-yet"
        title="A new version is ready"
        description="It takes about one minute."
        action={
          <Button variant="quiet" size="sm">
            Update
          </Button>
        }
      />
      <Closes variant="tinted" title="New words are ready" description="Open your notebook to see them." />
      <Closes variant="tinted" tone="correct" title="You are back online" />
      <Closes variant="tinted" tone="not-yet" title="A new version is ready" description="It takes about one minute." />
      <AppProvider audience="adult">
        <Stack gap="none">
          {/* Şerit kenardan kenaradır, etiketi sayfanın payından başlar. */}
          <Stack padding="md">
            <Text size="helper" tone="soft">
              Adults only
            </Text>
          </Stack>
          <Banner tone="danger" title="This account closes on 1 March" description="Download the reports before that day." />
        </Stack>
      </AppProvider>
      <Closes
        title="We will be working on the site on Sunday between 02:00 and 04:00"
        description="Reports and class lists will not open during that time. Lessons on phones and tablets keep working as usual."
        action={
          <Button variant="quiet" size="sm">
            See the times
          </Button>
        }
      />
    </Stack>
  ),
};
