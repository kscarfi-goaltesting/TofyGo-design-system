---
description: "Çocuğun üç sayfası: bugünkü şehir, pasaport ve yol. Kazanılan hiçbir şey eksilmez."
icon: passport
tone: finale
keywords:
  - "Pasaport"
  - "örnek ekran"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Pasaport

## Canlı ekran

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-pasaport--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-pasaport--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir. Ekrandaki veri örnektir.

## Bu ekranın kuralları

- Basılan damga hiç silinmez.
- Gidilmeyen şehir kilitli görünmez.
- Gelinmeyen gün boş kalır, eksik sayılmaz.

## Kullandığı bileşenler

Ekran 17 hazır bileşenden kurulur. Kendi rengi ve ölçüsü yoktur.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Button</strong></td><td>Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir.</td><td><a href="../bilesenler/button.md">../bilesenler/button.md</a></td><td></td></tr><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="../bilesenler/card.md">../bilesenler/card.md</a></td><td></td></tr><tr><td><strong>CityWindow</strong></td><td>Dev patinin dört parmağından dört şehrin göründüğü, dokununca içine girilen pencere.</td><td><a href="../bilesenler/city-window.md">../bilesenler/city-window.md</a></td><td></td></tr><tr><td><strong>Heading</strong></td><td>Ekranın, bölümün ya da kartın adı.</td><td><a href="../bilesenler/heading.md">../bilesenler/heading.md</a></td><td></td></tr><tr><td><strong>JourneyMap</strong></td><td>Şehirler arası yol: gezilen şehirler, çocuğun bulunduğu yer ve sıradaki durak.</td><td><a href="../bilesenler/journey-map.md">../bilesenler/journey-map.md</a></td><td></td></tr><tr><td><strong>LearningImage</strong></td><td>Sorunun ya da metnin büyük görseli ve altındaki tek cümle.</td><td><a href="../bilesenler/learning-image.md">../bilesenler/learning-image.md</a></td><td></td></tr><tr><td><strong>Logo</strong></td><td>TofyGo logosu: biçimi marka dosyasından, rengi bulunduğu yüzeyden gelir.</td><td><a href="../bilesenler/logo.md">../bilesenler/logo.md</a></td><td></td></tr><tr><td><strong>NavigationBar</strong></td><td>Uygulamanın ana sayfaları arasında geçiş yapan, ekranın altında duran menü.</td><td><a href="../bilesenler/navigation-bar.md">../bilesenler/navigation-bar.md</a></td><td></td></tr><tr><td><strong>PageHeader</strong></td><td>Ekranın adı, geri butonu ve en fazla bir yan iş.</td><td><a href="../bilesenler/page-header.md">../bilesenler/page-header.md</a></td><td></td></tr><tr><td><strong>PassportPage</strong></td><td>Pasaportun bir sayfası: basılan damgalar ve sıradaki şehirlerin yerleri.</td><td><a href="../bilesenler/passport-page.md">../bilesenler/passport-page.md</a></td><td></td></tr><tr><td><strong>SkillProgress</strong></td><td>Bir şehrin dört becerisini patinin dört parmağıyla gösterir.</td><td><a href="../bilesenler/skill-progress.md">../bilesenler/skill-progress.md</a></td><td></td></tr><tr><td><strong>SafeAreaScreen</strong></td><td>Ekranın dış kabı: zemin rengi, güvenli alan payı, kenar boşluğu ve altta duran parça.</td><td><a href="../bilesenler/safe-area-screen.md">../bilesenler/safe-area-screen.md</a></td><td></td></tr><tr><td><strong>SideNavigation</strong></td><td>iPad ve masaüstünde ekranın solunda duran, ana sayfalar arasında geçiş yapan menü.</td><td><a href="../bilesenler/side-navigation.md">../bilesenler/side-navigation.md</a></td><td></td></tr><tr><td><strong>Stack</strong></td><td>Parçaları alt alta ya da yan yana, hep aynı boşluklarla dizer.</td><td><a href="../bilesenler/stack.md">../bilesenler/stack.md</a></td><td></td></tr><tr><td><strong>Text</strong></td><td>Başlık dışındaki her yazı: soru, metin, etiket, yardımcı cümle ve öğretilen kelime.</td><td><a href="../bilesenler/text.md">../bilesenler/text.md</a></td><td></td></tr><tr><td><strong>CharacterStage</strong></td><td>Tofy’nin sahnesi: on altı hareketinden birini bir kez oynatır ya da onu on bir pozdan birinde tutar.</td><td><a href="../bilesenler/character-stage.md">../bilesenler/character-stage.md</a></td><td></td></tr><tr><td><strong>VisitedDays</strong></td><td>Bu haftanın yedi gününü izlerle, bugüne kadarki toplam günü yazıyla gösterir.</td><td><a href="../bilesenler/visited-days.md">../bilesenler/visited-days.md</a></td><td></td></tr></tbody></table>

