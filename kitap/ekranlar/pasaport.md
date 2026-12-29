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

[Bu ekranı Storybook'ta](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/ekranlar-pasaport--belge) telefon, tablet ve masaüstü boyunda deneyin.

## Canlı ekran

### İlk hâli

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-pasaport--default&viewMode=story&example=1&device=phone" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-pasaport--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

### Yeni damgayla

Yeni damga yokken pasaport: çocuğun bastığı izler yerindedir, sıradaki şehir bekler.

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-pasaport--stamped&viewMode=story&example=1&device=phone" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-pasaport--stamped&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

### Ekran açılmayınca

İnternet var ama pasaport açılmadı. “Try again” butonuna basın: buton bekler, sonra sayfa açılır.

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-pasaport--not-loaded&viewMode=story&example=1&device=phone" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-pasaport--not-loaded&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir. Ekrandaki veri örnektir.

## Bu ekranın kuralları

- Basılan damga hiç silinmez.
- Gidilmeyen şehir kilitli görünmez.
- Gelinmeyen gün boş kalır, eksik sayılmaz.

## Kullandığı bileşenler

Ekran 20 hazır bileşenden kurulur. Kendi rengi ve ölçüsü yoktur.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Button</strong></td><td>Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir.</td><td><a href="../bilesenler/button.md">../bilesenler/button.md</a></td><td></td></tr><tr><td><strong>CityWindow</strong></td><td>Dev patinin dört parmağından dört şehrin göründüğü, dokununca içine girilen pencere.</td><td><a href="../bilesenler/city-window.md">../bilesenler/city-window.md</a></td><td></td></tr><tr><td><strong>Heading</strong></td><td>Ekranın, bölümün ya da kartın adı.</td><td><a href="../bilesenler/heading.md">../bilesenler/heading.md</a></td><td></td></tr><tr><td><strong>Icon</strong></td><td>Bir işi, bir nesneyi ya da bir durumu tek bakışta anlatan küçük çizim.</td><td><a href="../bilesenler/icon.md">../bilesenler/icon.md</a></td><td></td></tr><tr><td><strong>JourneyMap</strong></td><td>Şehirler arası yol: gezilen şehirler, çocuğun bulunduğu yer ve sıradaki durak.</td><td><a href="../bilesenler/journey-map.md">../bilesenler/journey-map.md</a></td><td></td></tr><tr><td><strong>LearningImage</strong></td><td>Sorunun ya da metnin büyük görseli ve altındaki tek cümle.</td><td><a href="../bilesenler/learning-image.md">../bilesenler/learning-image.md</a></td><td></td></tr><tr><td><strong>Logo</strong></td><td>TofyGo logosu: biçimi marka dosyasından, rengi bulunduğu yüzeyden gelir.</td><td><a href="../bilesenler/logo.md">../bilesenler/logo.md</a></td><td></td></tr><tr><td><strong>NavigationBar</strong></td><td>Uygulamanın ana sayfaları arasında geçiş yapan, ekranın altında duran menü.</td><td><a href="../bilesenler/navigation-bar.md">../bilesenler/navigation-bar.md</a></td><td></td></tr><tr><td><strong>OfflineState</strong></td><td>Bağlantı olmadığını ya da sayfanın açılmadığını kimseyi suçlamadan söyler ve yeniden denetir.</td><td><a href="../bilesenler/offline-state.md">../bilesenler/offline-state.md</a></td><td></td></tr><tr><td><strong>PageHeader</strong></td><td>Ekranın adı, geri butonu ve en fazla bir yan iş; çocuğun ana sayfasında yanında Tofy durur.</td><td><a href="../bilesenler/page-header.md">../bilesenler/page-header.md</a></td><td></td></tr><tr><td><strong>PassportPage</strong></td><td>Pasaportun bir sayfası: basılan damgalar ve sıradaki şehirlerin yerleri.</td><td><a href="../bilesenler/passport-page.md">../bilesenler/passport-page.md</a></td><td></td></tr><tr><td><strong>SafeAreaScreen</strong></td><td>Ekranın dış kabı: zemin rengi, güvenli alan payı, kenar boşluğu ve altta duran parça.</td><td><a href="../bilesenler/safe-area-screen.md">../bilesenler/safe-area-screen.md</a></td><td></td></tr><tr><td><strong>ScreenTransition</strong></td><td>Yeni ekranı pasaport sayfası gibi yana kaydırarak getirir, eskisini gönderir.</td><td><a href="../bilesenler/screen-transition.md">../bilesenler/screen-transition.md</a></td><td></td></tr><tr><td><strong>SideNavigation</strong></td><td>iPad ve masaüstünde ekranın solunda duran, ana sayfalar arasında geçiş yapan menü.</td><td><a href="../bilesenler/side-navigation.md">../bilesenler/side-navigation.md</a></td><td></td></tr><tr><td><strong>SkillProgress</strong></td><td>Bir şehrin dört becerisini patinin dört parmağıyla gösterir.</td><td><a href="../bilesenler/skill-progress.md">../bilesenler/skill-progress.md</a></td><td></td></tr><tr><td><strong>Stack</strong></td><td>Parçaları alt alta ya da yan yana, hep aynı boşluklarla dizer.</td><td><a href="../bilesenler/stack.md">../bilesenler/stack.md</a></td><td></td></tr><tr><td><strong>StampPress</strong></td><td>Kazanılan damgayı çocuğun kendi eliyle bastığı pasaport sayfası.</td><td><a href="../bilesenler/stamp-press.md">../bilesenler/stamp-press.md</a></td><td></td></tr><tr><td><strong>Text</strong></td><td>Başlık dışındaki her yazı: soru, metin, etiket, yardımcı cümle ve öğretilen kelime.</td><td><a href="../bilesenler/text.md">../bilesenler/text.md</a></td><td></td></tr><tr><td><strong>CharacterStage</strong></td><td>Tofy’nin sahnesi: on altı hareketinden birini bir kez oynatır ya da onu on bir pozdan birinde tutar.</td><td><a href="../bilesenler/character-stage.md">../bilesenler/character-stage.md</a></td><td></td></tr><tr><td><strong>VisitedDays</strong></td><td>Bu haftanın yedi gününü damgalarla, bugüne kadarki toplam günü yazıyla gösterir.</td><td><a href="../bilesenler/visited-days.md">../bilesenler/visited-days.md</a></td><td></td></tr></tbody></table>

## Kod

Kopyalayın, verileri kendi verinizle değiştirin.

{% tabs %}

{% tab title="React" %}

{% code title="Passport.tsx" %}
```tsx
import { useState, type ReactNode } from 'react';
import { HomeIcon, ListeningIcon, MyJourneyIcon, PassportIcon, ReadingIcon, SpeakingIcon, WritingIcon } from '@tofygo/icons';
import { Button, CityWindow, Heading, Icon, JourneyMap, LearningImage, Logo, NavigationBar, OfflineState, PageHeader, PassportPage, SafeAreaScreen, ScreenTransition, SideNavigation, SkillProgress, Stack, StampPress, Text, CharacterStage, useAtLeast, VisitedDays, type CityName, type DayString, type OfflineStateProps, type Skill, type StampMark } from '@tofygo/react';

const pages = [
  { id: 'today', label: 'Today', icon: HomeIcon },
  { id: 'passport', label: 'Passport', icon: PassportIcon },
  { id: 'journey', label: 'Journey', icon: MyJourneyIcon },
];

const skillIcons = { reading: ReadingIcon, listening: ListeningIcon, speaking: SpeakingIcon, writing: WritingIcon };

export interface PassportProps {
  /** Yolun durakları, gezilme sırasıyla. `stampedOn`: damganın basıldığı gün. `mark`: çocuğun bastığı iz. */
  stops: { id: CityName; name: string; stampedOn?: string; mark?: StampMark }[];
  /** Çocuğun bulunduğu şehir. Öncekilerin damgası basılmıştır. */
  current: CityName;
  /** O şehrin sahnesinde ne göründüğü, tek cümle. */
  view: string;
  /** Bu şehirde biten beceriler ve sıradaki. */
  skills: { reading?: boolean; listening?: boolean; speaking?: boolean; writing?: boolean };
  next: { skill: Skill; title: string; action: string };
  /** Son girişten sonra kazanılan şehir. Damgasını pasaportta çocuk basar. Basmadan çıkarsa damga onu bekler. */
  newStamp?: CityName;
  /** Çocuk bastı: iz saklanır, sonra `stops` içinde `mark` olarak gelir. */
  onStamp?: (city: CityName, mark: StampMark) => void;
  days: DayString[];
  today: DayString;
  totalDays: number;
  onStart: () => void;
  /** İnternet var ama damgaların kaydı gelmedi: pasaportun yerinde mola ekranı durur. Menü yerinde kalır, öbür sayfalar açılır. */
  missing?: Pick<OfflineStateProps, 'onRetry' | 'retrying'>;
}

/** Çocuğun üç sayfası: bugünkü şehir, pasaport ve yol. Kazanılan hiçbir şey eksilmez. */
export function Passport({ stops, current, view, skills, next, newStamp, onStamp, days, today: day, totalDays, onStart, missing }: PassportProps) {
  const [roomy, wide] = [useAtLeast('md'), useAtLeast('lg')];
  const today = useTodayLayout();
  const [page, setPage] = useState('passport');
  const [stop, setStop] = useState<string>(current);
  const [isInside, setInside] = useState(false);
  /** Yeni basılan iz. Sayfa değişene kadar çocuk onu sevinciyle görür, sonra öbür damgaların arasındadır. */
  const [mark, setMark] = useState<StampMark>();
  const [isFresh, setFresh] = useState(true);
  /** Kaçıncı kez şehre gidildi. Menüde sayfa yerinde değişir; şehre ise yol gidilir: dar ekranda Tofy yürür. */
  const [trip, setTrip] = useState(0);
  const city = stops.find(({ id }) => id === current)!;
  const reached = stops.indexOf(city);
  const stamps = stops.slice(0, 4).map(({ id, stampedOn, mark: old }, index) => ({ city: id, stamped: index < reached, note: stampedOn, mark: id === newStamp ? mark : old }));
  const enter = () => setInside(true);
  const open = (id: string) => {
    setPage(id);
    setFresh(false);
  };
  const travel = () => {
    open('today');
    setInside(false);
    setTrip(trip + 1);
  };
  const menu = { items: pages, value: page, onChange: open };
  const visited = <VisitedDays days={days} today={day} total={totalDays} size={wide ? 'lg' : 'md'} />;
  /** Boş yer sıradaki şehirdir, tek ana buton oraya götürür. Tablette ve masaüstünde gelinen günler de yanına sığar. */
  const go = (
    <>
      <Button fullWidth onPress={travel}>
        {`Go to ${city.name}`}
      </Button>
      {roomy && visited}
    </>
  );
  const screen = { scroll: true, footer: wide ? undefined : <NavigationBar {...menu} /> };

  return (
    <Stack direction="horizontal" align="stretch" gap="none" grow>
      {wide && <SideNavigation {...menu} header={<Logo size="sm" />} />}
      <ScreenTransition screenKey={String(trip)} kind="city">
        {page === 'today' && (
          <SafeAreaScreen key="today" width="wide" {...screen}>
            <Today {...today} city={city} view={view} skills={skills} next={next} isInside={isInside} onEnter={enter} onStart={onStart} />
          </SafeAreaScreen>
        )}
        {page === 'passport' && (
          <SafeAreaScreen key="passport" tone="record" width="wide" {...screen}>
            <ScreenTransition screenKey={missing ? 'missing' : 'sheet'}>
              {missing ? (
                <OfflineState reason="not-loaded" size="full" {...missing} />
              ) : (
                <Stack gap={roomy ? 'md' : 'sm'}>
                  <PageHeader size="lg" title="My passport" />
                  {newStamp && (isFresh || !mark) ? (
                    <StampPress
                      city={newStamp}
                      stamps={stamps}
                      value={mark}
                      onStamp={(print) => {
                        setMark(print);
                        onStamp?.(newStamp, print);
                      }}
                    >
                      {go}
                    </StampPress>
                  ) : (
                    <PassportPage
                      title="First trip"
                      stamps={stamps}
                      onPressStamp={(pressed) => {
                        setStop(pressed);
                        open('journey');
                      }}
                    >
                      {go}
                    </PassportPage>
                  )}
                  {!roomy && visited}
                </Stack>
              )}
            </ScreenTransition>
          </SafeAreaScreen>
        )}
        {page === 'journey' && (
          <SafeAreaScreen key="journey" tone="brand" width="wide" {...screen}>
            <PageHeader size="lg" title="My journey" />
            <JourneyMap label="My journey" stops={stops.map(({ id, name }) => ({ id, name, city: id }))} current={stop} reached={current} onPressStop={setStop} scrollToCurrent />
          </SafeAreaScreen>
        )}
      </ScreenTransition>
    </Stack>
  );
}

interface TodayLayout {
  /** Söz solda, şehir sağda. Değilse alt alta dururlar. */
  beside: boolean;
  /** Şehrin penceresine yer var mı? 480 px altında pencere şehir göstermez, yerine şehrin sahnesi durur. */
  roomy: boolean;
}

/** Geniş ekranda, yatay telefonda ve yatay tablette yan yana; dikey ekranda alt alta. */
function useTodayLayout(): TodayLayout {
  const [small, medium, large] = [useAtLeast('sm'), useAtLeast('md'), useAtLeast('xl')];
  const tall = useAtLeast('lg', 'height');
  const beside = large || (small && !tall);
  return { beside, roomy: beside ? large : medium };
}

type TodayProps = TodayLayout & Pick<PassportProps, 'view' | 'skills' | 'next' | 'onStart'> & { city: { id: CityName; name: string }; isInside: boolean; onEnter: () => void };

/** Bugünkü şehir: önce kapısı, sonra içi. */
function Today({ city, view, skills, next, isInside, onEnter, onStart, ...layout }: TodayProps) {
  return (
    <ScreenTransition screenKey={isInside ? 'inside' : 'front'}>
      {isInside ? (
        <Moment
          {...layout}
          title={next.title}
          art={
            <Stack grow align="center" justify="center">
              <SkillProgress size="xl" skills={skills} current={next.skill} city={city.name} showLabels />
            </Stack>
          }
          action={{ children: next.action, onPress: onStart }}
        />
      ) : (
        <Moment
          {...layout}
          title={`You are in ${city.name}.`}
          art={layout.roomy ? <CityWindow city={city.id} label={`Open ${city.name}`} size="xl" onEnter={onEnter} /> : <LearningImage scene={city.id} alt={view} />}
          note={
            <Stack direction="horizontal" align="center" gap="sm">
              {/* Pencerenin kendisi patidir: yanında ikinci pati değil, becerinin ikonu durur. */}
              {layout.roomy ? <Icon icon={skillIcons[next.skill]} size="lg" tone="primary" /> : <SkillProgress skills={skills} current={next.skill} />}
              <Text size="question">{next.title}</Text>
            </Stack>
          }
          character={!layout.beside && !layout.roomy && <CharacterStage motion="breathe" size="fill" alt="" />}
          action={{ children: `Open ${city.name}`, onPress: onEnter }}
        />
      )}
    </ScreenTransition>
  );
}

interface MomentProps extends TodayLayout {
  title: string;
  art: ReactNode;
  note?: ReactNode;
  /** Telefonda kalan yeri doldurur, butonun kenarına basar. */
  character?: ReactNode;
  action: { children: string; onPress: () => void };
}

/** Başlık boş köşede, şehir altında, tek ana buton en altta. Yan yana dururken söz solda, şehir sağdadır. */
function Moment({ beside, roomy, title, art, note, character, action }: MomentProps) {
  const heading = (
    <Heading level={1} size="display">
      {title}
    </Heading>
  );
  if (beside)
    return (
      <Stack grow direction="horizontal" align="center" justify="between" gap={roomy ? 'xl' : 'lg'}>
        <Stack gap="lg" align="start" grow={!roomy}>
          {heading}
          {note}
          <Button {...action} />
        </Stack>
        {roomy ? art : <Stack grow>{art}</Stack>}
      </Stack>
    );
  return (
    <Stack grow gap="md">
      <Stack grow={!character} gap="md">
        {heading}
        {art}
        {note}
      </Stack>
      {/* Markanın karakteri yoksa yeri boş kalır, buton yine en alttadır. */}
      <Stack grow={!!character} justify="end" gap="none">
        {character}
        <Button fullWidth {...action} />
      </Stack>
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
import { HomeIcon, ListeningIcon, MyJourneyIcon, PassportIcon, ReadingIcon, SpeakingIcon, WritingIcon } from '@tofygo/icons';
import { Button, CityWindow, Heading, Icon, JourneyMap, LearningImage, Logo, NavigationBar, OfflineState, PageHeader, PassportPage, SafeAreaScreen, ScreenTransition, SideNavigation, SkillProgress, Stack, StampPress, Text, CharacterStage, useAtLeast, VisitedDays, type CityName, type DayString, type OfflineStateProps, type Skill, type StampMark } from '@tofygo/react-native';

const pages = [
  { id: 'today', label: 'Today', icon: HomeIcon },
  { id: 'passport', label: 'Passport', icon: PassportIcon },
  { id: 'journey', label: 'Journey', icon: MyJourneyIcon },
];

const skillIcons = { reading: ReadingIcon, listening: ListeningIcon, speaking: SpeakingIcon, writing: WritingIcon };

export interface PassportProps {
  /** Yolun durakları, gezilme sırasıyla. `stampedOn`: damganın basıldığı gün. `mark`: çocuğun bastığı iz. */
  stops: { id: CityName; name: string; stampedOn?: string; mark?: StampMark }[];
  /** Çocuğun bulunduğu şehir. Öncekilerin damgası basılmıştır. */
  current: CityName;
  /** O şehrin sahnesinde ne göründüğü, tek cümle. */
  view: string;
  /** Bu şehirde biten beceriler ve sıradaki. */
  skills: { reading?: boolean; listening?: boolean; speaking?: boolean; writing?: boolean };
  next: { skill: Skill; title: string; action: string };
  /** Son girişten sonra kazanılan şehir. Damgasını pasaportta çocuk basar. Basmadan çıkarsa damga onu bekler. */
  newStamp?: CityName;
  /** Çocuk bastı: iz saklanır, sonra `stops` içinde `mark` olarak gelir. */
  onStamp?: (city: CityName, mark: StampMark) => void;
  days: DayString[];
  today: DayString;
  totalDays: number;
  onStart: () => void;
  /** İnternet var ama damgaların kaydı gelmedi: pasaportun yerinde mola ekranı durur. Menü yerinde kalır, öbür sayfalar açılır. */
  missing?: Pick<OfflineStateProps, 'onRetry' | 'retrying'>;
}

/** Çocuğun üç sayfası: bugünkü şehir, pasaport ve yol. Kazanılan hiçbir şey eksilmez. */
export function Passport({ stops, current, view, skills, next, newStamp, onStamp, days, today: day, totalDays, onStart, missing }: PassportProps) {
  const [roomy, wide] = [useAtLeast('md'), useAtLeast('lg')];
  const today = useTodayLayout();
  const [page, setPage] = useState('passport');
  const [stop, setStop] = useState<string>(current);
  const [isInside, setInside] = useState(false);
  /** Yeni basılan iz. Sayfa değişene kadar çocuk onu sevinciyle görür, sonra öbür damgaların arasındadır. */
  const [mark, setMark] = useState<StampMark>();
  const [isFresh, setFresh] = useState(true);
  /** Kaçıncı kez şehre gidildi. Menüde sayfa yerinde değişir; şehre ise yol gidilir: dar ekranda Tofy yürür. */
  const [trip, setTrip] = useState(0);
  const city = stops.find(({ id }) => id === current)!;
  const reached = stops.indexOf(city);
  const stamps = stops.slice(0, 4).map(({ id, stampedOn, mark: old }, index) => ({ city: id, stamped: index < reached, note: stampedOn, mark: id === newStamp ? mark : old }));
  const enter = () => setInside(true);
  const open = (id: string) => {
    setPage(id);
    setFresh(false);
  };
  const travel = () => {
    open('today');
    setInside(false);
    setTrip(trip + 1);
  };
  const menu = { items: pages, value: page, onChange: open };
  const visited = <VisitedDays days={days} today={day} total={totalDays} size={wide ? 'lg' : 'md'} />;
  /** Boş yer sıradaki şehirdir, tek ana buton oraya götürür. Tablette ve masaüstünde gelinen günler de yanına sığar. */
  const go = (
    <>
      <Button fullWidth onPress={travel}>
        {`Go to ${city.name}`}
      </Button>
      {roomy && visited}
    </>
  );
  const screen = { scroll: true, footer: wide ? undefined : <NavigationBar {...menu} /> };

  return (
    <Stack direction="horizontal" align="stretch" gap="none" grow>
      {wide && <SideNavigation {...menu} header={<Logo size="sm" />} />}
      <ScreenTransition screenKey={String(trip)} kind="city">
        {page === 'today' && (
          <SafeAreaScreen key="today" width="wide" {...screen}>
            <Today {...today} city={city} view={view} skills={skills} next={next} isInside={isInside} onEnter={enter} onStart={onStart} />
          </SafeAreaScreen>
        )}
        {page === 'passport' && (
          <SafeAreaScreen key="passport" tone="record" width="wide" {...screen}>
            <ScreenTransition screenKey={missing ? 'missing' : 'sheet'}>
              {missing ? (
                <OfflineState reason="not-loaded" size="full" {...missing} />
              ) : (
                <Stack gap={roomy ? 'md' : 'sm'}>
                  <PageHeader size="lg" title="My passport" />
                  {newStamp && (isFresh || !mark) ? (
                    <StampPress
                      city={newStamp}
                      stamps={stamps}
                      value={mark}
                      onStamp={(print) => {
                        setMark(print);
                        onStamp?.(newStamp, print);
                      }}
                    >
                      {go}
                    </StampPress>
                  ) : (
                    <PassportPage
                      title="First trip"
                      stamps={stamps}
                      onPressStamp={(pressed) => {
                        setStop(pressed);
                        open('journey');
                      }}
                    >
                      {go}
                    </PassportPage>
                  )}
                  {!roomy && visited}
                </Stack>
              )}
            </ScreenTransition>
          </SafeAreaScreen>
        )}
        {page === 'journey' && (
          <SafeAreaScreen key="journey" tone="brand" width="wide" {...screen}>
            <PageHeader size="lg" title="My journey" />
            <JourneyMap label="My journey" stops={stops.map(({ id, name }) => ({ id, name, city: id }))} current={stop} reached={current} onPressStop={setStop} scrollToCurrent />
          </SafeAreaScreen>
        )}
      </ScreenTransition>
    </Stack>
  );
}

interface TodayLayout {
  /** Söz solda, şehir sağda. Değilse alt alta dururlar. */
  beside: boolean;
  /** Şehrin penceresine yer var mı? 480 px altında pencere şehir göstermez, yerine şehrin sahnesi durur. */
  roomy: boolean;
}

/** Geniş ekranda, yatay telefonda ve yatay tablette yan yana; dikey ekranda alt alta. */
function useTodayLayout(): TodayLayout {
  const [small, medium, large] = [useAtLeast('sm'), useAtLeast('md'), useAtLeast('xl')];
  const tall = useAtLeast('lg', 'height');
  const beside = large || (small && !tall);
  return { beside, roomy: beside ? large : medium };
}

type TodayProps = TodayLayout & Pick<PassportProps, 'view' | 'skills' | 'next' | 'onStart'> & { city: { id: CityName; name: string }; isInside: boolean; onEnter: () => void };

/** Bugünkü şehir: önce kapısı, sonra içi. */
function Today({ city, view, skills, next, isInside, onEnter, onStart, ...layout }: TodayProps) {
  return (
    <ScreenTransition screenKey={isInside ? 'inside' : 'front'}>
      {isInside ? (
        <Moment
          {...layout}
          title={next.title}
          art={
            <Stack grow align="center" justify="center">
              <SkillProgress size="xl" skills={skills} current={next.skill} city={city.name} showLabels />
            </Stack>
          }
          action={{ children: next.action, onPress: onStart }}
        />
      ) : (
        <Moment
          {...layout}
          title={`You are in ${city.name}.`}
          art={layout.roomy ? <CityWindow city={city.id} label={`Open ${city.name}`} size="xl" onEnter={onEnter} /> : <LearningImage scene={city.id} alt={view} />}
          note={
            <Stack direction="horizontal" align="center" gap="sm">
              {/* Pencerenin kendisi patidir: yanında ikinci pati değil, becerinin ikonu durur. */}
              {layout.roomy ? <Icon icon={skillIcons[next.skill]} size="lg" tone="primary" /> : <SkillProgress skills={skills} current={next.skill} />}
              <Text size="question">{next.title}</Text>
            </Stack>
          }
          character={!layout.beside && !layout.roomy && <CharacterStage motion="breathe" size="fill" alt="" />}
          action={{ children: `Open ${city.name}`, onPress: onEnter }}
        />
      )}
    </ScreenTransition>
  );
}

interface MomentProps extends TodayLayout {
  title: string;
  art: ReactNode;
  note?: ReactNode;
  /** Telefonda kalan yeri doldurur, butonun kenarına basar. */
  character?: ReactNode;
  action: { children: string; onPress: () => void };
}

/** Başlık boş köşede, şehir altında, tek ana buton en altta. Yan yana dururken söz solda, şehir sağdadır. */
function Moment({ beside, roomy, title, art, note, character, action }: MomentProps) {
  const heading = (
    <Heading level={1} size="display">
      {title}
    </Heading>
  );
  if (beside)
    return (
      <Stack grow direction="horizontal" align="center" justify="between" gap={roomy ? 'xl' : 'lg'}>
        <Stack gap="lg" align="start" grow={!roomy}>
          {heading}
          {note}
          <Button {...action} />
        </Stack>
        {roomy ? art : <Stack grow>{art}</Stack>}
      </Stack>
    );
  return (
    <Stack grow gap="md">
      <Stack grow={!character} gap="md">
        {heading}
        {art}
        {note}
      </Stack>
      {/* Markanın karakteri yoksa yeri boş kalır, buton yine en alttadır. */}
      <Stack grow={!!character} justify="end" gap="none">
        {character}
        <Button fullWidth {...action} />
      </Stack>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}
