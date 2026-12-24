---
description: "İlk iki dakika: tanış, şehrini seç, ilk damganı bas. Form ve hesap sorulmaz."
icon: hand
tone: dusk
keywords:
  - "Karşılama"
  - "örnek ekran"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Karşılama

## Canlı ekran

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-karsilama--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-karsilama--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir. Ekrandaki veri örnektir.

## Bu ekranın kuralları

- Çocuktan ad, okul ya da adres istenmez.
- Her adımda tek ana buton vardır.
- İlk damga hemen basılır; çocuk yolculuğun nereye gittiğini görür.

## Kullandığı bileşenler

Ekran 10 hazır bileşenden kurulur. Kendi rengi ve ölçüsü yoktur.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Button</strong></td><td>Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir.</td><td><a href="../bilesenler/button.md">../bilesenler/button.md</a></td><td></td></tr><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="../bilesenler/card.md">../bilesenler/card.md</a></td><td></td></tr><tr><td><strong>Grid</strong></td><td>Eşit genişlikte parçaları kaba göre bir ya da birkaç sütuna dizen düzen.</td><td><a href="../bilesenler/grid.md">../bilesenler/grid.md</a></td><td></td></tr><tr><td><strong>Heading</strong></td><td>Ekranın, bölümün ya da kartın adı.</td><td><a href="../bilesenler/heading.md">../bilesenler/heading.md</a></td><td></td></tr><tr><td><strong>SafeAreaScreen</strong></td><td>Ekranın dış kabı: zemin rengi, güvenli alan payı, kenar boşluğu ve altta duran parça.</td><td><a href="../bilesenler/safe-area-screen.md">../bilesenler/safe-area-screen.md</a></td><td></td></tr><tr><td><strong>ScreenTransition</strong></td><td>Yeni ekranı pasaport sayfası gibi yana kaydırarak getirir, eskisini gönderir.</td><td><a href="../bilesenler/screen-transition.md">../bilesenler/screen-transition.md</a></td><td></td></tr><tr><td><strong>Stack</strong></td><td>Parçaları alt alta ya da yan yana, hep aynı boşluklarla dizer.</td><td><a href="../bilesenler/stack.md">../bilesenler/stack.md</a></td><td></td></tr><tr><td><strong>Stamp</strong></td><td>Biten bir şehrin damgası ve henüz basılmamış damganın yeri.</td><td><a href="../bilesenler/stamp.md">../bilesenler/stamp.md</a></td><td></td></tr><tr><td><strong>Text</strong></td><td>Başlık dışındaki her yazı: soru, metin, etiket, yardımcı cümle ve öğretilen kelime.</td><td><a href="../bilesenler/text.md">../bilesenler/text.md</a></td><td></td></tr><tr><td><strong>TofyStage</strong></td><td>Tofy’nin sahnesi: on altı hareketinden birini doğru yerde ve bir kez oynatır.</td><td><a href="../bilesenler/tofy-stage.md">../bilesenler/tofy-stage.md</a></td><td></td></tr></tbody></table>

## Kod

Kopyalayın, verileri kendi verinizle değiştirin.

{% tabs %}

{% tab title="React" %}

{% code title="Welcome.tsx" %}
```tsx
import { useState, type ReactNode } from 'react';
import { Button, Card, Grid, Heading, SafeAreaScreen, ScreenTransition, Stack, Stamp, Text, TofyStage, useAtLeast, type ButtonProps, type CityName } from '@tofygo/react';

const cities: { id: CityName; name: string }[] = [
  { id: 'istanbul', name: 'Istanbul' },
  { id: 'london', name: 'London' },
  { id: 'new-york', name: 'New York' },
  { id: 'tokyo', name: 'Tokyo' },
];

export interface WelcomeProps {
  /** İlk damga basıldıktan sonra. Pasaport ekranı açılır. */
  onDone: (city: CityName) => void;
}

/** İlk iki dakika: tanış, şehrini seç, ilk damganı bas. Form ve hesap sorulmaz. */
export function Welcome({ onDone }: WelcomeProps) {
  const [step, setStep] = useState<'hello' | 'where' | 'stamp'>('hello');
  const [city, setCity] = useState(cities[0]!);
  const [stamped, setStamped] = useState(false);

  return (
    <ScreenTransition screenKey={step}>
      {step === 'hello' && (
        <Moment tone="dusk" art={<TofyStage motion="hello" size="lg" />} title="Hi! I'm Tofy." text="This is your passport." action={{ children: 'Open it', onPress: () => setStep('where') }} />
      )}
      {step === 'where' && (
        <SafeAreaScreen paw="bottom-right" scroll>
          <Stack grow justify="center" gap="lg">
            <Heading level={1} size="display">
              Where first?
            </Heading>
            <Grid itemWidth="xs" maxColumns={4} gap="sm">
              {cities.map((next) => (
                <Card
                  key={next.id}
                  accessibilityLabel={next.name}
                  onPress={() => {
                    setCity(next);
                    setStep('stamp');
                  }}
                >
                  <Stack align="center">
                    <Stamp city={next.id} decorative />
                    <Heading level={2} size="card">
                      {next.name}
                    </Heading>
                  </Stack>
                </Card>
              ))}
            </Grid>
          </Stack>
        </SafeAreaScreen>
      )}
      {step === 'stamp' && (
        <Moment
          tone="night"
          art={<Stamp city={city.id} size="xl" state={stamped ? 'stamped' : 'empty'} animated={stamped} />}
          title={stamped ? `${city.name} is in your passport.` : 'Press your first stamp!'}
          action={stamped ? { children: 'Open passport', onPress: () => onDone(city.id) } : { children: 'Press', variant: 'accent', onPress: () => setStamped(true) }}
        />
      )}
    </ScreenTransition>
  );
}

/** Tek renk ekran: ortada çizim ve söz, altta tek buton. Geniş ekranda buton sözün hemen altındadır. */
function Moment({ tone, art, title, text, action }: { tone: 'dusk' | 'night'; art: ReactNode; title: string; text?: string; action: ButtonProps }) {
  const wide = useAtLeast('md');
  return (
    <SafeAreaScreen tone={tone} paw="top-right" scroll>
      <Stack grow justify="center" gap="lg">
        <Stack grow={!wide} align="center" justify="center" gap="md">
          {art}
          <Heading level={1} size="display" align="center">
            {title}
          </Heading>
          {text && (
            <Text size="question" align="center">
              {text}
            </Text>
          )}
        </Stack>
        <Stack align={wide ? 'center' : 'stretch'}>
          <Button {...action} fullWidth={!wide} />
        </Stack>
      </Stack>
    </SafeAreaScreen>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Welcome.tsx" %}
```tsx
import { useState, type ReactNode } from 'react';
import { Button, Card, Grid, Heading, SafeAreaScreen, ScreenTransition, Stack, Stamp, Text, TofyStage, useAtLeast, type ButtonProps, type CityName } from '@tofygo/react-native';

