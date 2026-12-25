import { brand } from '@ds/brand';
import { controlShapes, type ControlShape } from '@ds/core';
import { LiveView, type LiveStory } from './story.tsx';

const about: Record<ControlShape, string> = {
  rounded: 'Köşe markanın kendi ölçeğindendir.',
  pill: 'Köşe tek satırlık boyun yarısıdır. İki yana boyun sekizde biri kadar pay eklenir.',
};

/** Kontrolün iki biçimi yan yana. */
export function ShapePair({ story, audience }: { story: LiveStory; audience: 'child' | 'adult' }) {
  return (
    <div className="doc-states">
      <h3 className="doc-h3">Biçim</h3>
      <p>
        Varsayılanını marka seçer. <code>brand.json</code> içindeki tek değer butonu, alanı ve sekmeyi birlikte değiştirir. Bir grupta iki biçim karışmaz.
      </p>
      <ul className="doc-states__row doc-shapes" data-size={story.small ? 'pair' : 'wide'}>
        {controlShapes.map((shape) => (
          <li key={shape} className="doc-state">
            <div className="doc-state__view" inert>
              <LiveView story={story} args={{ shape }} audience={audience} />
            </div>
            <p className="doc-state__about">
              <b>
                <code>{shape}</code>
                {shape === brand.shape && ', varsayılan'}
              </b>
              {about[shape]}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
