import { useState, type ReactNode } from 'react';
import { HomeIcon, ListeningIcon, MyJourneyIcon, PassportIcon, ReadingIcon, SpeakingIcon, WritingIcon } from '@ds/icons';
import { Button, CityWindow, Heading, Icon, JourneyMap, LearningImage, Logo, NavigationBar, OfflineState, PageHeader, PassportPage, SafeAreaScreen, ScreenTransition, SideNavigation, SkillProgress, Stack, StampPress, Text, CharacterStage, useAtLeast, VisitedDays, type CityName, type DayString, type OfflineStateProps, type Skill, type StampMark } from '@ds/ui';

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