## Kod

Kopyalayın, verileri kendi verinizle değiştirin.

{% tabs %}

{% tab title="React" %}

{% code title="Passport.tsx" %}
```tsx
import { useState, type ReactNode } from 'react';
import { HomeIcon, MyJourneyIcon, PassportIcon } from '@tofygo/icons';
import { Button, Card, CityWindow, Heading, JourneyMap, LearningImage, Logo, NavigationBar, PageHeader, PassportPage, SkillProgress, SafeAreaScreen, SideNavigation, Stack, Text, CharacterStage, useAtLeast, VisitedDays, type CityName, type DayString, type Skill } from '@tofygo/react';

const pages = [
  { id: 'today', label: 'Today', icon: HomeIcon },
  { id: 'passport', label: 'Passport', icon: PassportIcon },
  { id: 'journey', label: 'Journey', icon: MyJourneyIcon },
];

export interface PassportProps {
  /** Yolun durakları, gezilme sırasıyla. `stampedOn`: damganın basıldığı gün. */
  stops: { id: CityName; name: string; stampedOn?: string }[];
  /** Çocuğun bulunduğu şehir. Öncekilerin damgası basılmıştır. */
  current: CityName;
  /** O şehrin sahnesinde ne göründüğü, tek cümle. */
  view: string;
  /** Bu şehirde biten beceriler ve sıradaki. */
  skills: { reading?: boolean; listening?: boolean; speaking?: boolean; writing?: boolean };
  next: { skill: Skill; title: string; action: string };
  /** Son girişten sonra kazanılan damga. Pasaport ilk açılınca gözün önünde basılır. */
  newStamp?: CityName;
  days: DayString[];
  today: DayString;
  totalDays: number;
  onStart: () => void;
}

/** Çocuğun üç sayfası: bugünkü şehir, pasaport ve yol. Kazanılan hiçbir şey eksilmez. */
export function Passport({ stops, current, view, skills, next, newStamp, days, today, totalDays, onStart }: PassportProps) {
  const wide = useAtLeast('lg');
  // Pencere 480 px altında şehir göstermez. Telefonda onun yerine şehrin sahnesi durur.
  const hasWindow = useAtLeast('md');
  const [page, setPage] = useState('passport');
  const [stop, setStop] = useState<string>(current);
  const [isInside, setInside] = useState(false);
  const [isFresh, setFresh] = useState(true);
  const city = stops.find(({ id }) => id === current)!;
  const reached = stops.indexOf(city);
  const enter = () => setInside(true);
  const open = (id: string) => {
    setPage(id);
    setFresh(false);
  };
  const menu = { items: pages, value: page, onChange: open };
  const screen = { scroll: true, footer: wide ? undefined : <NavigationBar {...menu} /> };

  return (
    <Stack direction="horizontal" align="stretch" gap="none" grow>
      {wide && <SideNavigation {...menu} header={<Logo size="sm" />} />}
      {page === 'today' && (
        <SafeAreaScreen key="today" width="wide" {...screen}>
          {isInside ? (
            <Moment
              wide={wide}
              title={next.title}
              art={
                <Stack grow align="center" justify="center">
                  <SkillProgress size="xl" skills={skills} current={next.skill} city={city.name} showLabels />
                </Stack>
              }
              action={
                <Button fullWidth={!wide} onPress={onStart}>
                  {next.action}
                </Button>
              }
            />
          ) : (
            <Moment
              wide={wide}
              title={`You are in ${city.name}.`}
              art={hasWindow ? <CityWindow city={current} label={`Open ${city.name}`} size="xl" onEnter={enter} /> : <LearningImage scene={current} alt={view} />}
              note={
                hasWindow ? (
                  <Stack direction="horizontal" align="center" gap="sm">
                    <SkillProgress skills={skills} current={next.skill} />
                    <Text size="question">{next.title}</Text>
                  </Stack>
                ) : (
                  <Card size="md">
                    <Stack gap="xs">
                      <Text size="question">{next.title}</Text>
                      <Stack direction="horizontal" align="center" justify="between" gap="xs">
                        <SkillProgress size="lg" skills={skills} current={next.skill} />
                        <CharacterStage motion="breathe" size="md" alt="" />
                      </Stack>
                    </Stack>
                  </Card>
                )
              }
              action={
                <Button fullWidth={!wide} onPress={enter}>
                  {`Open ${city.name}`}
                </Button>
              }
            />
          )}
        </SafeAreaScreen>
      )}
      {page === 'passport' && (
        <SafeAreaScreen key="passport" tone="record" width="wide" {...screen}>
          <PageHeader size={wide ? 'lg' : 'md'} title="My passport" />
          <PassportPage
            title="First trip"
            stamps={stops.slice(0, 4).map(({ id, stampedOn }, index) => ({ city: id, stamped: index < reached, note: stampedOn }))}
            newStamp={isFresh ? newStamp : undefined}
            onPressStamp={(pressed) => {
              setStop(pressed);
              open('journey');
            }}
          />
          {/* Boş yer sıradaki şehirdir. Tek ana buton onun altındadır ve oraya götürür. */}
          <Button fullWidth={!wide} onPress={() => open('today')}>
            {`Open ${city.name}`}
          </Button>
          <VisitedDays days={days} today={today} total={totalDays} size={wide ? 'lg' : 'md'} />
        </SafeAreaScreen>
      )}
      {page === 'journey' && (
        <SafeAreaScreen key="journey" tone="brand" width="wide" {...screen}>
          <PageHeader size={wide ? 'lg' : 'md'} title="My journey" />
          <JourneyMap label="My journey" stops={stops.map(({ id, name }) => ({ id, name, city: id }))} current={stop} reached={current} onPressStop={setStop} />
        </SafeAreaScreen>
      )}
    </Stack>
  );
}

/** Başlık boş köşede, şehir altında, tek ana buton en altta. Geniş ekranda söz solda, şehir sağdadır. */
function Moment({ wide, title, art, note, action }: { wide: boolean; title: string; art: ReactNode; note?: ReactNode; action: ReactNode }) {
  const heading = (
    <Heading level={1} size="display">
      {title}
    </Heading>
  );
  if (wide)
    return (
      <Stack grow direction="horizontal" align="center" justify="between" gap="xl">
        <Stack gap="lg" align="start">
          {heading}
          {note}
          {action}
        </Stack>
        {art}
      </Stack>
    );
  return (
    <Stack grow justify="between" gap="md">
      <Stack grow gap="md">
        {heading}
        {art}
        {note}
      </Stack>
      {action}
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Passport.tsx" %}
```tsx
import { useState, type ReactNode } from 'react';
import { HomeIcon, MyJourneyIcon, PassportIcon } from '@tofygo/icons';
import { Button, Card, CityWindow, Heading, JourneyMap, LearningImage, Logo, NavigationBar, PageHeader, PassportPage, SkillProgress, SafeAreaScreen, SideNavigation, Stack, Text, CharacterStage, useAtLeast, VisitedDays, type CityName, type DayString, type Skill } from '@tofygo/react-native';

