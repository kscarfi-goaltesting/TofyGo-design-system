import { LightbulbIcon, ListenIcon } from '@ds/icons';
import { AnswerOption, Button, Card, Heading, Stack, Surface, Text } from '@ds/react';
import { PageRules, Table } from '../doc/kit.tsx';
import { Hero, Page, Section } from '../doc/layout.tsx';

const principles = [
  { title: 'Her şey pati izinden gelir', text: 'Dört parmak dört beceridir: okuma, dinleme, konuşma, yazma. Biçim, hareket ve cümle bu izden çıkar.' },
  { title: 'Kazanım geri alınmaz', text: 'Can, kalp, geri sayım, seri kaybı ve sıralama yok. Basılan damga pasaportta kalır.' },
  { title: 'Ekranda tek iş var', text: 'Tek ana buton, en altta. Çocuk ne yapacağını iki saniyede görür.' },
  { title: 'Yanlış, yolun bir parçası', text: 'Önce yeniden dinlenir, sonra ipucu gelir, en son cevap gösterilir. Çocuk kırmızı görmez.' },
  { title: 'Renk tek başına konuşmaz', text: 'Yanında her zaman biçim, ikon ve kelime bulunur.' },
  { title: 'Hareket bir şey anlatır', text: 'Ağır kalkar, hızlı basar, iz bırakır. Anlatmıyorsa kıpırdamaz.' },
];

export function PrinciplesPage() {
  return (
    <Page
      hero={
        <Hero tone="accent" group="Temeller" title="İlkeler" icon={LightbulbIcon}>
          <p>Karar veremediğinizde buraya bakın.</p>
        </Hero>
      }
    >
      <Section id="alti" title="Altı ilke">
        <ul className="doc-principles">
          {principles.map(({ title, text }) => (
            <li key={title}>
              <h3 className="doc-h3">{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="oncelik" title="Kurallar çatışırsa" lead="Yukarıdaki alttakini her zaman yener.">
        <ol className="doc-ranking">
          {['Çocuğun güvenliği ve erişilebilirlik', 'Marka kuralları', 'İki platformda aynı davranış', 'Performans', 'Görsel gösteriş'].map((text, index) => (
            <li key={text} style={{ '--i': index } as React.CSSProperties}>
              {text}
            </li>
          ))}
        </ol>
      </Section>

      <Section id="ornek" title="İlkeler ekranda">
        <PageRules
          rules={[
            {
              do: 'Tek ana iş, sakin bir çıkış.',
              dont: 'Çıkarken suçlayan soru.',
              why: 'Çocuk istediği an çıkabilir. Döndüğünde kaldığı yer onu bekler.',
              good: (
                <Card>
                  <Stack gap="sm">
                    <Heading level={3}>That's all for today!</Heading>
                    <Text>Istanbul will wait for you.</Text>
                    <Button>Bye, Tofy</Button>
                  </Stack>
                </Card>
              ),
              bad: (
                <Card>
                  <Stack gap="sm">
                    <Heading level={3}>Are you sure?</Heading>
                    <Text>You will lose your streak!</Text>
                    <Button>Stay</Button>
                    <Button variant="quiet">Leave anyway</Button>
                  </Stack>
                </Card>
              ),
            },
            {
              do: 'Henüz değil: ne yapacağını söylüyor, ses yeniden çalıyor.',
              dont: 'Yanlış deyip cevabı hemen açıyor.',
              why: 'Çocuk cevabı kendisi bulunca öğrenir. Hemen gösterilen cevap yalnızca geçilir.',
              good: (
                <Stack gap="sm">
                  <AnswerOption value="a" label="A cat" status="not-yet" />
                  <AnswerOption value="b" label="A dog" />
                  <Button variant="secondary" icon={ListenIcon}>
                    Listen
                  </Button>
                </Stack>
              ),
              bad: (
                <Stack gap="sm">
                  <AnswerOption value="a" label="A cat" status="not-yet" />
                  <AnswerOption value="b" label="A dog" status="correct" />
                  <Text>Wrong! It was the dog.</Text>
                </Stack>
              ),
            },
            {
              do: 'Damga pasaportta kalıyor.',
              dont: 'Soru işareti ve eksik sayısı.',
              why: 'Henüz gidilmeyen şehir bir eksik değildir. Yalnızca sıradaki yoldur.',
              good: (
                <Surface tone="record" rounded>
                  <Stack gap="sm" align="center">
                    <img src="./cizim/stamp/istanbul.svg" alt="Istanbul stamp" width={110} height={110} />
                    <Text>We were here!</Text>
                  </Stack>
                </Surface>
              ),
              bad: (
                <Surface tone="record" rounded>
                  <Stack gap="sm" align="center">
                    <span className="doc-bad-lock">?</span>
                    <Text>7 stamps missing</Text>
                  </Stack>
                </Surface>
              ),
            },
          ]}
        />
      </Section>

      <Section id="kitle" title="Üç kitle, tek sistem">
        <Table
          title="Kim ne görür"
          head={['Kitle', 'Ne ister', 'Ekran nasıl davranır']}
          rows={[
            ['Çocuk, 8 yaş ve üstü', 'Oynamak ve anlamak', 'Büyük buton, tek iş, Tofy ve damga'],
            ['Ebeveyn', 'Nasıl gittiğini görmek', 'Sakin, kısa, sayı yerine beceri'],
            ['Öğretmen', 'Sıradaki adımı bilmek', 'Tablo, filtre, dışa aktarma'],
          ]}
        />
        <p>Aynı bileşen iki kitlede de çalışır. Boyunu ve hareketini en yakın sağlayıcıdan öğrenir.</p>
      </Section>
    </Page>
  );
}
