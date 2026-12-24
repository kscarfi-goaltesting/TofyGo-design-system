import '@storybook/react-native/polyfills';
import { start } from '@storybook/react-native';
import * as native from '@storybook/react-native/preview';
import { kebab } from '../../docs/src/kebab.ts';
import { Stage } from './Stage.tsx';
import { files, type StoryParameters } from './stories.tsx';

/**
 * Cihazdaki Storybook listeyi başlıktan kurar, deposu ise `meta.id` alanını okur; ikisi ayrışınca hikâye bulunmaz.
 * Bu yüzden kimlik burada bırakılır, ikisi de başlığı kullanır.
 */
const listed = Object.assign(
  (file: string) => {
    const { default: { id, ...meta }, ...stories } = files(file);
    return { ...stories, default: meta };
  },
  { keys: files.keys },
);

const preview = {
  // Üst payı sahne bırakır, Storybook ikinci kez eklemesin.
  parameters: { layout: 'fullscreen', noSafeArea: true },
  decorators: [
    (Story: () => React.ReactNode, { title, parameters }: { title: string; parameters: StoryParameters }) => (
      <Stage id={kebab(title.split('/').at(-1)!)} theme="auto" parameters={parameters}>
        <Story />
      </Stage>
    ),
  ],
};

const view = start({
  annotations: [preview, native],
  storyEntries: [{ titlePrefix: '', directory: '.', files: '**/*.stories.tsx', importPathMatcher: /^\.\/.+\.stories\.tsx$/, req: listed }],
});

/** Gezilebilen hikâye listesi: geliştirici telefonda bunu açar. */
export const Storybook = view.getStorybookUI({ shouldPersistSelection: false });
