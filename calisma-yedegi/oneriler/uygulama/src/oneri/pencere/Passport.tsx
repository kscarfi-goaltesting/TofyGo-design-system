import { useState, type ReactNode } from 'react';
import { HomeIcon, MyJourneyIcon, PassportIcon } from '@ds/icons';
import { Button, Card, CityWindow, Heading, JourneyMap, LearningImage, Logo, NavigationBar, PageHeader, PassportPage, SafeAreaScreen, ScreenTransition, SideNavigation, SkillProgress, Stack, Text, CharacterStage, useAtLeast, VisitedDays, type CityName, type DayString, type Skill } from '@ds/ui';
import { PlaceOpens } from './PlaceOpens.tsx';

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
export function Passport({ stops, current, view, skills, next, newStamp, days, today: day, totalDays, onStart }: PassportProps) {
  const wide = useAtLeast('lg');
  const today = useTodayLayout();
  // Dar kapta şehre Tofy yürür. Geniş kapta pasaporttaki boş yer, şehrin penceresine büyür.
  const Trip = useAtLeast('md') ? PlaceOpens : Walk;
  const [page, setPage] = useState('passport');
  const [stop, setStop] = useState<string>(current);
  const [isInside, setInside] = useState(false);
  const [isFresh, setFresh] = useState(true);
  /** Kaçıncı kez şehre gidildi. Menüde sayfa yerinde değişir; şehre ise yol gidilir: dar ekranda Tofy yürür. */
  const [trip, setTrip] = useState(0);
  const city = stops.find(({ id }) => id === current)!;
  const reached = stops.indexOf(city);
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
  const screen = { scroll: true, footer: wide ? undefined : <NavigationBar {...menu} /> };

  return (
    <Stack direction="horizontal" align="stretch" gap="none" grow>
      {wide && <SideNavigation {...menu} header={<Logo size="sm" />} />}
      <Trip screenKey={String(trip)}>
        {page === 'today' && (
          <SafeAreaScreen key="today" width="wide" {...screen}>
            <Today {...today} city={city} view={view} skills={skills} next={next} isInside={isInside} onEnter={enter} onStart={onStart} />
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
            <Button fullWidth={!wide} onPress={travel}>
              {`Go to ${city.name}`}
            </Button>
            <VisitedDays days={days} today={day} total={totalDays} size={wide ? 'lg' : 'md'} />
          </SafeAreaScreen>
        )}
        {page === 'journey' && (
          <SafeAreaScreen key="journey" tone="brand" width="wide" {...screen}>
            <PageHeader size={wide ? 'lg' : 'md'} title="My journey" />
            <JourneyMap label="My journey" stops={stops.map(({ id, name }) => ({ id, name, city: id }))} current={stop} reached={current} onPressStop={setStop} scrollToCurrent />
          </SafeAreaScreen>
        )}
      </Trip>
    </Stack>
  );
}

function Walk({ screenKey, children }: { screenKey: string; children: ReactNode }) {
  return (
    <ScreenTransition screenKey={screenKey} kind="city">
      {children}
    </ScreenTransition>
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
            layout.beside || layout.roomy ? (
              <Stack direction="horizontal" align="center" gap="sm" className="on-pencere__soz">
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
  action: { children: string; onPress: () => void };
}

/** Başlık boş köşede, şehir altında, tek ana buton en altta. Yan yana dururken söz solda, şehir sağdadır. */
function Moment({ beside, roomy, title, art, note, action }: MomentProps) {
  const heading = (
    <Heading level={1} size="display" className="on-pencere__soz">
      {title}
    </Heading>
  );
  if (beside)
    return (
      <Stack grow direction="horizontal" align="center" justify="between" gap={roomy ? 'xl' : 'lg'}>
        <Stack gap="lg" align="start" grow={!roomy}>
          {heading}
          {note}
          <Button {...action} className="on-pencere__soz" />
        </Stack>
        {roomy ? art : <Stack grow>{art}</Stack>}
      </Stack>
    );
  return (
    <Stack grow justify="between" gap="md">
      <Stack grow gap="md">
        {heading}
        {art}
        {note}
      </Stack>
      <Button fullWidth {...action} className="on-pencere__soz" />
    </Stack>
  );
}
