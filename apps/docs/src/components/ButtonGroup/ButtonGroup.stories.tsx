import { controlSizes } from '@ds/core';
import { ChevronDownIcon, DownloadIcon, MailIcon, MinusIcon, PlusIcon, PrinterIcon, SlowIcon, SubtitlesIcon, TranslateIcon, ZoomInIcon, ZoomOutIcon } from '@ds/icons';
import { Button, ButtonGroup, DropdownMenu, IconButton, Stack, ToggleButton } from '@ds/ui';
import { AdultOnly } from '../../adult-only.tsx';
import { inPill } from '../../pill.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const textSize = [
  <Button key="smaller" variant="secondary" icon={MinusIcon}>
    Smaller
  </Button>,
  <Button key="bigger" variant="secondary" icon={PlusIcon}>
    Bigger
  </Button>,
];

/** 320 px'lik telefonda da yan yana duran en yalın hâl. */
const plain = [
  <Button key="smaller" variant="secondary">
    Smaller
  </Button>,
  <Button key="bigger" variant="secondary">
    Bigger
  </Button>,
];

const reading = [
  <ToggleButton key="captions" icon={SubtitlesIcon} defaultSelected>
    Captions
  </ToggleButton>,
  <ToggleButton key="slow" icon={SlowIcon}>
    Slow
  </ToggleButton>,
];

const zoom = [
  <IconButton key="out" variant="secondary" icon={ZoomOutIcon} label="Make the map smaller" />,
  <IconButton key="in" variant="secondary" icon={ZoomInIcon} label="Make the map bigger" />,
];

const meta = {
  id: 'button-group',
  title: 'Bileşenler/Eylem/ButtonGroup',
  component: ButtonGroup,
  args: { label: 'Text size', children: plain },
  parameters: { center: true, audit: { ignore: ['gap'], why: 'Bitişik grup tek parça bir kontroldür, araları bilerek 2 px. Her butonun kendi 48 px alanı tamdır' } },
} satisfies Meta<typeof ButtonGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Araları açık butonlar. Sığmayan alt satıra iner. */
export const Spaced: Story = {
  parameters: { audit: undefined },
  render: () => (
    <Stack gap="md">
      {controlSizes.filter((size) => size !== 'xs').map((size) => (
        <ButtonGroup key={size} label={`Text size, ${size}`} layout="spaced" size={size}>
          {textSize}
        </ButtonGroup>
      ))}
    </Stack>
  ),
};
export const Vertical: Story = { args: { orientation: 'vertical', children: textSize } };
/** Her buton kendi başına açılır. */
export const Selected: Story = { args: { label: 'Reading help', children: reading } };
/** Kapalı buton yerini bırakmaz, grubun biçimi bozulmaz. */
export const Disabled: Story = {
  args: {
    children: [
      <Button key="smaller" variant="secondary" icon={MinusIcon} disabled>
        Smaller
      </Button>,
      <Button key="bigger" variant="secondary" icon={PlusIcon}>
        Bigger
      </Button>,
    ],
  },
};
export const Icons: Story = { args: { label: 'Map', children: zoom } };
/** İş yazıyla durur, benzerleri okun açtığı menüdedir. */
export const WithMenu: Story = {
  args: {
    label: 'Print the report',
    children: [
      <Button key="print" variant="secondary" icon={PrinterIcon}>
        Print
      </Button>,
      <DropdownMenu
        key="more"
        label="More ways"
        trigger={<IconButton variant="secondary" icon={ChevronDownIcon} label="More ways to share the report" />}
        items={[
          { id: 'download', label: 'Download', icon: DownloadIcon, onPress: () => {} },
          { id: 'mail', label: 'Send by email', icon: MailIcon, onPress: () => {} },
        ]}
      />,
    ],
  },
  parameters: { audience: 'adult' },
};
export const FullWidth: Story = { args: { fullWidth: true, children: textSize } };
/** Satıra sığmayan bitişik grup bir bütün olarak alt alta iner. */
export const Narrow: Story = {
  args: {
    label: 'Report',
    children: [
      <Button key="print" variant="secondary" icon={PrinterIcon}>
        Print the report
      </Button>,
      <Button key="download" variant="secondary" icon={DownloadIcon}>
        Download the report
      </Button>,
      <Button key="mail" variant="secondary" icon={MailIcon}>
        Send the report by email
      </Button>,
    ],
  },
  parameters: { audience: 'adult' },
};

/** Boylar, iki düzen, buton çeşitleri, kapalı buton, dikey ve eşit enli grup. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      <Stack gap="sm">
        {controlSizes.filter((size) => size !== 'xs').map((size) => (
          <ButtonGroup key={size} label={`Text size, ${size}`} size={size}>
            {textSize}
          </ButtonGroup>
        ))}
      </Stack>
      <Stack direction="horizontal" gap="md" wrap>
        <ButtonGroup label="Reading help" size="md">
          {reading}
          <ToggleButton icon={TranslateIcon}>Meaning</ToggleButton>
        </ButtonGroup>
        <ButtonGroup label="Map" size="md">
          {zoom}
        </ButtonGroup>
        <ButtonGroup label="Pages" size="md">
          <Button variant="quiet">Back</Button>
          <Button variant="quiet" disabled>
            Next
          </Button>
        </ButtonGroup>
      </Stack>
      <ButtonGroup label="Story" layout="spaced">
        <Button>Read</Button>
        <Button variant="secondary">Listen</Button>
      </ButtonGroup>
      <ButtonGroup label="Story, one below the other" orientation="vertical" size="md">
        <Button variant="secondary">Read</Button>
        <Button variant="secondary">Listen again</Button>
        <Button variant="secondary">Say it</Button>
      </ButtonGroup>
      <ButtonGroup label="Text size, full width" fullWidth>
        {textSize}
      </ButtonGroup>
      <AdultOnly>
        <ButtonGroup label="Text size, xs" size="xs">
          {textSize}
        </ButtonGroup>
      </AdultOnly>
    </Stack>
  ),
};

/** Genel bakışın tamamı hap biçimde. */
export const Pill: Story = { ...Overview, decorators: inPill };
