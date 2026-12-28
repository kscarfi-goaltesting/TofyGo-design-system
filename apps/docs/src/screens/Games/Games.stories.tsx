import { useRef } from 'react';
import { AppProvider, type CreateAudio } from '@ds/ui';
import { silentAudio } from '../../media/demo-sound.ts';
import { demoCaptions } from '../../media/demo-video.tsx';
import { film } from '../../media/film.ts';
import { lakeVan, pictures, scenes } from '../../media/index.ts';
import type { Meta, StoryObj } from '../../story.ts';
import { FirstOpening, Games, type Opened } from './Games.tsx';

/** Örnek çalıcı ses çıkarmaz: kelime bir saniye, öykü yirmi saniye "çalar". */
const createAudio: CreateAudio = (source, emit) => silentAudio(String(source).startsWith('stories/') ? 20 : 1.2)(source, emit);
const after = (ms: number) => new Promise<Opened>((done) => setTimeout(() => done('ready'), ms));

const meta = {
  id: 'ekranlar-oyunlar',
  title: 'Ekranlar/Oyunlar',
  component: Games,
  args: {
    words: [
      { text: 'umbrella', meaning: 'It keeps you dry in the rain.', audio: 'umbrella.mp3' },
      { text: 'suitcase', meaning: 'You carry your clothes in it.', audio: 'suitcase.mp3' },
      { text: 'camera', meaning: 'You take pictures with it.', audio: 'camera.mp3' },
      { text: 'key', meaning: 'You open a door with it.', audio: 'key.mp3' },
      { text: 'map', meaning: 'It shows you the way.', audio: 'map.mp3' },
      { text: 'hat', meaning: 'You wear it on your head.', audio: 'hat.mp3' },
    ],
    hunt: {
      label: 'Find the objects',
      source: scenes.istanbul,
      alt: 'A ferry by the sea. A tea stand.',
      objects: [
        { id: 'teapot', text: 'teapot', x: 0.045, y: 0.68, width: 0.065, height: 0.14 },
        { id: 'sun', text: 'sun', x: 0.585, y: 0.075, width: 0.112, height: 0.185 },
        { id: 'chair', text: 'chair', x: 0.22, y: 0.85, width: 0.075, height: 0.12 },
        { id: 'boat', text: 'boat', x: 0.31, y: 0.32, width: 0.47, height: 0.38 },
      ],
    },
    steps: {
      label: 'Going by bus',
      frames: [
        { id: 'bus', word: 'bus', alt: 'A big car for many people', caption: 'We get on the bus.' },
        { id: 'ticket', word: 'ticket', alt: 'A small paper', caption: 'First we buy a ticket.' },
        { id: 'bench', word: 'bench', alt: 'A long seat outside', caption: 'We sit and wait.' },
      ],
      answer: ['ticket', 'bench', 'bus'],
    },
    clips: [
      {
        id: 'museum',
        title: 'The school trip',
        question: 'When does the bus leave?',
        source: 'stories/the-school-trip.mp3',
        cover: { source: pictures.museum, alt: 'Three people look at a big white statue' },
        transcript: 'Tomorrow our class goes to the museum.\nThe bus leaves at nine. It is a sunny day, so bring a hat.',
      },
      { id: 'istanbul', title: 'A morning in Istanbul', question: 'What goes across the water?', source: film, cover: { source: scenes.istanbul, alt: 'A ferry by the sea' }, captions: demoCaptions },
      {
        id: 'seal',
        title: 'The little seal',
        question: 'What does Deniz give the seal?',
        source: 'stories/the-little-seal.mp3',
        transcript: 'Deniz has a small blue boat. Every morning she sails to the island.\nOne day she hears a sound. It is a little seal, and it is hungry.\nDeniz gives it a fish. Now they sail together.',
      },
      {
        id: 'lake',
        title: 'How Lake Van was made',
        question: 'What stopped the water?',
        source: 'stories/lake-van.mp3',
        cover: { source: lakeVan[3], alt: 'A blue lake behind a mountain' },
        transcript: 'A river ran through the valley. Then the volcano woke up.\nThe rock stopped the water. The valley became a lake.',
      },
    ],
    onOpen: () => after(300),
  },
  parameters: { bleed: true, screen: 'Games' },
  decorators: [
    (Story) => (
      <AppProvider createAudio={createAudio}>
        <Story />
      </AppProvider>
    ),
  ],
} satisfies Meta<typeof Games>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** İlk açılış: amblem basar, sesler sorulur, oyunlar gelir. */
export const FirstOpen: Story = { render: (args) => <FirstOpening {...args} /> };
/** Yavaş bağlantı: oyun on iki saniyede gelir. Bu sırada geri dönülebilir. */
export const Loading: Story = { args: { game: 'memory', onOpen: () => after(12_000) } };
/** Bağlantı yok. İlk deneme sonuç vermez, "Try again" oyunu açar. */
export const Offline: Story = {
  args: { game: 'memory' },
  render: function Render(args) {
    const tries = useRef(0);
    return <Games {...args} onOpen={() => (tries.current++ ? after(1500) : Promise.resolve('offline'))} />;
  },
};
