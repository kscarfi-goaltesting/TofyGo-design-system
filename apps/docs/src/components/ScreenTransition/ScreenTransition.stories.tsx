import { useState, type ComponentProps, type ReactNode } from 'react';
import { AspectRatio, Button, CharacterStage, Grid, Heading, QuestionHeader, SafeAreaScreen, ScreenTransition, SkillProgress, Stack, Stamp, Surface, Text, type SurfaceTone } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

interface PageProps { small?: boolean; tone: SurfaceTone; title: ReactNode; action: ReactNode; children?: ReactNode }

/** Başlık üstte, buton altta. Aradaki yer çizimindir. */
function Page({ tone, title, small, action, children }: PageProps) {
  const parts = (
    <Stack grow justify="between" gap={small ? 'sm' : 'lg'}>
      {typeof title === 'string' ? (
        <Heading level={small ? 3 : 1} align="center">
          {title}
        </Heading>
      ) : (
        title
      )}
      {children}
      {action}
    </Stack>
  );
  return small ? (
    <Surface tone={tone} padding="md" rounded fill>
      <AspectRatio ratio="1:1">{parts}</AspectRatio>
    </Surface>
  ) : (
    <SafeAreaScreen tone={tone} scroll>
      {parts}
    </SafeAreaScreen>
  );
}

/** `small`: dört geçiş yan yana dururken ekran küçük bir karedir. Kalanı geçişin kendisinindir. */
type SceneProps = Pick<PageProps, 'small'> & Omit<ComponentProps<typeof ScreenTransition>, 'screenKey' | 'kind' | 'direction' | 'children'>;

const questions = ['Where is the red bus?', 'What does Mia buy?', 'Who is at the station?'];

function Questions({ small, ...own }: SceneProps) {
  const [{ at, direction }, setPlace] = useState<{ at: number; direction: 'forward' | 'back' }>({ at: 0, direction: 'forward' });
  const go = (by: 1 | -1) => setPlace({ at: at + by, direction: by > 0 ? 'forward' : 'back' });
  return (
    <ScreenTransition {...own} screenKey={String(at)} direction={direction}>
      <Page
        small={small}
        tone={at % 2 ? 'record' : 'calm'}
        title={<QuestionHeader position={{ value: at + 1, total: 3 }}>{questions[at]!}</QuestionHeader>}
        action={
          <Stack direction="horizontal" justify="center" gap="sm">
            <Button variant="secondary" disabled={at === 0} onPress={() => go(-1)}>
              Back
            </Button>
            <Button disabled={at === 2} onPress={() => go(1)}>
              Next
            </Button>
          </Stack>
        }
      />
    </ScreenTransition>
  );
}

const names = { london: 'London', istanbul: 'Istanbul' } as const;

function Cities({ small, ...own }: SceneProps) {
  const [city, setCity] = useState<keyof typeof names>('london');
  return (
    <ScreenTransition {...own} screenKey={city} kind="city">
      <Page small={small} tone={city === 'london' ? 'record' : 'notice'} title={names[city]} action={<Button fullWidth onPress={() => setCity(city === 'london' ? 'istanbul' : 'london')}>Next city</Button>}>
        <Stack align="center">
          <Stamp city={city} size={small ? 'md' : 'xl'} />
        </Stack>
      </Page>
    </ScreenTransition>
  );
}

function Opening({ small, ...own }: SceneProps) {
  const [isOpen, setOpen] = useState(false);
  return (
    <ScreenTransition {...own} screenKey={isOpen ? 'first' : 'cover'} kind={isOpen ? 'cover' : 'page'} direction={isOpen ? 'forward' : 'back'}>
      <Page
        small={small}
        tone={isOpen ? 'record' : 'welcome'}
        title={isOpen ? 'Where first?' : 'Hello!'}
        action={
          // Karakter butonun kenarına basar.
          <Stack gap="none" grow={!isOpen}>
            {!isOpen && <CharacterStage pose="welcome" size="fill" alt="" />}
            <Button fullWidth onPress={() => setOpen(!isOpen)}>{isOpen ? 'Back' : 'Open it'}</Button>
          </Stack>
        }
      >
        {isOpen && (
          <Stack align="center">
            <Stamp city="istanbul" size={small ? 'md' : 'xl'} />
          </Stack>
        )}
      </Page>
    </ScreenTransition>
  );
}

function Closing({ small, ...own }: SceneProps) {
  const [isDone, setDone] = useState(false);
  return (
    <ScreenTransition {...own} screenKey={isDone ? 'done' : 'today'} kind={isDone ? 'night' : 'page'} direction={isDone ? 'forward' : 'back'}>
      <Page small={small} tone={isDone ? 'finale' : 'record'} title={isDone ? 'That’s all for today!' : 'Today in London'} action={<Button fullWidth onPress={() => setDone(!isDone)}>{isDone ? 'Back' : 'Finish the day'}</Button>}>
        {isDone ? (
          <Text align="center">Your steps stay on the map.</Text>
        ) : (
          <Stack align="center">
            <SkillProgress skills={{ reading: true, listening: true, speaking: true }} size={small ? 'md' : 'xl'} />
          </Stack>
        )}
      </Page>
    </ScreenTransition>
  );
}

const scenes = { page: Questions, city: Cities, cover: Opening, night: Closing };
/** Önce yol, sonra günün başı ve sonu. İkişer durunca biri alt satırda tek kalmaz. */
const pairs = [['page', 'city'], ['cover', 'night']] as const;

const meta = {
  id: 'screen-transition',
  title: 'Bileşenler/Tofy/ScreenTransition',
  component: ScreenTransition,
  args: {
    screenKey: 'one',
    children: (
      <Surface fill>
        <Heading level={1}>London</Heading>
        <Text>Four tasks are here.</Text>
      </Surface>
    ),
  },
  parameters: { bleed: true, width: 390 },
} satisfies Meta<typeof ScreenTransition>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Dört geçiş yan yana. Her biri kendi butonuyla oynar. */
export const Overview: Story = {
  parameters: { bleed: false, width: undefined },
  render: () => (
    <Grid itemWidth="lg" maxColumns={2}>
      {pairs.map((pair) => (
        <Grid key={pair[0]} itemWidth="md" maxColumns={2}>
          {pair.map((kind) => {
            const Scene = scenes[kind];
            return (
              <Stack key={kind} gap="xs">
                <Text size="label">{kind}</Text>
                <AspectRatio ratio="1:1">
                  <Scene small />
                </AspectRatio>
              </Stack>
            );
          })}
        </Grid>
      ))}
    </Grid>
  ),
};
/** İleri ve geri: sayfa gidilen yöne kayar. `kind` öbür geçişleri açar. */
export const Default: Story = {
  args: { kind: 'page' },
  parameters: { controls: { include: ['kind'] } },
  render: ({ kind = 'page', screenKey: _screenKey, direction: _direction, children: _children, ...own }) => {
    const Scene = scenes[kind];
    return <Scene key={kind} {...own} />;
  },
};
/** Yeni şehre geçerken dar ekranda Tofy yürür. Geniş ekranda sayfa kayar. */
export const City: Story = { render: () => <Cities /> };
/** Uygulamanın kapağı: pasaport Tofy'nin elinden kalkar, büyür ve açılır. */
export const Cover: Story = { render: () => <Opening /> };
/** Gün biter: gece günün izinden büyür, veda üstünde belirir. */
export const Night: Story = { render: () => <Closing /> };
