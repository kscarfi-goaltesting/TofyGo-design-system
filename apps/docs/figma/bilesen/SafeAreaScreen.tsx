import { screenWidths, surfaceEmblems, surfaceTones } from '@ds/core';
import { SafeAreaScreen, type SafeAreaScreenProps } from '@ds/react';
import { spec } from '../spec.ts';

export default spec({
  axes: { tone: surfaceTones, emblem: surfaceEmblems, width: screenWidths },
  slots: { banner: { height: 64, optional: true }, children: { height: 200 }, footer: { height: 88, optional: true } },
  width: { narrow: 390, wide: 1400 },
  only: ({ width, kap }) => width === 'default' || kap === 'wide',
  height: () => 844,
  slotIn: { banner: '.ds-safe-area-screen__banner', children: '.ds-safe-area-screen__content', footer: '.ds-safe-area-screen__footer' },
  draw: (props, slot) => (
    <SafeAreaScreen {...(props as Pick<SafeAreaScreenProps, 'tone'>)} banner={slot('banner')} footer={slot('footer')}>
      {slot('children')}
    </SafeAreaScreen>
  ),
});
