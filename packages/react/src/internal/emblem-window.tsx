import { useEffect, useId, useState } from 'react';
import { loadCityView, svgToUrl, type CityName, type ImageUrl } from '@ds/art';
import { emblemShape, segmentTransform } from '@ds/brand';
import { windowSegments, type WindowSegment } from '@ds/core';
import { SegmentShape } from './emblem.tsx';

/** Pencere: taban düz renk, parçalarda bir günün dört şehri. CityWindow'un amblemi ve ekranın dev izi aynı çizimdir. */
export function EmblemWindow({ city }: { city: CityName }) {
  return (
    <svg className="ds-emblem ds-emblem-window" viewBox={emblemShape.viewBox} data-flat aria-hidden="true" focusable="false">
      {emblemShape.base && <path className="ds-emblem-window__base" d={emblemShape.base} />}
      {windowSegments(city).map((segment) => (
        <SegmentView key={segment.city} {...segment} />
      ))}
    </svg>
  );
}

function SegmentView({ city, segment, frame, view, isOwn }: WindowSegment) {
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
  const turn = segmentTransform(segment);
  return (
    <g className="ds-emblem-window__segment" data-own={isOwn || undefined}>
      <SegmentShape className="ds-emblem-window__frame" segment={frame} transform={segmentTransform(frame)} />
      <SegmentShape className="ds-emblem-window__wait" segment={segment} transform={turn} />
      <clipPath id={clip}>
        <SegmentShape segment={segment} transform={turn} />
      </clipPath>
      {art?.city === city && <image className="ds-emblem-window__city" href={art.url} {...view} preserveAspectRatio="none" clipPath={`url(#${clip})`} />}
    </g>
  );
}
