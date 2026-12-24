---
description: "Çocuğun üç sayfası: bugünkü şehir, pasaport ve yol. Kazanılan hiçbir şey eksilmez."
icon: passport
tone: night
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

Ekran 13 hazır bileşenden kurulur. Kendi rengi ve ölçüsü yoktur.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Button</strong></td><td>Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir.</td><td><a href="../bilesenler/button.md">../bilesenler/button.md</a></td><td></td></tr><tr><td><strong>CityWindow</strong></td><td>Dev patinin dört parmağından dört şehrin göründüğü, dokununca içine girilen pencere.</td><td><a href="../bilesenler/city-window.md">../bilesenler/city-window.md</a></td><td></td></tr><tr><td><strong>Heading</strong></td><td>Ekranın, bölümün ya da kartın adı.</td><td><a href="../bilesenler/heading.md">../bilesenler/heading.md</a></td><td></td></tr><tr><td><strong>JourneyMap</strong></td><td>Şehirler arası yol: gezilen şehirler, çocuğun bulunduğu yer ve sıradaki durak.</td><td><a href="../bilesenler/journey-map.md">../bilesenler/journey-map.md</a></td><td></td></tr><tr><td><strong>Logo</strong></td><td>TofyGo logosu: biçimi marka dosyasından, rengi bulunduğu yüzeyden gelir.</td><td><a href="../bilesenler/logo.md">../bilesenler/logo.md</a></td><td></td></tr><tr><td><strong>NavigationBar</strong></td><td>Uygulamanın ana sayfaları arasında geçiş yapan, ekranın altında duran menü.</td><td><a href="../bilesenler/navigation-bar.md">../bilesenler/navigation-bar.md</a></td><td></td></tr><tr><td><strong>PageHeader</strong></td><td>Ekranın adı, geri butonu ve en fazla bir yan iş.</td><td><a href="../bilesenler/page-header.md">../bilesenler/page-header.md</a></td><td></td></tr><tr><td><strong>PassportPage</strong></td><td>Pasaportun bir sayfası: basılan damgalar ve sıradaki şehirlerin yerleri.</td><td><a href="../bilesenler/passport-page.md">../bilesenler/passport-page.md</a></td><td></td></tr><tr><td><strong>PawProgress</strong></td><td>Bir şehrin dört becerisini patinin dört parmağıyla gösterir.</td><td><a href="../bilesenler/paw-progress.md">../bilesenler/paw-progress.md</a></td><td></td></tr><tr><td><strong>SafeAreaScreen</strong></td><td>Ekranın dış kabı: zemin rengi, güvenli alan payı, kenar boşluğu ve altta duran parça.</td><td><a href="../bilesenler/safe-area-screen.md">../bilesenler/safe-area-screen.md</a></td><td></td></tr><tr><td><strong>SideNavigation</strong></td><td>iPad ve masaüstünde ekranın solunda duran, ana sayfalar arasında geçiş yapan menü.</td><td><a href="../bilesenler/side-navigation.md">../bilesenler/side-navigation.md</a></td><td></td></tr><tr><td><strong>Stack</strong></td><td>Parçaları alt alta ya da yan yana, hep aynı boşluklarla dizer.</td><td><a href="../bilesenler/stack.md">../bilesenler/stack.md</a></td><td></td></tr><tr><td><strong>VisitedDays</strong></td><td>Bu haftanın yedi gününü izlerle, bugüne kadarki toplam günü yazıyla gösterir.</td><td><a href="../bilesenler/visited-days.md">../bilesenler/visited-days.md</a></td><td></td></tr></tbody></table>

## Kod

Kopyalayın, verileri kendi verinizle değiştirin.

{% tabs %}

{% tab title="React" %}

