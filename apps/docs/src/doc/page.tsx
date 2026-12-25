import bytes from '../../../../docs/boyutlar.json';
import { repository } from '../../../../docs/yayin.json';
import { Suspense, use } from 'react';
import type { SurfaceTone } from '@ds/core';
import { ArrowRightIcon, CheckCircleIcon, CloseCircleIcon } from '@ds/icons';
import { Icon } from '@ds/react';
import { DocsContext, useOf } from '@storybook/addon-docs/blocks';
import { Anatomy } from './anatomy.tsx';
import { CodeTabs } from './code.tsx';
import { kebab, useComponentData, type ComponentData } from './data.ts';
import { DocLink, Hero, Page, Section } from './layout.tsx';
import { MotionLab } from './motion.tsx';
import { Playground } from './playground.tsx';
import { useDocGlobals } from './scope.tsx';
import { ScreenPage } from './screen.tsx';
import { PhoneRule, Stage } from './stage.tsx';
import { Live, phoneStory, readStories, type LiveStory } from './story.tsx';
import { sizeTable } from './sizes.ts';
import { ShapePair } from './shape.tsx';
import { StateStrip } from './state-row.tsx';
import { plainCode, PropTables, SizesTable, TokenList } from './tables.tsx';

/** Her grubun bir rengi var: sayfa açılınca nerede olduğunuz renginden anlaşılır. */
export const groupTones: Record<string, SurfaceTone> = {
  'Yazı ve düzen': 'record',
  Eylem: 'accent',
  Form: 'calm',
  Gezinme: 'success',
  'Açılır katman': 'welcome',
  'Veri ve içerik': 'notice',
  Soru: 'brand',
  'Ses ve konuşma': 'play',
  Oyun: 'success',
  Yolculuk: 'finale',
  Tofy: 'calm',
  Durum: 'record',
  Rapor: 'notice',
};
export const audienceNames = { child: 'Çocuk', adult: 'Yetişkin' } as const;
const sourceUrl = `${repository}/tree/main/packages`;

/** Kendiliğinden kurulan sayfa: örnek ekranın kendi düzeni vardır, kalanı bileşendir. */
export function AutoPage() {
  const { csfFile } = useOf('meta') as unknown as { csfFile: { meta: { parameters?: { screen?: string } } } };
  return csfFile.meta.parameters?.screen ? <ScreenPage name={csfFile.meta.parameters.screen} /> : <ComponentPage />;
}

/** Her bileşenin belgesi: görev dosyasının 13. bölümündeki on bir parça, o sırayla. */
function ComponentPage() {
  const { csfFile } = useOf('meta') as unknown as { csfFile: { meta: { title: string }; moduleExports: object } };
  const name = csfFile.meta.title.split('/').at(-1)!;
  const order = use(DocsContext).componentStories().map((story) => story.id);
  return (
    <Suspense fallback={null}>
      <Loaded name={name} stories={readStories(csfFile, order)} />
    </Suspense>
  );
}

/** Yalnızca native'de bulunan bileşenin belgesi. Örnekleri telefon çerçevesinde açılır. */
export function PhonePage({ name }: { name: string }) {
  const stories = ['Default', 'Overview'].map((key) => phoneStory(kebab(name), key));
  return (
    <Suspense fallback={null}>
      <Loaded name={name} stories={stories} />
    </Suspense>
  );
}

function Loaded({ name, stories }: { name: string; stories: LiveStory[] }) {
  const data = useComponentData(name);
  if (!data) return <Hero tone="record" title={name} />;
  return <Component name={name} data={data} stories={stories} />;
}