const cities: { id: CityName; name: string }[] = [
  { id: 'istanbul', name: 'Istanbul' },
  { id: 'london', name: 'London' },
  { id: 'new-york', name: 'New York' },
  { id: 'tokyo', name: 'Tokyo' },
];

export interface WelcomeProps {
  /** İlk damga basıldıktan sonra. Pasaport ekranı açılır. */
  onDone: (city: CityName) => void;
}

/** İlk iki dakika: tanış, şehrini seç, ilk damganı bas. Form ve hesap sorulmaz. */
export function Welcome({ onDone }: WelcomeProps) {
  const [step, setStep] = useState<'hello' | 'where' | 'stamp'>('hello');
  const [city, setCity] = useState(cities[0]!);
  const [stamped, setStamped] = useState(false);

  return (
    <ScreenTransition screenKey={step}>
      {step === 'hello' && (
        <Moment tone="dusk" art={<TofyStage motion="hello" size="lg" />} title="Hi! I'm Tofy." text="This is your passport." action={{ children: 'Open it', onPress: () => setStep('where') }} />
      )}
      {step === 'where' && (
        <SafeAreaScreen paw="bottom-right" scroll>
          <Stack grow justify="center" gap="lg">
            <Heading level={1} size="display">
              Where first?
            </Heading>
            <Grid itemWidth="xs" maxColumns={4} gap="sm">
              {cities.map((next) => (
                <Card
                  key={next.id}
                  accessibilityLabel={next.name}
                  onPress={() => {
                    setCity(next);
                    setStep('stamp');
                  }}
                >
                  <Stack align="center">
                    <Stamp city={next.id} decorative />
                    <Heading level={2} size="card">
                      {next.name}
                    </Heading>
                  </Stack>
                </Card>
              ))}
            </Grid>
          </Stack>
        </SafeAreaScreen>
      )}
      {step === 'stamp' && (
        <Moment
          tone="night"
          art={<Stamp city={city.id} size="xl" state={stamped ? 'stamped' : 'empty'} animated={stamped} />}
          title={stamped ? `${city.name} is in your passport.` : 'Press your first stamp!'}
          action={stamped ? { children: 'Open passport', onPress: () => onDone(city.id) } : { children: 'Press', variant: 'accent', onPress: () => setStamped(true) }}
        />
      )}
    </ScreenTransition>
  );
}

/** Tek renk ekran: ortada çizim ve söz, altta tek buton. Geniş ekranda buton sözün hemen altındadır. */
function Moment({ tone, art, title, text, action }: { tone: 'dusk' | 'night'; art: ReactNode; title: string; text?: string; action: ButtonProps }) {
  const wide = useAtLeast('md');
  return (
    <SafeAreaScreen tone={tone} paw="top-right" scroll>
      <Stack grow justify="center" gap="lg">
        <Stack grow={!wide} align="center" justify="center" gap="md">
          {art}
          <Heading level={1} size="display" align="center">
            {title}
          </Heading>
          {text && (
            <Text size="question" align="center">
              {text}
            </Text>
          )}
        </Stack>
        <Stack align={wide ? 'center' : 'stretch'}>
          <Button {...action} fullWidth={!wide} />
        </Stack>
      </Stack>
    </SafeAreaScreen>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}
