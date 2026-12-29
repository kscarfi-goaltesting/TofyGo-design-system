import { useState } from 'react';
import { Button, Heading, Stack, Text } from '@ds/react';
import { useTokenMeta } from '../doc/data.ts';
import { List, PageRules, Table } from '../doc/kit.tsx';
import { Hero, Page, Section } from '../doc/layout.tsx';
import { Live } from '../doc/story.tsx';
import { plainCode } from '../doc/tables.tsx';

const specimens = [
  { id: 'type.display', sample: 'We were here!', use: 'Ekran başlığı', wide: true },
  { id: 'type.title', sample: 'Istanbul is in your passport.', use: 'Bölüm başlığı', wide: true },
  { id: 'type.card', sample: 'Hidden Objects', use: 'Kart adı', wide: true },
  { id: 'type.word', sample: 'umbrella', use: 'Öğretilen kelime' },
  { id: 'type.question-wide', sample: 'Which one is a dog?', use: 'Ekranın sorusu, 600 px ve daha geniş kapta' },
  { id: 'type.question-narrow', sample: 'Which one is a dog?', use: 'Ekranın sorusu, telefonda' },
  { id: 'type.question', sample: 'A school trip', use: 'Şık, kelime ve konuşma balonu' },
  { id: 'type.label', sample: 'Class name', use: 'Form etiketi, satır adı' },
  { id: 'type.body', sample: 'Listen first, then go on.', use: 'Gövde metni' },
  { id: 'type.body-strong', sample: 'Listen first, then go on.', use: 'Metin içinde vurgu' },
  { id: 'type.helper', sample: 'You can change it later.', use: 'Yardımcı metin. En küçük yazı' },
];
const twins = ['I l 1', 'O 0 o', 'rn m', 'b d p q', 'S 5', 'Z 2'];