const pages = [
  { id: 'today', label: 'Today', icon: HomeIcon },
  { id: 'passport', label: 'Passport', icon: PassportIcon },
  { id: 'journey', label: 'Journey', icon: MyJourneyIcon },
];

export interface PassportProps {
  /** Yolun durakları, gezilme sırasıyla. `stampedOn`: damganın basıldığı gün. */
  stops: { id: CityName; name: string; stampedOn?: string }[];
  /** Çocuğun bulunduğu şehir. Öncekilerin damgası basılmıştır. */
  current: CityName;
  /** O şehrin sahnesinde ne göründüğü, tek cümle. */
  view: string;
  /** Bu şehirde biten beceriler ve sıradaki. */
  skills: { reading?: boolean; listening?: boolean; speaking?: boolean; writing?: boolean };
  next: { skill: Skill; title: string; action: string };
  /** Son girişten sonra kazanılan damga. Pasaport ilk açılınca gözün önünde basılır. */
  newStamp?: CityName;
  days: DayString[];
  today: DayString;
  totalDays: number;
  onStart: () => void;
}

/** Çocuğun üç sayfası: bugünkü şehir, pasaport ve yol. Kazanılan hiçbir şey eksilmez. */
export function Passport({ stops, current, view, skills, next, newStamp, days, today, totalDays, onStart }: PassportProps) {
  const wide = useAtLeast('lg');
  // Pencere 480 px altında şehir göstermez. Telefonda onun yerine şehrin sahnesi durur.
  const hasWindow = useAtLeast('md');
  const [page, setPage] = useState('passport');
  const [stop, setStop] = useState<string>(current);
  const [isInside, setInside] = useState(false);
  const [isFresh, setFresh] = useState(true);
  const city = stops.find(({ id }) => id === current)!;
  const reached = stops.indexOf(city);
  const enter = () => setInside(true);
  const open = (id: string) => {
    setPage(id);
    setFresh(false);
  };
  const menu = { items: pages, value: page, onChange: open };
  const screen = { scroll: true, footer: wide ? undefined : <NavigationBar {...menu} /> };

  return (
    <Stack direction="horizontal" align="stretch" gap="none" grow>
      {wide && <SideNavigation {...menu} header={<Logo size="sm" />} />}
      {page === 'today' && (
        <SafeAreaScreen key="today" width="wide" {...screen}>
          {isInside ? (
            <Moment
              wide={wide}
              title={next.title}
              art={
                <Stack grow align="center" justify="center">
                  <SkillProgress size="xl" skills={skills} current={next.skill} city={city.name} showLabels />
                </Stack>
              }
              action={
                <Button fullWidth={!wide} onPress={onStart}>
                  {next.action}
                </Button>
              }
            />
          ) : (
            <Moment
              wide={wide}
              title={`You are in ${city.name}.`}
              art={hasWindow ? <CityWindow city={current} label={`Open ${city.name}`} size="xl" onEnter={enter} /> : <LearningImage scene={current} alt={view} />}
              note={
                hasWindow ? (
                  <Stack direction="horizontal" align="center" gap="sm">
                    <SkillProgress skills={skills} current={next.skill} />
                    <Text size="question">{next.title}</Text>
                  </Stack>
                ) : (
                  <Card size="md">
                    <Stack gap="xs">
                      <Text size="question">{next.title}</Text>
                      <Stack direction="horizontal" align="center" justify="between" gap="xs">
                        <SkillProgress size="lg" skills={skills} current={next.skill} />
                        <CharacterStage motion="breathe" size="md" alt="" />
                      </Stack>
                    </Stack>
                  </Card>
                )
              }
              action={
                <Button fullWidth={!wide} onPress={enter}>
                  {`Open ${city.name}`}
                </Button>
              }
            />
          )}
        </SafeAreaScreen>
      )}
      {page === 'passport' && (
        <SafeAreaScreen key="passport" tone="record" width="wide" {...screen}>
          <PageHeader size={wide ? 'lg' : 'md'} title="My passport" />
          <PassportPage
            title="First trip"
            stamps={stops.slice(0, 4).map(({ id, stampedOn }, index) => ({ city: id, stamped: index < reached, note: stampedOn }))}
            newStamp={isFresh ? newStamp : undefined}
            onPressStamp={(pressed) => {
              setStop(pressed);
              open('journey');
            }}
          />
          {/* Boş yer sıradaki şehirdir. Tek ana buton onun altındadır ve oraya götürür. */}
          <Button fullWidth={!wide} onPress={() => open('today')}>
            {`Open ${city.name}`}
          </Button>
          <VisitedDays days={days} today={today} total={totalDays} size={wide ? 'lg' : 'md'} />
        </SafeAreaScreen>
      )}
      {page === 'journey' && (
        <SafeAreaScreen key="journey" tone="brand" width="wide" {...screen}>
          <PageHeader size={wide ? 'lg' : 'md'} title="My journey" />
          <JourneyMap label="My journey" stops={stops.map(({ id, name }) => ({ id, name, city: id }))} current={stop} reached={current} onPressStop={setStop} />
        </SafeAreaScreen>
      )}
    </Stack>
  );
}

/** Başlık boş köşede, şehir altında, tek ana buton en altta. Geniş ekranda söz solda, şehir sağdadır. */
function Moment({ wide, title, art, note, action }: { wide: boolean; title: string; art: ReactNode; note?: ReactNode; action: ReactNode }) {
  const heading = (
    <Heading level={1} size="display">
      {title}
    </Heading>
  );
  if (wide)
    return (
      <Stack grow direction="horizontal" align="center" justify="between" gap="xl">
        <Stack gap="lg" align="start">
          {heading}
          {note}
          {action}
        </Stack>
        {art}
      </Stack>
    );
  return (
    <Stack grow justify="between" gap="md">
      <Stack grow gap="md">
        {heading}
        {art}
        {note}
      </Stack>
      {action}
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}
