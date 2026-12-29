---
description: "İlk iki dakika: tanış, şehrini seç, ilk damganı bas. Form ve hesap sorulmaz."
icon: hand
tone: welcome
keywords:
  - "Karşılama"
  - "örnek ekran"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Karşılama

[Bu ekranı Storybook'ta](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/ekranlar-karsilama--belge) telefon, tablet ve masaüstü boyunda deneyin.

## Canlı ekran

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-karsilama--default&viewMode=story&example=1&device=phone" %}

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

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Button</strong></td><td>Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir.</td><td><a href="../bilesenler/button.md">../bilesenler/button.md</a></td><td></td></tr><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="../bilesenler/card.md">../bilesenler/card.md</a></td><td></td></tr><tr><td><strong>Grid</strong></td><td>Eşit genişlikte parçaları kaba göre bir ya da birkaç sütuna dizen düzen.</td><td><a href="../bilesenler/grid.md">../bilesenler/grid.md</a></td><td></td></tr><tr><td><strong>Heading</strong></td><td>Ekranın, bölümün ya da kartın adı.</td><td><a href="../bilesenler/heading.md">../bilesenler/heading.md</a></td><td></td></tr><tr><td><strong>SafeAreaScreen</strong></td><td>Ekranın dış kabı: zemin rengi, güvenli alan payı, kenar boşluğu ve altta duran parça.</td><td><a href="../bilesenler/safe-area-screen.md">../bilesenler/safe-area-screen.md</a></td><td></td></tr><tr><td><strong>ScreenTransition</strong></td><td>Yeni ekranı pasaport sayfası gibi yana kaydırarak getirir, eskisini gönderir.</td><td><a href="../bilesenler/screen-transition.md">../bilesenler/screen-transition.md</a></td><td></td></tr><tr><td><strong>Stack</strong></td><td>Parçaları alt alta ya da yan yana, hep aynı boşluklarla dizer.</td><td><a href="../bilesenler/stack.md">../bilesenler/stack.md</a></td><td></td></tr><tr><td><strong>Stamp</strong></td><td>Biten bir şehrin damgası ve henüz basılmamış damganın yeri.</td><td><a href="../bilesenler/stamp.md">../bilesenler/stamp.md</a></td><td></td></tr><tr><td><strong>Text</strong></td><td>Başlık dışındaki her yazı: soru, metin, etiket, yardımcı cümle ve öğretilen kelime.</td><td><a href="../bilesenler/text.md">../bilesenler/text.md</a></td><td></td></tr><tr><td><strong>CharacterStage</strong></td><td>Tofy’nin sahnesi: on altı hareketinden birini bir kez oynatır ya da onu on bir pozdan birinde tutar.</td><td><a href="../bilesenler/character-stage.md">../bilesenler/character-stage.md</a></td><td></td></tr></tbody></table>

## Kod

Kopyalayın, verileri kendi verinizle değiştirin.

{% tabs %}

{% tab title="React" %}

{% code title="Welcome.tsx" %}
```tsx
import { useState, type ReactNode } from 'react';
import { Button, Card, Grid, Heading, SafeAreaScreen, ScreenTransition, Stack, Stamp, Text, CharacterStage, hasCharacter, useAtLeast, type ButtonProps, type CityName } from '@tofygo/react';

const cities = [
  { id: 'istanbul', name: 'Istanbul' },
  { id: 'london', name: 'London' },
  { id: 'new-york', name: 'New York' },
  { id: 'tokyo', name: 'Tokyo' },
] as const;

export interface WelcomeProps {
  /** İlk damga basıldıktan sonra. Pasaport ekranı açılır. */
  onDone: (city: CityName) => void;
}

/** İlk iki dakika: tanış, şehrini seç, ilk damganı bas. Form ve hesap sorulmaz. */
export function Welcome({ onDone }: WelcomeProps) {
  const [step, setStep] = useState<'hello' | 'where' | 'stamp'>('hello');
  const [city, setCity] = useState<(typeof cities)[number]>(cities[0]);
  const [stamped, setStamped] = useState(false);
  const wide = useAtLeast('lg');
  const roomy = useAtLeast('md');
  const tall = useAtLeast('md', 'height');
  const short = !useAtLeast('sm', 'height');
  // Tablette kartlar büyür ve sayfanın ortasında durur.
  const page = roomy && tall;
  // Kısa ekranda damga ve Tofy küçülür: ana buton kaydırmadan görünür.
  const large = useAtLeast(wide ? 'md' : 'lg', 'height');

  return (
    // “Open it”: pasaport Tofy'nin elinden kalkıp açılır, altından ikinci ekran çıkar.
    <ScreenTransition screenKey={step} kind={step === 'where' ? 'cover' : 'page'}>
      {step === 'hello' && (
        <Scene cover tone="welcome" title="Hi! I’m Tofy." text="I have a passport for you." action={{ children: 'Open it', onPress: () => setStep('where') }}>
          {/* Önce el sallar, sonra pasaportu uzatır. Söz ikisinde de doğrudur: pasaport henüz görünmüyorken “This is” denmez. */}
          <CharacterStage motion="hello" pose="welcome" size="fill" />
        </Scene>
      )}
      {step === 'where' && (
        // Açılan pasaportun sayfası: krem kâğıt.
        <SafeAreaScreen tone="record" width={page && wide ? 'wide' : 'default'} scroll>
          <Stack grow justify={page ? 'center' : 'start'} gap="lg">
            <Heading level={1} size="display">
              Where first?
            </Heading>
            {/* Dört kart yan yana ya da ikişer durur, biri alt satırda tek kalmaz. */}
            <Grid itemWidth="xs" maxColumns={wide || !page ? 4 : 2} gap={page ? 'md' : 'sm'}>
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
                    <Stamp city={next.id} size={page ? 'lg' : 'md'} decorative />
                    <Heading level={2} size="card" align="center">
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
        <Scene
          tone="finale"
          title={stamped ? `${city.name} is in your passport.` : 'Press your first stamp!'}
          action={stamped ? { children: 'Open passport', onPress: () => onDone(city.id) } : { children: 'Press', variant: 'accent', onPress: () => setStamped(true) }}
        >
          <Stack direction={short ? 'horizontal' : 'vertical'} align="center" justify="center" gap={large ? 'sm' : 'xs'} grow>
            <Stamp city={city.id} size={large ? 'xl' : 'lg'} state={stamped ? 'stamped' : 'empty'} animated={stamped} />
            {/* Damga oturur, Tofy zıplar, sonra şehrin eşyasıyla durur: simit, şemsiye, top, öğle yemeği. İkisi aynı boydadır. */}
            <CharacterStage motion={stamped ? 'stamp' : 'breathe'} pose={stamped ? city.id : undefined} delay={stamped ? 900 : 0} size={large ? 'lg' : 'md'} grounded alt="" />
          </Stack>
        </Scene>
      )}
    </ScreenTransition>
  );
}

interface SceneProps {
  /** Uygulamanın kapağı: dev pati izinin durduğu tek ekran. */
  cover?: boolean;
  tone: 'welcome' | 'finale';
  title: string;
  text?: string;
  action: ButtonProps;
  children: ReactNode;
}

/** Tek renk ekran: söz üstte, tek buton altta, kalan yer Tofy'nin. Geniş ekranda ve yatay telefonda söz ile buton solda durur. */
function Scene({ cover, tone, title, text, action, children }: SceneProps) {
  const wide = useAtLeast('lg');
  const long = useAtLeast('sm');
  const tall = useAtLeast('md', 'height');
  const short = !useAtLeast('sm', 'height');
  const words = (
    <Stack gap="xs">
      <Heading level={1} size={short ? 'title' : 'display'}>
        {title}
      </Heading>
      {text && <Text size="question">{text}</Text>}
    </Stack>
  );
  return (
    // Maskotu olmayan markada kapağı şehir penceresi doldurur.
    <SafeAreaScreen tone={tone} emblem={cover ? 'bottom-right' : undefined} city={cover && !hasCharacter ? 'istanbul' : undefined} width="wide" scroll>
      {wide || (long && short) ? (
        <Stack direction="horizontal" align="stretch" gap={short ? 'md' : 'none'} padding={tall ? 'xl' : 'sm'} grow>
          <Stack align="start" justify="center" gap={short ? 'md' : 'lg'} grow>
            {words}
            <Button size="xl" {...action} />
          </Stack>
          <Stack grow>{children}</Stack>
        </Stack>
      ) : (
        <Stack gap="md" grow>
          {words}
          <Stack gap={cover ? 'none' : 'md'} grow>
            {/* Maskotu olmayan markada da yer tutar: buton altta kalır. Kapakta Tofy butonun kenarına basar. */}
            <Stack grow>{children}</Stack>
            <Button size="xl" {...action} fullWidth />
          </Stack>
        </Stack>
      )}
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
import { Button, Card, Grid, Heading, SafeAreaScreen, ScreenTransition, Stack, Stamp, Text, CharacterStage, hasCharacter, useAtLeast, type ButtonProps, type CityName } from '@tofygo/react-native';

const cities = [
  { id: 'istanbul', name: 'Istanbul' },
  { id: 'london', name: 'London' },
  { id: 'new-york', name: 'New York' },
  { id: 'tokyo', name: 'Tokyo' },
] as const;

export interface WelcomeProps {
  /** İlk damga basıldıktan sonra. Pasaport ekranı açılır. */
  onDone: (city: CityName) => void;
}

/** İlk iki dakika: tanış, şehrini seç, ilk damganı bas. Form ve hesap sorulmaz. */
export function Welcome({ onDone }: WelcomeProps) {
  const [step, setStep] = useState<'hello' | 'where' | 'stamp'>('hello');
  const [city, setCity] = useState<(typeof cities)[number]>(cities[0]);
  const [stamped, setStamped] = useState(false);
  const wide = useAtLeast('lg');
  const roomy = useAtLeast('md');
  const tall = useAtLeast('md', 'height');
  const short = !useAtLeast('sm', 'height');
  // Tablette kartlar büyür ve sayfanın ortasında durur.
  const page = roomy && tall;
  // Kısa ekranda damga ve Tofy küçülür: ana buton kaydırmadan görünür.
  const large = useAtLeast(wide ? 'md' : 'lg', 'height');

  return (
    // “Open it”: pasaport Tofy'nin elinden kalkıp açılır, altından ikinci ekran çıkar.
    <ScreenTransition screenKey={step} kind={step === 'where' ? 'cover' : 'page'}>
      {step === 'hello' && (
        <Scene cover tone="welcome" title="Hi! I’m Tofy." text="I have a passport for you." action={{ children: 'Open it', onPress: () => setStep('where') }}>
          {/* Önce el sallar, sonra pasaportu uzatır. Söz ikisinde de doğrudur: pasaport henüz görünmüyorken “This is” denmez. */}
          <CharacterStage motion="hello" pose="welcome" size="fill" />
        </Scene>
      )}
      {step === 'where' && (
        // Açılan pasaportun sayfası: krem kâğıt.
        <SafeAreaScreen tone="record" width={page && wide ? 'wide' : 'default'} scroll>
          <Stack grow justify={page ? 'center' : 'start'} gap="lg">
            <Heading level={1} size="display">
              Where first?
            </Heading>
            {/* Dört kart yan yana ya da ikişer durur, biri alt satırda tek kalmaz. */}
            <Grid itemWidth="xs" maxColumns={wide || !page ? 4 : 2} gap={page ? 'md' : 'sm'}>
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
                    <Stamp city={next.id} size={page ? 'lg' : 'md'} decorative />
                    <Heading level={2} size="card" align="center">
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
        <Scene
          tone="finale"
          title={stamped ? `${city.name} is in your passport.` : 'Press your first stamp!'}
          action={stamped ? { children: 'Open passport', onPress: () => onDone(city.id) } : { children: 'Press', variant: 'accent', onPress: () => setStamped(true) }}
        >
          <Stack direction={short ? 'horizontal' : 'vertical'} align="center" justify="center" gap={large ? 'sm' : 'xs'} grow>
            <Stamp city={city.id} size={large ? 'xl' : 'lg'} state={stamped ? 'stamped' : 'empty'} animated={stamped} />
            {/* Damga oturur, Tofy zıplar, sonra şehrin eşyasıyla durur: simit, şemsiye, top, öğle yemeği. İkisi aynı boydadır. */}
            <CharacterStage motion={stamped ? 'stamp' : 'breathe'} pose={stamped ? city.id : undefined} delay={stamped ? 900 : 0} size={large ? 'lg' : 'md'} grounded alt="" />
          </Stack>
        </Scene>
      )}
    </ScreenTransition>
  );
}

interface SceneProps {
  /** Uygulamanın kapağı: dev pati izinin durduğu tek ekran. */
  cover?: boolean;
  tone: 'welcome' | 'finale';
  title: string;
  text?: string;
  action: ButtonProps;
  children: ReactNode;
}

/** Tek renk ekran: söz üstte, tek buton altta, kalan yer Tofy'nin. Geniş ekranda ve yatay telefonda söz ile buton solda durur. */
function Scene({ cover, tone, title, text, action, children }: SceneProps) {
  const wide = useAtLeast('lg');
  const long = useAtLeast('sm');
  const tall = useAtLeast('md', 'height');
  const short = !useAtLeast('sm', 'height');
  const words = (
    <Stack gap="xs">
      <Heading level={1} size={short ? 'title' : 'display'}>
        {title}
      </Heading>
      {text && <Text size="question">{text}</Text>}
    </Stack>
  );
  return (
    // Maskotu olmayan markada kapağı şehir penceresi doldurur.
    <SafeAreaScreen tone={tone} emblem={cover ? 'bottom-right' : undefined} city={cover && !hasCharacter ? 'istanbul' : undefined} width="wide" scroll>
      {wide || (long && short) ? (
        <Stack direction="horizontal" align="stretch" gap={short ? 'md' : 'none'} padding={tall ? 'xl' : 'sm'} grow>
          <Stack align="start" justify="center" gap={short ? 'md' : 'lg'} grow>
            {words}
            <Button size="xl" {...action} />
          </Stack>
          <Stack grow>{children}</Stack>
        </Stack>
      ) : (
        <Stack gap="md" grow>
          {words}
          <Stack gap={cover ? 'none' : 'md'} grow>
            {/* Maskotu olmayan markada da yer tutar: buton altta kalır. Kapakta Tofy butonun kenarına basar. */}
            <Stack grow>{children}</Stack>
            <Button size="xl" {...action} fullWidth />
          </Stack>
        </Stack>
      )}
    </SafeAreaScreen>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}
