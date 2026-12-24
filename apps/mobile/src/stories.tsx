import type { ComponentType } from 'react';
import { composeStories } from 'storybook/internal/preview-api';

/** Hikâyeler ortak klasörden gelir, kopyalanmaz. Yalnızca web'de olan bileşenin hikâyesi alınmaz. */
export const files = require.context('../../docs/src', true, /(?<!\.web)\.stories\.tsx$/);

export interface StoryParameters {
  audience?: 'child' | 'adult';
  /** Kenar boşluğu olmadan, ekranı kaplayarak çizilir. */
  bleed?: boolean;
  /** Örnek ekranın adı. Güvenli payı da kaydırması da kendindedir. */
  screen?: string;
}
export type Story = ComponentType & { id: string; parameters: StoryParameters };

/** Listeden seçilen hikâyeyi çizer. */
export const Shown = ({ story: Story }: { story: Story }) => <Story />;

/** Hikâye kendi `render`'ını vermediyse bileşen, örnek prop'larıyla çizilir. */
const render = (args: object, { component: Component }: { component?: ComponentType }) => Component && <Component {...args} />;

/** Bütün hikâyeler, web'deki kimlikleriyle. Açılamayan dosya öbürlerini durdurmaz: `onBroken` ile bildirilir. */
export function loadStories(onBroken: (file: string, error: unknown) => void): Map<string, Story> {
  const found = files.keys().flatMap((file) => {
    try {
      return Object.values(composeStories(files(file), { render }) as Record<string, Story>);
    } catch (error) {
      onBroken(file, error);
      return [];
    }
  });
  return new Map(found.map((story) => [story.id, story]));
}
