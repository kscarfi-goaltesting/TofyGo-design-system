import { useId } from 'react';
import { pawShape, type CityName } from '@tofygo/art';
import { cityViewSources } from '@tofygo/art/native';
import { windowHeight, windowToes, windowWidth } from '@tofygo/core';
import Svg, { ClipPath, Defs, Ellipse, Image as SvgImage, Path } from 'react-native-svg';
import { useTokens } from '../TofyProvider/context.ts';

/** Pencere: yastık düz renk, parmaklarda bir günün dört şehri. CityWindow'un patisi ve ekranın dev izi aynı çizimdir. */
export function PawWindow({ city, width, pad }: { city: CityName; width: number; pad: string }) {
  const token = useTokens().cityWindow;
  // Çizim içindeki kimlik sayfada tek olmalı; `:` adreste geçersizdir.
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const toes = windowToes(city);
  return (
    <Svg width={width} height={(width * windowHeight) / windowWidth} viewBox={pawShape.viewBox}>
      <Defs>
        {toes.map(({ toe, rx, ry }, index) => (
          <ClipPath key={index} id={`${id}-${index}`}>
            <Ellipse cx={toe.cx} cy={toe.cy} rx={rx} ry={ry} transform={`rotate(${toe.rotate} ${toe.cx} ${toe.cy})`} />
          </ClipPath>
        ))}
      </Defs>
      <Path d={pawShape.pad} fill={pad} />
      {toes.map(({ toe, rx, ry, frame }, index) => (
        <Ellipse key={index} cx={toe.cx} cy={toe.cy} rx={rx + frame} ry={ry + frame} fill={token.frame} transform={`rotate(${toe.rotate} ${toe.cx} ${toe.cy})`} />
      ))}
      {toes.map(({ city: shown, view }, index) => (
        <SvgImage key={index} href={cityViewSources[shown] as never} {...view} preserveAspectRatio="none" clipPath={`url(#${id}-${index})`} />
      ))}
    </Svg>
  );
}
