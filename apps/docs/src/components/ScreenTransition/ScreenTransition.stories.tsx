import { useState } from 'react';
import { Button, CharacterStage, Heading, QuestionHeader, ScreenTransition, SkillProgress, Stack, Stamp, Surface, Text, type ScreenTransitionProps } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const questions = ['Where is the red bus?', 'What does Mia buy?', 'Who is at the station?'];

function Questions(props: Partial<ScreenTransitionProps>) {
  const [{ at, direction }, setPlace] = useState<{ at: number; direction: 'forward' | 'back' }>({ at: 0, direction: 'forward' });
  const go = (by: 1 | -1) => setPlace({ at: at + by, direction: by > 0 ? 'forward' : 'back' });
  return (
    <ScreenTransition {...props} screenKey={String(at)} direction={direction}>
      <Surface tone={at % 2 ? 'record' : 'page'} fill>
        <Stack gap="lg" align="stretch">
          <QuestionHeader position={{ value: at + 1, total: 3 }}>{questions[at]!}</QuestionHeader>
          <Stack direction="horizontal" gap="sm" wrap>
            <Button variant="secondary" disabled={at === 0} onPress={() => go(-1)}>
              Back
            </Button>
            <Button disabled={at === 2} onPress={() => go(1)}>
              Next
            </Button>
          </Stack>
        </Stack>
      </Surface>
    </ScreenTransition>
  );
}

const names = { london: 'London', istanbul: 'Istanbul' } as const;

function Cities() {
  const [city, setCity] = useState<keyof typeof names>('london');
  return (
    <ScreenTransition screenKey={city} kind="city">
      <Surface tone={city === 'london' ? 'page' : 'notice'} fill>
        <Stack gap="lg" align="center">
          <Heading level={1} lang="en">
            {names[city]}
          </Heading>
          <Stamp city={city} size="lg" />
          <Button onPress={() => setCity(city === 'london' ? 'istanbul' : 'london')}>Next city</Button>
        </Stack>
      </Surface>
    </ScreenTransition>
  );
}

function Opening() {
  const [isOpen, setOpen] = useState(false);
  return (
    <ScreenTransition screenKey={isOpen ? 'first' : 'cover'} kind={isOpen ? 'cover' : 'page'} direction={isOpen ? 'forward' : 'back'}>
      <Surface tone={isOpen ? 'record' : 'welcome'} fill>
        <Stack gap="lg" align="center">
          <Heading level={1}>{isOpen ? 'Where first?' : 'Hello!'}</Heading>
          {!isOpen && <CharacterStage pose="welcome" size="lg" alt="" />}
          <Button onPress={() => setOpen(!isOpen)}>{isOpen ? 'Back' : 'Open it'}</Button>
        </Stack>
      </Surface>
    </ScreenTransition>
  );
}

function Closing() {
  const [isDone, setDone] = useState(false);
  return (
    <ScreenTransition screenKey={isDone ? 'done' : 'today'} kind={isDone ? 'night' : 'page'} direction={isDone ? 'forward' : 'back'}>
      <Surface tone={isDone ? 'finale' : 'record'} fill>
        <Stack gap="lg" align="center">
          <Heading level={1}>{isDone ? 'That’s all for today!' : 'Today in London'}</Heading>
          {!isDone && <SkillProgress skills={{ reading: true, listening: true, speaking: true }} size="lg" />}
          <Button onPress={() => setDone(!isDone)}>{isDone ? 'Back' : 'Finish the day'}</Button>
        </Stack>
      </Surface>
    </ScreenTransition>
  );
}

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
  parameters: { bleed: true },
} satisfies Meta<typeof ScreenTransition>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Çocuk her soruda geçişi böyle görür: iki sayfa yan yana. */
export const Overview: Story = { render: () => <Questions /> };
/** İleri ve geri: sayfa gidilen yöne kayar. */
export const Default: Story = { render: ({ children: _children, ...args }) => <Questions {...args} /> };
/** Yeni şehre geçerken dar ekranda Tofy yürür. Geniş ekranda sayfa kayar. */
export const City: Story = { render: () => <Cities /> };
/** Uygulamanın kapağı: pasaport Tofy'nin elinden kalkar, büyür ve açılır. */
export const Cover: Story = { render: () => <Opening /> };
/** Gün biter: gece günün izinden büyür, veda üstünde belirir. */
export const Night: Story = { render: () => <Closing /> };
