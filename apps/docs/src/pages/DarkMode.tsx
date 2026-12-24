import { useState } from 'react';
import { ArrowRightIcon } from '@tofygo/icons';
import { AnswerGroup, Button, Card, Heading, LessonProgress, Stack, Surface, Text } from '@tofygo/react';
import { Snippet } from '../doc/motion.tsx';
import { List, PageRules } from '../doc/kit.tsx';
import { plainCode } from '../doc/tables.tsx';
import { Hero, Page, Section } from '../doc/layout.tsx';
import { Live } from '../doc/story.tsx';

const Question = () => (
  <div className="doc-screen">
    <LessonProgress value={6} total={10} />
    <Stack gap="md">
      <Text size="question">Which one is a dog?</Text>
      <AnswerGroup
        label="Which one is a dog?"
        options={[
          { value: 'cat', label: 'A cat' },
          { value: 'dog', label: 'A dog' },
          { value: 'bird', label: 'A bird' },
        ]}
      />
    </Stack>
    <Button fullWidth>Check</Button>
  </div>
);

/** Aynı ekran üst üste, araları sürüklenen bir çizgiyle ayrılır. */
function Compare() {
  const [at, setAt] = useState(50);
  return (
    <figure className="doc-compare" style={{ '--at': `${at}%` } as React.CSSProperties}>
      <div className="doc-compare__view">
        <Live theme="light" audience="child" bleed>
          <Question />
        </Live>
      </div>
      <div className="doc-compare__view doc-compare__top" aria-hidden="true" inert>
        <Live theme="dark" audience="child" bleed>
          <Question />
        </Live>
      </div>
      <input className="doc-compare__range" type="range" min={0} max={100} value={at} aria-label="Koyu temanın kapladığı alan" onChange={(event) => setAt(Number(event.target.value))} />
      <span className="doc-compare__line" aria-hidden="true" />
    </figure>
  );
}

const tones = ['morning', 'lilac', 'dusk', 'paper', 'sun', 'mint', 'coral', 'passport', 'night', 'street-light'] as const;
const toneNames: Record<(typeof tones)[number], string> = { morning: 'Marka yüzeyi', lilac: 'Bekleme', dusk: 'Karşılama', paper: 'Pasaport, boş ekran', sun: 'Ebeveyn kapısı, bağlantı yok', mint: 'Oyun', coral: 'Oyun', passport: 'Yolculuk', night: 'İlk damga, gün bitti', 'street-light': 'Tek vurgu' };

export function DarkModePage() {
  return (
    <Page
      hero={
        <Hero tone="night" group="Temeller" title="Koyu mod">
          <p>Gece treninde de aynı ekran: aynı yer, aynı anlam, dinlenen göz.</p>
        </Hero>
      }
    >
      <Section id="karsilastir" title="Aynı ekran, iki tema" lead="Çizgiyi sürükleyin. Yerleşim kıpırdamaz, yalnızca renk değişir.">
        <Compare />
      </Section>

      <Section id="nasil" title="Nasıl çalışır">
        <List
          items={[
            'Koyu mod rengin tersi değildir. Her rol iki temada ayrı seçilir ve ayrı ölçülür.',
            'Yükselen yüzey açılır: sayfa, kart, katman sırayla bir ton aydınlanır. Gölge kullanılmaz.',
            'Bileşen hangi temada olduğunu bilmez. Yalnızca rolünü okur.',
            'Tofy, damgalar ve logo renk değiştirmez. Koyu yüzeyde logonun açık hâli kullanılır.',
          ]}
        />
      </Section>

      <Section id="ic-ice" title="En yakın tema kazanır" lead="Açık ekranın içinde koyu bir yüzey olabilir. İçindeki bileşen kendiliğinden uyum sağlar.">
        <Live theme="light" audience="child">
          <Card>
            <Stack gap="md">
              <Heading level={3}>Card, light</Heading>
              <Surface tone="night" rounded>
                <Stack gap="sm">
                  <Heading level={4}>Surface, dark inside</Heading>
                  <Button variant="accent" icon={ArrowRightIcon} iconPosition="end">
                    Press
                  </Button>
                </Stack>
              </Surface>
              <Button variant="secondary">Back to light</Button>
            </Stack>
          </Card>
        </Live>
      </Section>

      <Section id="yuzeyler" title="On yüzey, iki tema" lead="Renkli yüzeylerin koyu karşılığı. Passport, Night ve Street Light iki temada da kendisi kalır.">
        <ul className="doc-tones">
          {tones.map((tone) => (
            <li key={tone}>
              {(['light', 'dark'] as const).map((theme) => (
                <Live key={theme} theme={theme} bleed>
                  <Surface tone={tone} paw="bottom-right">
                    <strong>{theme === 'light' ? 'Açık' : 'Koyu'}</strong>
                  </Surface>
                </Live>
              ))}
              <p>
                <code className="doc-code">{tone}</code> {toneNames[tone]}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="kod" title="Kod" lead="Ayar tek yerde durur. Aynı prop iki platformda da çalışır.">
        <div className="doc-pair">
          <Snippet
            title="React ve React Native"
            text={`<TofyProvider theme="auto" contrast="auto">
  <App />
</TofyProvider>`}
          />
          <Snippet
            title="React olmadan"
            text={`<html data-theme="auto" data-contrast="auto">
<section data-theme="dark">…</section>`}
          />
        </div>
        <List items={['`auto` cihazın ayarını izler.', 'Çocuk ekranında tema seçimi sunulmaz, cihaz ne diyorsa odur. Seçim ebeveyn ayarlarındadır.'].map((text) => plainCode(text))} />
      </Section>

      <Section id="kurallar" title="Doğru ve yanlış">
        <PageRules
          rules={[
            {
              do: 'Koyu yüzeyin içi temaya bırakılıyor.',
              dont: 'Koyu yüzeye elle renk verilmiş, yazı kayboluyor.',
              why: 'Elle yazılan renk öteki temada okunmaz hâle gelir. `Surface` içindekileri kendisi uyarlar.',
              good: (
                <Surface tone="night" rounded>
                  <Text>Night, night.</Text>
                </Surface>
              ),
              bad: (
                <div className="doc-bad-dark">
                  <Text>Night, night.</Text>
                </div>
              ),
            },
          ]}
        />
      </Section>
    </Page>
  );
}