{% code title="Passport.tsx" %}
```tsx
import { useState } from 'react';
import { HomeIcon, MyJourneyIcon, PassportIcon } from '@tofygo/icons';
import { Button, CityWindow, Heading, JourneyMap, Logo, NavigationBar, PageHeader, PassportPage, PawProgress, SafeAreaScreen, SideNavigation, Stack, useAtLeast, VisitedDays, type CityName, type DayString } from '@tofygo/react';

const pages = [
  { id: 'today', label: 'Today', icon: HomeIcon },
  { id: 'passport', label: 'Passport', icon: PassportIcon },
  { id: 'journey', label: 'Journey', icon: MyJourneyIcon },
];

export interface PassportProps {
  /** Yolun durakları, gezilme sırasıyla. */
  stops: { id: CityName; name: string }[];
  /** Çocuğun bulunduğu şehir. Öncekilerin damgası basılmıştır. */
  current: CityName;
  /** Bu şehirde biten beceriler ve sıradaki. */
  skills: { reading?: boolean; listening?: boolean; speaking?: boolean; writing?: boolean };
  next: { title: string; action: string };
  days: DayString[];
  today: DayString;
  totalDays: number;
  onStart: () => void;
}

/** Çocuğun üç sayfası: bugünkü şehir, pasaport ve yol. Kazanılan hiçbir şey eksilmez. */
export function Passport({ stops, current, skills, next, days, today, totalDays, onStart }: PassportProps) {
  const wide = useAtLeast('lg');
  const [page, setPage] = useState('passport');
  const [stop, setStop] = useState<string>(current);
  const [isInside, setInside] = useState(false);
  const city = stops.find(({ id }) => id === current)!;
  const reached = stops.indexOf(city);
  const menu = { items: pages, value: page, onChange: setPage };
  const screen = { scroll: true, footer: wide ? undefined : <NavigationBar {...menu} /> };

  return (
    <Stack direction="horizontal" align="stretch" gap="none" grow>
      {wide && <SideNavigation {...menu} header={<Logo size="sm" />} />}
      {page === 'today' && (
        <SafeAreaScreen key="today" {...screen}>
          <Stack grow align="center" justify="center" gap="lg">
            <Heading level={1} size="display" align="center">
              {isInside ? next.title : `You are in ${city.name}.`}
            </Heading>
            {isInside ? (
              <>
                <PawProgress size="xl" skills={skills} showLabels />
                <Button onPress={onStart}>{next.action}</Button>
              </>
            ) : (
              <CityWindow city={current} label={`Open ${city.name}`} size="xl" onEnter={() => setInside(true)} />
            )}
          </Stack>
        </SafeAreaScreen>
      )}
      {page === 'passport' && (
        <SafeAreaScreen key="passport" tone="paper" {...screen}>
          <PageHeader size="lg" title="My passport" />
          <VisitedDays days={days} today={today} total={totalDays} />
          <PassportPage
            title="First trip"
            stamps={stops.slice(0, 4).map(({ id }, index) => ({ city: id, stamped: index < reached }))}
            onPressStamp={(pressed) => {
              setStop(pressed);
              setPage(pressed === current ? 'today' : 'journey');
            }}
          />
        </SafeAreaScreen>
      )}
      {page === 'journey' && (
        <SafeAreaScreen key="journey" tone="passport" width="wide" {...screen}>
          <PageHeader size="lg" title="My journey" />
          <JourneyMap label="My journey" stops={stops.map(({ id, name }) => ({ id, name, city: id }))} current={stop} reached={current} onPressStop={setStop} />
        </SafeAreaScreen>
      )}
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Passport.tsx" %}
```tsx
import { useState } from 'react';
import { HomeIcon, MyJourneyIcon, PassportIcon } from '@tofygo/icons';
import { Button, CityWindow, Heading, JourneyMap, Logo, NavigationBar, PageHeader, PassportPage, PawProgress, SafeAreaScreen, SideNavigation, Stack, useAtLeast, VisitedDays, type CityName, type DayString } from '@tofygo/react-native';

const pages = [
  { id: 'today', label: 'Today', icon: HomeIcon },
  { id: 'passport', label: 'Passport', icon: PassportIcon },
  { id: 'journey', label: 'Journey', icon: MyJourneyIcon },
];

export interface PassportProps {
  /** Yolun durakları, gezilme sırasıyla. */
  stops: { id: CityName; name: string }[];
  /** Çocuğun bulunduğu şehir. Öncekilerin damgası basılmıştır. */
  current: CityName;
  /** Bu şehirde biten beceriler ve sıradaki. */
  skills: { reading?: boolean; listening?: boolean; speaking?: boolean; writing?: boolean };
  next: { title: string; action: string };
  days: DayString[];
  today: DayString;
  totalDays: number;
  onStart: () => void;
}

/** Çocuğun üç sayfası: bugünkü şehir, pasaport ve yol. Kazanılan hiçbir şey eksilmez. */
export function Passport({ stops, current, skills, next, days, today, totalDays, onStart }: PassportProps) {
  const wide = useAtLeast('lg');
  const [page, setPage] = useState('passport');
  const [stop, setStop] = useState<string>(current);
  const [isInside, setInside] = useState(false);
  const city = stops.find(({ id }) => id === current)!;
  const reached = stops.indexOf(city);
  const menu = { items: pages, value: page, onChange: setPage };
  const screen = { scroll: true, footer: wide ? undefined : <NavigationBar {...menu} /> };

  return (
    <Stack direction="horizontal" align="stretch" gap="none" grow>
      {wide && <SideNavigation {...menu} header={<Logo size="sm" />} />}
      {page === 'today' && (
        <SafeAreaScreen key="today" {...screen}>
          <Stack grow align="center" justify="center" gap="lg">
            <Heading level={1} size="display" align="center">
              {isInside ? next.title : `You are in ${city.name}.`}
            </Heading>
            {isInside ? (
              <>
                <PawProgress size="xl" skills={skills} showLabels />
                <Button onPress={onStart}>{next.action}</Button>
              </>
            ) : (
              <CityWindow city={current} label={`Open ${city.name}`} size="xl" onEnter={() => setInside(true)} />
            )}
          </Stack>
        </SafeAreaScreen>
      )}
      {page === 'passport' && (
        <SafeAreaScreen key="passport" tone="paper" {...screen}>
          <PageHeader size="lg" title="My passport" />
          <VisitedDays days={days} today={today} total={totalDays} />
          <PassportPage
            title="First trip"
            stamps={stops.slice(0, 4).map(({ id }, index) => ({ city: id, stamped: index < reached }))}
            onPressStamp={(pressed) => {
              setStop(pressed);
              setPage(pressed === current ? 'today' : 'journey');
            }}
          />
        </SafeAreaScreen>
      )}
      {page === 'journey' && (
        <SafeAreaScreen key="journey" tone="passport" width="wide" {...screen}>
          <PageHeader size="lg" title="My journey" />
          <JourneyMap label="My journey" stops={stops.map(({ id, name }) => ({ id, name, city: id }))} current={stop} reached={current} onPressStop={setStop} />
        </SafeAreaScreen>
      )}
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}
