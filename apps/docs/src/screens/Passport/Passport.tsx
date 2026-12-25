import { useState, type ReactNode } from 'react';
import { HomeIcon, MyJourneyIcon, PassportIcon } from '@ds/icons';
import { Button, Card, CityWindow, Heading, JourneyMap, LearningImage, Logo, NavigationBar, PageHeader, PassportPage, SkillProgress, SafeAreaScreen, SideNavigation, Stack, Text, CharacterStage, useAtLeast, VisitedDays, type CityName, type DayString, type Skill } from '@ds/ui';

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