function Component({ name, data, stories }: { name: string; data: ComponentData; stories: LiveStory[] }) {
  const { doc, row, api, rules, example, tokens } = data;
  const web = row.web !== null;
  const native = row.native !== null;
  // Araç çubuğundaki kitle; bileşen o kitlede yoksa kendi kitlesi.
  const asked = useDocGlobals().audience;
  const audience = row.audience.includes(asked) ? asked : (row.audience[0] as 'child' | 'adult');
  const find = (key: string | undefined) => stories.find((story) => story.key === key) ?? stories[0]!;
  const primary = stories[0]!;
  const part = api.parts.find((entry) => entry.name === name) ?? api.parts[0]!;
  const id = kebab(name);
  const own = tokens.filter((token) => token.file === `component/${id}.json`);
  const read = new Set(api.vars);
  const shared = tokens.filter((token) => token.css && read.has(token.css) && !own.includes(token));
  const audiences = row.audience as ('child' | 'adult')[];
  const platforms = { web, native };
  const sizes = sizeTable(name, id, part.props.find((prop) => prop.name === 'size'), tokens, audiences);
  return (
    <Page
      hero={
        <Hero tone={groupTones[row.group] ?? 'record'} group={row.group} title={name}>
          <p>{plainCode(doc.summary)}</p>
          <ul className="doc-facts">
            {audiences.map((value) => (
              <li key={value}>{audienceNames[value]} ekranı</li>
            ))}
            {web && (
              <li>
                <a href={`${sourceUrl}/react/src/${name}`} target="_blank" rel="noreferrer">
                  React kaynağı
                </a>
              </li>
            )}
            {native && (
              <li>
                <a href={`${sourceUrl}/react-native/src/${name}`} target="_blank" rel="noreferrer">
                  React Native kaynağı
                </a>
              </li>
            )}
            {name in bytes.components && <li>Web’de {bytes.components[name as keyof typeof bytes.components].toLocaleString('tr')} KB (gzip)</li>}
          </ul>
        </Hero>
      }
    >
      <Section id="ornek" title="Canlı örnek" lead={web ? 'Değiştirin, kenarından tutup daraltın, kodunu alın.' : 'Yalnızca iOS ve Android’de vardır. Burada telefon genişliğinde deneyin.'}>
        <Playground {...platforms} story={primary} part={part} audience={audience} resizable label={`${name} canlı örneği`} />
      </Section>

      <Section id="ne-zaman" title="Ne zaman kullanılır">
        <div className="doc-pair">
          <ul className="doc-when" aria-label="Kullanın">
            {doc.when.map((text) => (
              <li key={text}>
                <Icon icon={CheckCircleIcon} tone="correct" />
                <span>{plainCode(text)}</span>
              </li>
            ))}
          </ul>
          <ul className="doc-when" aria-label="Yerine başkasını kullanın">
            {doc.whenNot.map(({ text, use }) => (
              <li key={text}>
                <Icon icon={ArrowRightIcon} tone="soft" />
                <span>
                  {plainCode(text)} {use && <DocLink to={`${kebab(use)}--belge`}>{use}</DocLink>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="parcalar" title="Parçaları">
        <Anatomy doc={doc.anatomy} story={find(doc.anatomy.story)} audience={audience} phone={!web} />
      </Section>

      <Section id="cesitler" title="Çeşit, boy ve durumlar" lead={doc.accessibility.keyboard.length ? 'Hepsi canlıdır: üzerine gelin, basın, klavyeyle gezin.' : 'Hepsi canlıdır: temayı, dili ve yazı boyunu değiştirin.'}>
        <Stage {...platforms} story={find('Overview')} audience={audience} resizable label={`${name} çeşitleri`} />
        {sizes && <SizesTable name={name} table={sizes} audience={audience} audiences={audiences} story={primary} />}
        {web && row.shapes && <ShapePair story={primary} audience={audience} />}
        {web && <StateStrip name={name} part={part} stories={stories} audience={audience} />}
      </Section>

      <Section id="kurallar" title="Doğru ve yanlış">
        <Rules doc={doc.rules} examples={rules} audience={audience} small={primary.small} phone={web ? undefined : name} />
      </Section>

      <Section id="davranis" title="Nasıl davranır">
        <dl className="doc-behavior">
          {doc.behavior.map(({ topic, text }) => (
            <div key={topic}>
              <dt>{plainCode(topic)}</dt>
              <dd>{plainCode(text)}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="hareket" title="Hareket" lead={!doc.motion.moments.length ? 'Bu bileşen kıpırdamaz.' : web ? 'Yavaşlatın ve bakın: ağır kalkar, hızlı basar, iz bırakır.' : 'Ağır kalkar, hızlı basar, iz bırakır.'}>
        {doc.motion.moments.length > 0 && <MotionLab component={id} native={native} doc={doc.motion} story={find(doc.motion.story)} audience={audience} tokens={tokens} phone={!web} />}
      </Section>

      <Section id="metin" title="Metin">
        <Writing doc={doc.writing} />
      </Section>

      <Section id="erisilebilirlik" title="Erişilebilirlik">
        <Accessibility doc={doc.accessibility} />
      </Section>

      <Section id="kod" title="Kod" lead={web && native ? 'Kopyalayın, yapıştırın. İki platformda yalnızca paket adı değişir.' : 'Kopyalayın, yapıştırın.'}>
        {example && <CodeTabs code={example} {...platforms} />}
      </Section>

      <Section id="proplar" title="Prop ve token tablosu" lead="Koddan okunur, elle yazılmaz.">
        <PropTables api={api} />
        {own.length > 0 && <TokenList open title={`${name} token’ları`} tokens={own} />}
        {shared.length > 0 && <TokenList title="Kullandığı ortak token’lar" tokens={shared} />}
      </Section>

      {doc.related.length > 0 && (
        <Section id="yakin" title="Yakın bileşenler">
          <ul className="doc-related">
            {doc.related.map((other) => (
              <li key={other}>
                <DocLink to={`${kebab(other)}--belge`}>{other}</DocLink>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </Page>
  );
}

/** Farkı satırın sonunda olan çizim dar ekranda sonundan başlar. */
const toEnd = (stage: HTMLElement | null) => {
  if (stage) stage.scrollLeft = stage.scrollWidth;
};

/** `small`: bileşen kendi genişliğinde, ortada durur; öbürleri sahneyi doldurur. `phone`: yalnızca native'de bulunan bileşenin adı. Çizimleri native önizlemeden gelir. */
export function Rules({ doc, examples, audience, small, phone }: { doc: ComponentData['doc']['rules']; examples: ComponentData['rules']; audience: 'child' | 'adult'; small?: boolean; phone?: string | undefined }) {
  return (
    <div className="doc-rules">
      {doc.map((rule) => {
        const example = examples[rule.id];
        return (
          <article key={rule.id} className="doc-rule" data-wide={rule.wide}>
            {(['do', 'dont'] as const).map((side) => (
              <figure key={side} className="doc-rule__side" data-side={side}>
                <div className="doc-rule__stage" ref={rule.wide === 'end' ? toEnd : undefined}>{phone ? <PhoneRule component={phone} rule={rule.id} side={side} audience={rule.audience ?? audience} /> : <Live audience={rule.audience ?? audience} center={small && !rule.wide}>
                      {example?.[side]}
                    </Live>}</div>
                <figcaption className="doc-rule__text">
                  <strong className="doc-rule__word">
                    <Icon icon={side === 'do' ? CheckCircleIcon : CloseCircleIcon} />
                    {side === 'do' ? 'Doğru' : 'Yanlış'}
                  </strong>
                  <span>{plainCode(rule[side])}</span>
                </figcaption>
              </figure>
            ))}
            <p className="doc-rule__why">
              <strong>Neden?</strong> {plainCode(rule.why)}
            </p>
          </article>
        );
      })}
    </div>
  );
}

function Writing({ doc }: { doc: ComponentData['doc']['writing'] }) {
  return (
    <>
      <ul className="doc-list">
        {doc.rules.map((rule) => (
          <li key={rule}>{plainCode(rule)}</li>
        ))}
      </ul>
      <ul className="doc-words">
        {doc.examples.map((example) => (
          <li key={`${example.good}, ${example.bad}`}>
            <span className="doc-tag">{audienceNames[example.audience]}</span>
            <span className="doc-words__good" lang="en">
              <Icon icon={CheckCircleIcon} tone="correct" label="Yazılır" /> {example.good}
            </span>
            <span className="doc-words__bad" lang="en">
              <Icon icon={CloseCircleIcon} tone="soft" label="Yazılmaz" /> {example.bad}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

function Accessibility({ doc }: { doc: ComponentData['doc']['accessibility'] }) {
  return (
    <>
      {doc.keyboard.length > 0 ? (
        <div className="doc-table">
          <table>
            <caption>Klavye</caption>
            <tbody>
              {doc.keyboard.map(({ keys, does }) => (
                <tr key={keys}>
                  <th scope="row">
                    {keys.split(/(?=, | \/ | \+ )/).map((key) => (
                      <kbd key={key} className="doc-key">
                        {key.replace(/^(?:, | \/ | \+ )/, '')}
                      </kbd>
                    ))}
                  </th>
                  <td>{plainCode(does)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>Klavye durağı yoktur: üstünde yapılacak bir iş bulunmaz.</p>
      )}
      <h3 className="doc-h3">Ekran okuyucu ne der?</h3>
      <ul className="doc-says">
        {doc.says.map((sentence) => (
          <li key={sentence} lang="en">
            “{sentence}”
          </li>
        ))}
      </ul>
      {doc.notes && (
        <ul className="doc-list">
          {doc.notes.map((note) => (
            <li key={note}>{plainCode(note)}</li>
          ))}
        </ul>
      )}
    </>
  );
}