export function TypographyPage() {
  const tokens = useTokenMeta();
  const [narrow, setNarrow] = useState(false);
  const value = (id: string) => {
    const token = tokens.find((entry) => entry.id === id) ?? tokens.find((entry) => entry.id === `${id}.${narrow ? 'narrow' : 'wide'}`);
    if (!token) return '';
    return typeof token.value === 'string' ? token.value : `Çocuk ${token.value.child}, yetişkin ${token.value.adult}`;
  };
  return (
    <Page
      hero={
        <Hero
          tone="record"
          group="Temeller"
          title="Yazı"
          aside={
            <p className="doc-hero__glyphs" aria-hidden="true">
              <span className="doc-font-title">Aa</span>
              <span className="doc-font-text">Aa</span>
            </p>
          }
        >
          <p>Başlık gülümser, metin okunur.</p>
        </Hero>
      }
    >
      <Section id="iki-yazi" title="İki yazı tipi">
        <div className="doc-pair">
          <article className="doc-specimen">
            <p className="doc-specimen__glyphs doc-font-title" lang="tr">
              Baloo 2
            </p>
            <p className="doc-specimen__set doc-font-title" lang="tr">
              ABCÇDEFGĞHIİJKLMNOÖPQRSŞTUÜVWXYZ abcçdefgğhıijklmnoöpqrsştuüvwxyz 0123456789
            </p>
            <p>Yalnızca başlıkta. Kalın, yuvarlak ve neşeli. Uzun metinde okumayı yavaşlatır.</p>
          </article>
          <article className="doc-specimen">
            <p className="doc-specimen__glyphs doc-font-text">Atkinson</p>
            <p className="doc-specimen__set doc-font-text" lang="tr">
              ABCÇDEFGĞHIİJKLMNOÖPQRSŞTUÜVWXYZ abcçdefgğhıijklmnoöpqrsştuüvwxyz 0123456789
            </p>
            <p>Kalan her şeyde. Az görenler için çizildi: benzeyen harfler birbirine karışmaz.</p>
          </article>
        </div>
        <ul className="doc-twins" aria-label="Karışmayan harfler">
          {twins.map((pair) => (
            <li key={pair}>{pair}</li>
          ))}
        </ul>
      </Section>

      <Section id="olcek" title="Ölçek" lead="Dokuz boy bütün ekranlara yeter. Başlık kendi kabının genişliğine göre büyür: `display` 600 px'te, öbürleri 840 px'te.">
        <div className="doc-switchrow">
          <Button size="sm" variant={narrow ? 'quiet' : 'secondary'} onPress={() => setNarrow(false)}>
            Geniş kap
          </Button>
          <Button size="sm" variant={narrow ? 'secondary' : 'quiet'} onPress={() => setNarrow(true)}>
            Dar kap
          </Button>
        </div>
        <ul className="doc-scale">
          {specimens.map(({ id, sample, use, wide }) => {
            const name = wide ? `${id}.${narrow ? 'narrow' : 'wide'}` : id;
            return (
              <li key={id}>
                <p className="doc-scale__sample" lang="en" style={{ font: `var(--ds-${name.replaceAll('.', '-')})` }}>
                  {sample}
                </p>
                <p className="doc-scale__meta">
                  <code className="doc-code">{name}</code> {use}. {value(id)}
                </p>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="kurallar" title="Kurallar">
        <List
          items={[
            'Gövde 18 px, en küçük yazı 15 px. Çocuk ekranında 15 px yalnızca yardımcı metindedir.',
            'Soru, buton ve öğretilen kelime Atkinson ile yazılır. Çocuk harfi doğru görmeli.',
            'Satır çocukta 45, yetişkinde 75 karakteri geçmez.',
            'Metin sola yaslanır. Ortalanan yazı en çok iki satırdır.',
            'Bütünü büyük harfle yazılmaz, altı yalnızca bağlantıda çizilir.',
            'Yazı kesilmez, üç nokta ile kısaltılmaz. Kap büyür ya da yazı alt satıra iner.',
          ]}
        />
      </Section>

      <Section id="buyutme" title="Yüzde 200'de de taşmaz" lead="Cihazdaki yazı boyu iki katına çıkınca satır sayısı artar, hiçbir şey üst üste binmez.">
        <div className="doc-pair">
          {[1, 2].map((zoom) => (
            <Live key={zoom} audience="child">
              <div style={{ fontSize: `${zoom * 100}%` }} className="doc-zoom" data-zoom={zoom}>
                <Stack gap="sm">
                  <Heading level={3}>Pick a city</Heading>
                  <Text>You can visit the others later.</Text>
                  <Button>Open map</Button>
                </Stack>
              </div>
            </Live>
          ))}
        </div>
        <p>{plainCode('Bütün yazı boyları `rem` ile verilir. Araç çubuğundaki “Yazı boyu” bu denemeyi her sayfada yapar.')}</p>
      </Section>

      <Section id="dogru-yanlis" title="Doğru ve yanlış">
        <PageRules
          rules={[
            {
              do: 'Soru Atkinson ile, sola yaslı.',
              dont: 'Soru başlık yazısıyla, ortalı ve büyük harf.',
              why: 'Çocuk harfi yeni öğreniyor. Süslü biçim ve büyük harf kelimenin görünüşünü bozar.',
              good: <Text size="question">Where is the red bus?</Text>,
              bad: <p className="doc-bad-title">WHERE IS THE RED BUS?</p>,
            },
            {
              do: 'Uzun yazı alt satıra iniyor.',
              dont: 'Uzun yazı üç noktayla kesiliyor.',
              why: 'Kesilen yerde çoğu kez cümlenin anlamı durur.',
              good: (
                // token-dışı: yazıyı alt satıra indiren örnek kap
                <div style={{ maxInlineSize: '14rem' }}>
                  <Text>Your stamp for Istanbul is on the first page.</Text>
                </div>
              ),
              bad: (
                // token-dışı: yazıyı alt satıra indiren örnek kap
                <div style={{ maxInlineSize: '14rem' }}>
                  <p className="doc-bad-cut">Your stamp for Istanbul is on the first page.</p>
                </div>
              ),
            },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod">
        <Table
          title="Yazı yazmanın üç yolu"
          head={['İş', 'Bileşen', 'Token']}
          rows={[
            ['Başlık', '`<Heading level={1}>`', '`font: var(--ds-type-display-wide)`'],
            ['Soru', '`<Text size="question">`', '`font: var(--ds-type-question)`'],
            ['Gövde', '`<Text>`', '`font: var(--ds-type-body)`'],
          ]}
        />
        <p>Fontlar pakette durur, dışarıdan inmez. İki dilde ilk açılışta en çok 55 KB yüklenir.</p>
      </Section>
    </Page>
  );
}
