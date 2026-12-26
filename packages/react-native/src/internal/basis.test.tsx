import { getTokens } from '@ds/tokens/native';
import { StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { Banner } from '../Banner/Banner.tsx';
import { Card } from '../Card/Card.tsx';
import { CityWindow } from '../CityWindow/CityWindow.tsx';
import { DescriptionList } from '../DescriptionList/DescriptionList.tsx';
import { JourneyMap } from '../JourneyMap/JourneyMap.tsx';
import { ReportCard } from '../ReportCard/ReportCard.tsx';
import { SoundSettings } from '../SoundSettings/SoundSettings.tsx';
import { Stack } from '../Stack/Stack.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { Timeline } from '../Timeline/Timeline.tsx';

const { card, banner, cityWindow, reportCard, size } = getTokens();
const narrow = size.content.narrow;
/** Web'de `contain-intrinsic-inline-size` alan kaplar ve istedikleri genişlik. */
const parts = [
  ['Card', card.basis + 2 * card.padding.lg, <Card testID="part">{null}</Card>],
  ['ReportCard', card.basis + 2 * reportCard.padding.md, <ReportCard testID="part" title="Speaking" nextStep="Next lesson: listening." />],
  ['Surface', narrow, <Surface testID="part">{null}</Surface>],
  ['Banner', banner.basis, <Banner testID="part" title="New" />],
  ['DescriptionList', narrow, <DescriptionList testID="part" items={[{ id: 'a', term: 'City', description: 'Rio' }]} />],
  ['Timeline', narrow, <Timeline testID="part" label="This week" entries={[]} empty="The first lesson will show here." />],
  ['SoundSettings', narrow, <SoundSettings testID="part" />],
  ['JourneyMap', narrow, <JourneyMap testID="part" label="Trip" stops={[{ id: 'a', name: 'Rio' }, { id: 'b', name: 'Tokyo' }]} current="a" />],
] as const;

describe('dizideki kabın genişliği', () => {
  it.each(parts)('%s yan yana dizide yazısı kadar değil, web\'deki tabanı kadar yer ister', async (_name, basis, part) => {
    const styleIn = async (direction: 'horizontal' | 'vertical') => {
      const { getByTestId, unmount } = await render(<Stack direction={direction}>{part}</Stack>);
      const { width, maxWidth, flexShrink } = StyleSheet.flatten(getByTestId('part').props.style);
      await unmount();
      return { width, maxWidth, flexShrink };
    };
    expect(await styleIn('horizontal')).toEqual({ width: basis, maxWidth: '100%', flexShrink: 99999 });
    expect((await styleIn('vertical')).width).toBeUndefined();
  });

  it('CityWindow yazının yanında daralır, yazıya yer bırakır', async () => {
    const { getByTestId } = await render(
      <Stack direction="horizontal">
        <CityWindow testID="part" city="tokyo" label="Open Tokyo" size="xl" onEnter={() => {}} />
      </Stack>,
    );
    expect(StyleSheet.flatten(getByTestId('part').props.style)).toMatchObject({ width: cityWindow.width.xl, maxWidth: '100%', flexShrink: 99999, minWidth: 0 });
  });
});
