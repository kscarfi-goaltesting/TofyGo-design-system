import { useState } from 'react';
import { AccessibilityIcon, CloseIcon } from '@ds/icons';
import { AnswerOption, Button, IconButton, Stack, TextField } from '@ds/react';
import { useTokenMeta } from '../doc/data.ts';
import { List, PageRules, Table } from '../doc/kit.tsx';
import { DocLink, Hero, Page, Section } from '../doc/layout.tsx';
import { Live } from '../doc/story.tsx';
import { plainCode } from '../doc/tables.tsx';

export function AccessibilityPage() {
  const tokens = useTokenMeta();
  const [outline, setOutline] = useState(true);
  return (
    <Page
      hero={
        <Hero tone="success" group="Temeller" title="Erişilebilirlik" icon={AccessibilityIcon}>
          <p>Görmeyen, duymayan, eli titreyen, yavaş okuyan çocuk da aynı yolculukta.</p>
        </Hero>
      }
    >
      <Section id="sinir" title="Alt sınır" lead="WCAG 2.2 AA başlangıçtır. Çocuklar için birkaç yerde daha yükseğe koyduk.">
        <Table
          title="TofyGo'nun sınırları"
          head={['Konu', 'Sınır', 'Nasıl denetlenir']}
          rows={[
            ['Yazı kontrastı', 'En az 4,5 : 1', `Her derlemede, dört modda. ${tokens.length > 0 ? 'Biri düşerse derleme durur.' : ''}`],
            ['İkon ve kenar', 'En az 3 : 1', 'Aynı hesapta'],
            ['Dokunma alanı', 'En az 48 × 48 px, araları 8 px', 'Her hikâyede ölçülür. Tek parça duranlar ayrı listededir'],
            ['En küçük yazı', '15 px, gövde 18 px', 'Token listesinde'],
            ['Yazı büyütme', "%200'de taşma yok", 'Her hikâyede, 320 px genişlikte'],
            ['Renk', 'Tek başına anlam taşımaz', 'Gri tonda ve üç renk körlüğünde ölçülür'],
            ['Klavye', 'Her iş yapılır, odak görünür', 'Bileşen testleri'],
            ['Hareket', 'Azaltılabilir, saniyede en çok üç parlama', 'Test ve gözle'],
            ['Ekran okuyucu', 'Ad, rol ve durum söylenir', <>axe her hikâyede. Gerçek cihaz <DocLink to="temel-ekran-okuyucu--belge">elle denetim listesiyle</DocLink></>],
          ]}
        />
      </Section>

      <Section id="odak" title="Odak" lead="Tab tuşuna basın. Halka 4 px kalın, 3 px uzaktadır ve yalnızca klavyede görünür.">
        <Live audience="child">
          <Stack gap="md">
            <Button>Continue</Button>
            <AnswerOption value="dog" label="A dog" />
            <TextField label="Class name" />
          </Stack>
        </Live>
      </Section>

      <Section id="dokunma" title="Dokunma alanı" lead="Kesik çizgi, parmağın basabileceği yeri gösterir. Küçük görünen kontrolün alanı küçük değildir. İki alanın arası en az 8 px'tir.">
        <Button size="sm" variant="quiet" onPress={() => setOutline((on) => !on)}>
          {outline ? 'Alanı gizle' : 'Alanı göster'}
        </Button>
        <Live audience="adult">
          <div className="doc-touch" data-hidden={!outline || undefined}>
            {(['xs', 'sm', 'md'] as const).map((size) => (
              <span key={size} className="doc-touch__item">
                <IconButton size={size} icon={CloseIcon} label={`Close, ${size}`} />
                <span>{size}</span>
              </span>
            ))}
          </div>
        </Live>
      </Section>

      <Section id="ses" title="Sesin karşılığı">
        <List
          items={[
            'Her sesin yanında görünen bir işaret var: dalga, tik, dönen ok, damga.',
            'Dinleme sorusunda metin her zaman açılabilir.',
            'Konuşma zorunlu değildir. Mikrofon yoksa ya da çocuk konuşamıyorsa soru geçilir.',
            'Titreşim hiçbir zaman tek haber değildir.',
          ]}
        />
      </Section>

      <Section id="kurallar" title="Doğru ve yanlış">
        <PageRules
          rules={[
            {
              do: 'Sonuç renk, ikon ve kelimeyle anlatılıyor.',
              dont: 'Sonuç yalnızca renkle anlatılıyor.',
              why: 'Bazı çocuklar kırmızı ile yeşili ayırt edemez. Onlara yalnızca renk bir şey söylemez.',
              good: <AnswerOption value="a" label="A dog" status="correct" />,
              bad: <div className="doc-bad-answer">A dog</div>,
            },
            {
              do: 'Alanın adı hep görünür.',
              dont: 'Alanın adı yalnızca içindeki soluk yazıda.',
              why: 'Çocuk yazmaya başlayınca soluk yazı kaybolur, ne istendiği unutulur.',
              good: <TextField label="Class name" placeholder="4-B" />,
              bad: <TextField label="Class name" hideLabel placeholder="Class name" />,
            },
          ]}
        />
      </Section>

      <Section id="kendin" title="Kendi ekranınızı denetleyin">
        <List
          items={[
            'Yalnızca klavyeyle bir soruyu baştan sona çözün.',
            'Araç çubuğundan “Gri ton” seçin. Her şey hâlâ anlaşılıyor mu?',
            "Yazıyı %200 yapın, sayfayı 320 px'e daraltın. Yana kaydırma çıkıyor mu?",
            'Hareketi azaltın. Kazanım hâlâ görünüyor mu?',
            'Telefonda VoiceOver ya da TalkBack açın, gözünüzü kapatın, bir soru çözün.',
          ].map((text) => plainCode(text))}
        />
        <p>Otomatik denetim bütün sorunları bulmaz. Kalanı için bu beş adım gerekir.</p>
        <p>
          Son adımda ne yapılacağı ve ne duyulacağı yazılıdır: <DocLink to="temel-ekran-okuyucu--belge">Ekran okuyucu denetimi</DocLink>.
        </p>
      </Section>
    </Page>
  );
}
