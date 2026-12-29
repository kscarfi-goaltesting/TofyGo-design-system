import bytes from '../../../../docs/boyutlar.json';
import { repository } from '../../../../docs/yayin.json';
import { Suspense, use, useRef } from 'react';
import type { SurfaceTone } from '@ds/core';
import { ArrowRightIcon, ChartIcon, ChatQuestionIcon, CheckCircleIcon, CheckIcon, ClockIcon, CloseCircleIcon, CompassIcon, EditIcon, FullScreenIcon, GamepadIcon, HandIcon, ListenIcon, PassportIcon, SmileIcon, TableIcon, TextIcon, type IconData } from '@ds/icons';
import { Icon } from '@ds/react';
import { DocsContext, useOf } from '@storybook/addon-docs/blocks';
import { Anatomy } from './anatomy.tsx';
import { CodeTabs } from './code.tsx';
import { kebab, useComponentData, type ComponentData } from './data.ts';
import { Glance } from './glance.tsx';
import { DocLink, Hero, Page, Section } from './layout.tsx';
import { InScreen, Lineage } from './lineage.tsx';
import { MeasureDrawing } from './measure.tsx';
import { Moments } from './moments.tsx';
import { Folded, More, Peek } from './more.tsx';
import { MotionLab } from './motion.tsx';
import { Playground } from './playground.tsx';
import { useDocGlobals } from './scope.tsx';
import { ScreenPage } from './screen.tsx';
import { PhoneRule, Stage } from './stage.tsx';
import { Live, phoneStory, readStories, type LiveStory } from './story.tsx';
import { sizeTable } from './sizes.ts';
import { plainCode, PropTables, TokenList } from './tables.tsx';
import { useWide } from './wide.ts';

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
/** Grubun kitaptaki kapağında duran ikon. Tofy'nin grubu gülen yüzü taşır. */
const groupIcons: Record<string, IconData> = {
  'Yazı ve düzen': TextIcon,
  Eylem: HandIcon,
  Form: EditIcon,
  Gezinme: CompassIcon,
  'Açılır katman': FullScreenIcon,
  'Veri ve içerik': TableIcon,
  Soru: ChatQuestionIcon,
  'Ses ve konuşma': ListenIcon,
  Oyun: GamepadIcon,
  Yolculuk: PassportIcon,
  Tofy: SmileIcon,
  Durum: ClockIcon,
  Rapor: ChartIcon,
};
export const audienceNames = { child: 'Çocuk', adult: 'Yetişkin' } as const;
const sourceUrl = `${repository}/tree/main/packages`;

/** Kendiliğinden kurulan sayfa: örnek ekranın kendi düzeni vardır, kalanı bileşendir. */
export function AutoPage() {
  const { csfFile } = useOf('meta') as unknown as { csfFile: { meta: { parameters?: { screen?: string } } } };
  return csfFile.meta.parameters?.screen ? <ScreenPage name={csfFile.meta.parameters.screen} /> : <ComponentPage />;
}

