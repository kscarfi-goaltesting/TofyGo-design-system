import { useEffect, useId, useState } from 'react';
import { loadCityView, pawShape, svgToUrl, type CityName, type ImageUrl } from '@tofygo/art';
import { windowToes, type WindowToe } from '@tofygo/core';

/** Pencere: yastık düz renk, parmaklarda bir günün dört şehri. CityWindow'un patisi ve ekranın dev izi aynı çizimdir. */
export function PawWindow({ city }: { city: CityName }) {
  return (
    <svg className="tg-paw tg-paw-window" viewBox={pawShape.viewBox} data-flat aria-hidden="true" focusable="false">
      <path className="tg-paw-window__pad" d={pawShape.pad} />
      {windowToes(city).map((toe) => (
        <ToeView key={toe.toe.cx} {...toe} />
      ))}
    </svg>
  );
}

function ToeView({ city, toe, rx, ry, frame, view, isOwn }: WindowToe) {
  const clip = useId();
  const [art, setArt] = useState<{ city: CityName; url: ImageUrl } | null>(null);
  useEffect(() => {
    let live = true;
    void loadCityView(city).then((svg) => {
      if (live) setArt({ city, url: svgToUrl(svg) });
    });
    return () => {
      live = false;
    };
  }, [city]);
  const turn = `rotate(${toe.rotate} ${toe.cx} ${toe.cy})`;
  return (
    <g className="tg-paw-window__toe" data-own={isOwn || undefined}>
      <ellipse className="tg-paw-window__frame" cx={toe.cx} cy={toe.cy} rx={rx + frame} ry={ry + frame} transform={turn} />
      <ellipse className="tg-paw-window__wait" cx={toe.cx} cy={toe.cy} rx={rx} ry={ry} transform={turn} />
      <clipPath id={clip}>
        <ellipse cx={toe.cx} cy={toe.cy} rx={rx} ry={ry} transform={turn} />
      </clipPath>
      {art?.city === city && <image className="tg-paw-window__city" href={art.url} {...view} preserveAspectRatio="none" clipPath={`url(#${clip})`} />}
    </g>
  );
}
