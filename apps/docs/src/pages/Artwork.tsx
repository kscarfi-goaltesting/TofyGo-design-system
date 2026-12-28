import { useState } from 'react';
import { cities, cityNames, logoNames, lockupNames, neighbourNames, sceneNames, wordNames } from '@ds/art';
import { DownloadIcon, PaintBrushIcon } from '@ds/icons';
import { Icon } from '@ds/react';
import { CopyTile, List, PageRules } from '../doc/kit.tsx';
import { Hero, Page, Section } from '../doc/layout.tsx';
import { Snippet } from '../doc/motion.tsx';
import { Live } from '../doc/story.tsx';
import { plainCode } from '../doc/tables.tsx';

function Grid({ folder, names, load, wide }: { folder: string; names: readonly string[]; load: string; wide?: boolean }) {
  return (
    <ul className="doc-art" data-wide={wide || undefined}>
      {names.map((name) => (
        <li key={name}>
          <CopyTile text={`${load}('${name}')`} label={`${load}('${name}')`} className="doc-art__tile">
            <img src={`./cizim/${folder}/${name}.svg`} alt={name} loading="lazy" />
          </CopyTile>
          <a className="doc-art__name" href={`./cizim/${folder}/${name}.svg`} download>
            {name} <Icon icon={DownloadIcon} tone="soft" label="indir" />
          </a>
        </li>
      ))}
    </ul>
  );
}

function CityPicker() {
  const [city, setCity] = useState<(typeof cityNames)[number]>('istanbul');
  return (
    <div className="doc-city">
      <figure className="doc-city__scene">
        <img src={`./cizim/scene/${city}.svg`} alt={`${cities[city].nameTr} şehir sahnesi`} />
        <img className="doc-city__stamp" src={`./cizim/stamp/${city}.svg`} alt="" key={city} />
      </figure>
      <div className="doc-switchrow" role="group" aria-label="Şehirler">
        {cityNames.map((name) => (
          <button key={name} type="button" className="doc-pick" aria-pressed={name === city} onClick={() => setCity(name)}>
            {cities[name].nameTr}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ArtworkPage() {
  return (
    <Page
      hero={
        <Hero tone="play" group="Temeller" title="Çizimler" icon={PaintBrushIcon}>
          <p>Sekiz şehir, yirmi dört kelime, sekiz komşu. Hepsi aynı elden.</p>
        </Hero>
      }
    >
      <Section id="sehir" title="Şehirler" lead="Her şehrin bir sahnesi, bir damgası ve patiden görünen bir kesiti var.">
        <CityPicker />
      </Section>
      <Section id="damga" title="Damgalar" lead="Dokunun, kodu kopyalansın. Adına dokunursanız SVG iner.">
        <Grid folder="stamp" names={cityNames} load="loadStamp" />
      </Section>
      <Section id="kelime" title="Kelime çizimleri">
        <Grid folder="word" names={wordNames} load="loadWord" />
      </Section>
      <Section id="komsu" title="Komşular">
        <Grid folder="neighbour" names={neighbourNames} load="loadNeighbour" />
      </Section>
      <Section id="sahne" title="Sahneler">
        <Grid folder="scene" names={sceneNames} load="loadScene" wide />
      </Section>
      <Section id="logo" title="Logo" lead="Logo dosyasından gelir. Hangi zeminde hangisinin duracağını `Logo` bileşeni seçer.">
        <div className="doc-pair">
          {(['light', 'dark'] as const).map((theme) => (
            <Live key={theme} theme={theme}>
              <ul className="doc-logos">
                {logoNames
                  .filter((name) => (theme === 'dark') === ['on-dark', 'mono-light'].includes(name))
                  .map((name) => (
                    <li key={name}>
                      <img src={`./cizim/logo/${name}.svg`} alt={`TofyGo logosu, ${name}`} />
                    </li>
                  ))}
                {lockupNames
                  .filter((name) => name !== 'app-icon' && (theme === 'dark') === name.endsWith('on-dark'))
                  .map((name) => (
                    <li key={name}>
                      <img src={`./cizim/lockup/${name}.svg`} alt={`TofyGo simgeli logosu, ${name}`} />
                    </li>
                  ))}
              </ul>
            </Live>
          ))}
        </div>
      </Section>
      <Section id="kod" title="Kod" lead="Hiçbir çizim ilk yüklemeye girmez. İstenen çizim ayrı parça olarak iner.">
        <div className="doc-pair">
          <Snippet title="React" text={`import { loadStamp, svgToUrl } from '@ds/art';\n\nconst url = svgToUrl(await loadStamp('istanbul'));`} />
          <Snippet title="React Native" text={`import { stampSources } from '@ds/art/native';\n\n<Image source={stampSources.istanbul} />`} />
        </div>
      </Section>
      <Section id="kurallar" title="Kurallar">
        <PageRules
          rules={[
            {
              do: 'Damga hafif eğik, kendi renginde.',
              dont: 'Damgaya renk ve gölge eklenmiş.',
              why: 'Bütün damgalar aynı mürekkepten çıkmış gibi durmalı.',
              good: <img className="doc-stamp-good" src="./cizim/stamp/london.svg" alt="London stamp" width={150} height={150} />,
              bad: <img className="doc-stamp-bad" src="./cizim/stamp/london.svg" alt="London stamp, recolored" width={150} height={150} />,
            },
          ]}
        />
        <List
          items={['Çizim yeniden çizilmez, rengi ve oranı değişmez.', 'Konturlu, gölgeli ya da gradyanlı çizim eklenmez.', 'Yeni çizim marka kitinden gelir, `brands/tofygo/pictures` klasörüne konur.', 'Şehirler ülkeye göre ayrılmaz, sayısı yazılmaz.'].map((text) => plainCode(text))}
        />
      </Section>
    </Page>
  );
}
