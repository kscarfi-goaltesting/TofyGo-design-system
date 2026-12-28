import { useState } from 'react';
import { ArrowRightIcon, FlashcardsIcon, MemoryGameIcon, MoonIcon, SpellSprintIcon } from '@ds/icons';
import { AnswerOption, Button, Card, GameCard, Grid, Heading, LessonProgress, QuestionHeader, SpeechBubble, Stack, Surface, Text } from '@ds/react';
import { Snippet } from '../doc/motion.tsx';
import { List, PageRules } from '../doc/kit.tsx';
import { plainCode } from '../doc/tables.tsx';
import { Hero, Page, Section } from '../doc/layout.tsx';
import { Live } from '../doc/story.tsx';

/** Cevap ekranının üst bölümü: şapkaya basılmış, cevap henüz bulunmamış. */
const Question = () => (
  <div className="doc-screen">
    <LessonProgress value={5} total={10} onClose={() => undefined} />
    <QuestionHeader onListen={() => undefined}>It is raining. What do you need?</QuestionHeader>
    <Grid itemWidth="xs" maxColumns={2}>
      {(['umbrella', 'suitcase', 'hat', 'key'] as const).map((word) => (
        <AnswerOption key={word} layout="grid" size="xl" value={word} label={word} word={word} status={word === 'hat' ? 'not-yet' : 'idle'} />
      ))}
    </Grid>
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

const tones = ['page', 'calm', 'welcome', 'record', 'notice', 'success', 'play', 'brand', 'finale', 'accent'] as const;
const toneNames: Record<(typeof tones)[number], string> = { page: 'Sayfa zemini', calm: 'Bekleme', welcome: 'Karşılama', record: 'Pasaport, boş ekran', notice: 'Ebeveyn kapısı, bağlantı yok', success: 'Biten iş', play: 'Oyun', brand: 'Yolculuk', finale: 'İlk damga, gün bitti', accent: 'Tek vurgu' };

export function DarkModePage() {
  return (
    <Page
      hero={
        <Hero tone="finale" group="Temeller" title="Koyu mod" icon={MoonIcon}>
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

      <Section id="isikli" title="Oda kararır, kart ışıklı kalır" lead="Zemin gece olur. Renkli kart ve cevabın sonucu açık temanın rengini taşır.">
        <Live theme="dark" audience="child">
          <Stack gap="lg">
            <Grid itemWidth="sm" maxColumns={3}>
              <GameCard title="Flashcards" description="Turn a card." icon={FlashcardsIcon} onPress={() => undefined} />
              <GameCard title="Memory Game" description="Find two cards." icon={MemoryGameIcon} color={2} onPress={() => undefined} />
              <GameCard title="Spell Sprint" description="Opens on Friday." icon={SpellSprintIcon} />
            </Grid>
            <Stack gap="sm">
              <AnswerOption value="cat" label="A cat" status="not-yet" />
              <AnswerOption value="dog" label="A dog" status="correct" />
              <AnswerOption value="bird" label="A bird" />
            </Stack>
            <SpeechBubble>Ready for Istanbul?</SpeechBubble>
          </Stack>
        </Live>
        <List
          items={[
            'Karartılmış sarı, yeşil ve mercan çamura döner. Bu yüzden kart karartılmaz.',
            'Sırası gelmemiş oyun ve bekleyen şık koyu kalır: ışığı henüz yanmamıştır.',
            'Bütün ekranı kaplayan renk geceye döner. Gözü yoran, geniş ve parlak alandır.',
            'Kendi kartınızda `Surface` kullanın. `record`, `notice`, `success` ve `play` tonunu kendisi ışıklı tutar.',
          ].map((text) => plainCode(text))}
        />
      </Section>

      <Section id="ic-ice" title="En yakın tema kazanır" lead="Açık ekranın içinde koyu bir yüzey olabilir. İçindeki bileşen kendiliğinden uyum sağlar.">
        <Live theme="light" audience="child">
          <Card>
            <Stack gap="md">
              <Heading level={3}>Card, light</Heading>
              <Surface tone="finale" rounded>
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

      <Section id="yuzeyler" title="On yüzey, tam ekranda" lead="Bütün ekranı kaplayan zeminin iki temadaki hâli. Passport, Night ve Street Light ikisinde de kendisi kalır.">
        <ul className="doc-tones">
          {tones.map((tone) => (
            <li key={tone}>
              {(['light', 'dark'] as const).map((theme) => (
                <Live key={theme} theme={theme} bleed>
                  <Surface tone={tone} fill>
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
            text={`<AppProvider theme="auto" contrast="auto">
  <App />
</AppProvider>`}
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
                <Surface tone="finale" rounded>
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
