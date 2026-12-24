import { useState } from 'react';
import { HomeIcon, MyJourneyIcon, PassportIcon } from '@tofygo/icons';
import { Button, CityWindow, Heading, JourneyMap, Logo, NavigationBar, PageHeader, PassportPage, PawProgress, SafeAreaScreen, SideNavigation, Stack, useAtLeast, VisitedDays, type CityName, type DayString } from '@tofygo/ui';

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