/** Her bileşenin belgesi: aynı bölümler, aynı sırayla. */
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
  const { doc, row, api, common, rules, example, tokens } = data;
  const web = row.web !== null;
  const native = row.native !== null;
  // Araç çubuğundaki kitle; bileşen o kitlede yoksa kendi kitlesi.
  const asked = useDocGlobals().audience;
  const audience = row.audience.includes(asked) ? asked : (row.audience[0] as 'child' | 'adult');
  const find = (key: string | undefined) => stories.find((story) => story.key === key) ?? stories[0]!;
  // Canlı örnek ilk hikâyedir. Kendi çizimi olan hikâyelerden biri denetim okuyorsa odur.
  const primary = stories.find(({ reads }) => reads.length > 0) ?? stories[0]!;
  const part = api.parts.find((entry) => entry.name === name) ?? api.parts[0]!;
  const id = kebab(name);
  const own = tokens.filter((token) => token.file === `component/${id}.json`);
  const read = new Set(api.vars);
  const shared = tokens.filter((token) => token.css && read.has(token.css) && !own.includes(token));
  const audiences = row.audience as ('child' | 'adult')[];
  const platforms = { web, native };
  const sizes = sizeTable(name, id, part.props.find((prop) => prop.name === 'size'), tokens, audiences);
  const pictured = find(doc.anatomy.story);
  return (
    <Page
      strip
      hero={
        <Hero compact tone={groupTones[row.group] ?? 'record'} group={`${row.group}, ${audiences.map((value) => audienceNames[value].toLocaleLowerCase('tr')).join(' ve ')} ekranı`} title={name} icon={groupIcons[row.group]} aside={<When doc={doc} />}>
          <p>{plainCode(doc.summary)}</p>
        </Hero>
      }
    >
      <Section id="ornek" title="Canlı örnek" short="Örnek" lead={web ? undefined : 'Yalnızca iOS ve Android’de vardır. Burada telefon genişliğinde deneyin.'}>
        <Playground {...platforms} story={primary} part={part} anatomy={{ ...doc.anatomy, live: pictured }} retired={doc.retired} audience={audience} resizable label={`${name} canlı örneği`} />
      </Section>

      <Section id="parcalar" title="Parçaları" short="Parçalar">
        <Anatomy doc={doc.anatomy} story={pictured} audience={audience} phone={!web} />
      </Section>

      <Section id="olculer" title="Ölçüler">
        <MeasureDrawing name={name} id={id} doc={doc.anatomy} story={pictured} audience={audience} part={part} shapes={!!row.shapes} phone={!web} />
      </Section>

      <Section id="cesitler" title="Tek bakışta">
        <Glance name={name} part={part} stories={stories} audience={audience} audiences={audiences} sizes={sizes} shapes={!!row.shapes} web={web}>
          {(covered) => {
            const all = <Stage {...platforms} story={find('Overview')} audience={audience} resizable label={`${name} çeşitleri`} />;
            return covered ? <More title="Bir arada: web, native ve uzun yazılar">{all}</More> : <Peek>{all}</Peek>;
          }}
        </Glance>
      </Section>

      <Section id="kurallar" title="Doğru ve yanlış" short="Kurallar">
        <Rules doc={doc.rules} examples={rules} audience={audience} small={primary.small} phone={web ? undefined : name} />
      </Section>

      <Section id="davranis" title="Nasıl davranır" short="Davranış">
        <Folded items={doc.behavior} open={6} title={(rest) => rest.map(({ topic }) => topic.replaceAll('`', '')).join(', ')}>
          {(behavior) => (
            <dl className="doc-behavior">
              {behavior.map(({ topic, text }) => (
                <div key={topic}>
                  <dt>{plainCode(topic)}</dt>
                  <dd>{plainCode(text)}</dd>
                </div>
              ))}
            </dl>
          )}
        </Folded>
      </Section>

      <Section id="hareket" title="Hareket ve ses" short="Hareket" lead={doc.motion.moments.length ? undefined : 'Bu bileşen kıpırdamaz.'}>
        {doc.motion.moments.length > 0 && <MotionLab component={id} native={native} doc={doc.motion} find={find} audience={audience} tokens={tokens} phone={!web} />}
        <Moments id={name} />
      </Section>

      <div className="doc-side-by-side">
        <Section id="metin" title="Metin">
          <Writing doc={doc.writing} />
        </Section>

        <Section id="erisilebilirlik" title="Erişilebilirlik" short="Erişim">
          <Accessibility doc={doc.accessibility} />
        </Section>
      </div>

      <Section id="kod" title="Kod" lead={web && native ? 'Kopyalayın, yapıştırın. İki platformda yalnızca işaretli satırlar değişir.' : 'Kopyalayın, yapıştırın.'}>
        {example && <CodeTabs code={example} {...platforms} />}
        <ul className="doc-facts">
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
      </Section>

      <Section id="proplar" title="Prop ve token tablosu" short="Prop’lar">
        <PropTables api={api} common={common} retired={doc.retired} />
        {own.length > 0 && <TokenList title={`${name} token’ları`} tokens={own} />}
        {shared.length > 0 && <TokenList title="Kullandığı ortak token’lar" tokens={shared} />}
      </Section>

      <Section id="baglar" title="Bağları" short="Bağlar">
        <div className="doc-ties">
          <Lineage id={name} />
          <InScreen id={name} />
        </div>
        {doc.related.length > 0 && (
          <>
            <h3 className="doc-h3">Yakın bileşenler</h3>
            <ul className="doc-related">
              {doc.related.map((other) => (
                <li key={other}>
                  <DocLink to={`${kebab(other)}--belge`}>{other}</DocLink>
                </li>
              ))}
            </ul>
          </>
        )}
      </Section>
    </Page>
  );
}

/** İki listenin yan yana okunduğu en dar kart. */
const twoLists = 480;

/** Ne zaman kullanılır, ne zaman yerine başkası: kapağın yanındaki kart. Okur önce bunu arar; ilk ekranda görünür. */
function When({ doc }: { doc: ComponentData['doc'] }) {
  const box = useRef<HTMLElement>(null);
  const wide = useWide(box, twoLists, true);
  const others = (
    <ul>
      {doc.whenNot.map(({ text, use }) => (
        <li key={text}>
          <Icon icon={ArrowRightIcon} tone="inherit" />
          <span>
            {plainCode(text)} {use && <DocLink to={`${kebab(use)}--belge`}>{use}</DocLink>}
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <section className="doc-section doc-when" id="ne-zaman" aria-labelledby="ne-zaman-title" data-wide={wide || undefined} ref={box}>
      <h2 className="ds-hidden" id="ne-zaman-title" tabIndex={-1}>
        Ne zaman kullanılır
      </h2>
      <div>
        <h3 className="doc-h4">Kullanın</h3>
        <ul>
          {doc.when.map((text) => (
            <li key={text}>
              <Icon icon={CheckIcon} tone="inherit" />
              <span>{plainCode(text)}</span>
            </li>
          ))}
        </ul>
      </div>
      {wide ? (
        <div>
          <h3 className="doc-h4">Yerine başkası</h3>
          {others}
        </div>
      ) : (
        <More title="Yerine başkası">{others}</More>
      )}
    </section>
  );
}

/** Farkı satırın sonunda olan çizim dar ekranda sonundan başlar. */
const toEnd = (stage: HTMLElement | null) => {
  if (stage) stage.scrollLeft = stage.scrollWidth;
};

/** `small`: bileşen kendi genişliğinde, ortada durur; öbürleri sahneyi doldurur. `phone`: yalnızca native'de bulunan bileşenin adı. Çizimleri native önizlemeden gelir. */
export function Rules({ doc, examples, audience, small, phone }: { doc: ComponentData['doc']['rules']; examples: ComponentData['rules']; audience: 'child' | 'adult'; small?: boolean; phone?: string | undefined }) {
  const draw = (rules: typeof doc) => (
    <div className="doc-rules" data-small={small || undefined}>
      {rules.map((rule) => {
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
  return (
    <Folded items={doc} open={2} title={(rest) => `Kalan ${rest.length} örnek`}>
      {draw}
    </Folded>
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
