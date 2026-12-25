import { useId } from 'react';
import type { CityName } from '@ds/art';
import { cityViewSources } from '@ds/art/native';
import { emblemShape } from '@ds/brand';
import { windowHeight, windowSegments, windowWidth } from '@ds/core';
import Svg, { ClipPath, Defs, Image as SvgImage, Path } from 'react-native-svg';
import { useTokens } from '../AppProvider/context.ts';
import { SegmentShape } from './emblem.tsx';

/** Pencere: gövde düz renk, parçalarda bir günün dört şehri. CityWindow'un amblemi ve ekranın dev izi aynı çizimdir. */
export function EmblemWindow({ city, width, base }: { city: CityName; width: number; base: string }) {
  const token = useTokens().cityWindow;
  // Çizim içindeki kimlik sayfada tek olmalı; `:` adreste geçersizdir.
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const segments = windowSegments(city);
  return (
    <Svg width={width} height={(width * windowHeight) / windowWidth} viewBox={emblemShape.viewBox}>
      <Defs>
        {segments.map(({ segment }, index) => (
          <ClipPath key={index} id={`${id}-${index}`}>
            <SegmentShape segment={segment} />
          </ClipPath>
        ))}
      </Defs>
      {emblemShape.base && <Path d={emblemShape.base} fill={base} />}
      {segments.map(({ frame }, index) => (
        <SegmentShape key={index} segment={frame} fill={token.frame} />
      ))}
      {segments.map(({ city: shown, view }, index) => (
        <SvgImage key={index} href={cityViewSources[shown] as never} {...view} preserveAspectRatio="none" clipPath={`url(#${id}-${index})`} />
      ))}
    </Svg>
  );
}
