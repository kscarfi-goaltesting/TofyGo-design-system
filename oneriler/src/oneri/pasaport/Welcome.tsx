import { useState, type ReactNode } from 'react';
import { Passport } from '@ekranlar/Passport/Passport.tsx';
import { Button, Card, Grid, Heading, SafeAreaScreen, ScreenTransition, Stack, Stamp, Text, CharacterStage, hasCharacter, useAtLeast, type ButtonProps, type CityName } from '@ds/ui';
import { PassportCover } from './Kapak.tsx';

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
  // Kısa ekranda damga ve Tofy küçülür: ana buton kaydırmadan görünür.
  const tall = useAtLeast(wide ? 'md' : 'lg', 'height');

  return (
    <ScreenTransition screenKey={step === 'stamp' ? 'stamp' : 'passport'}>
      {step !== 'stamp' && (
        // Değişen tek yer: sayfa yana kaymaz, Tofy'nin elindeki pasaport açılır. İçi pasaportun kremidir (`record`).
        <PassportCover
          opened={step === 'where'}
          before={
            <Scene tone="welcome" title="Hi! I’m Tofy." text="I have a passport for you." action={{ children: 'Open it', onPress: () => setStep('where') }}>
              {/* Önce el sallar, sonra pasaportu uzatır. Söz ikisinde de doğrudur: pasaport henüz görünmüyorken “This is” denmez. */}
              <CharacterStage motion={step === 'hello' ? 'hello' : undefined} pose="welcome" size="xl" />
            </Scene>
          }
        >
          <SafeAreaScreen tone="record" emblem="bottom-right" scroll>
            <Stack grow justify={wide ? 'center' : 'start'} gap="lg">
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
        </PassportCover>
      )}
      {step === 'stamp' && (
        <Scene
          tone="finale"
          title={stamped ? `${city.name} is in your passport.` : 'Press your first stamp!'}
          action={stamped ? { children: 'Open passport', onPress: () => onDone(city.id) } : { children: 'Press', variant: 'accent', onPress: () => setStamped(true) }}
        >
          <Stamp city={city.id} size={tall ? 'xl' : 'lg'} state={stamped ? 'stamped' : 'empty'} animated={stamped} />
          {/* Damga oturur, Tofy zıplar, sonra şehrin eşyasıyla durur: simit, şemsiye, top, öğle yemeği. */}
          <CharacterStage motion={stamped ? 'stamp' : 'breathe'} pose={stamped ? city.id : undefined} delay={stamped ? 900 : 0} size={tall ? 'lg' : 'md'} alt="" />
        </Scene>
      )}
    </ScreenTransition>
  );
}

/** Tek renk ekran: söz üstte, Tofy dev pati izinin üstünde, tek buton altta. Geniş ekranda söz ile buton solda durur, yatay telefonda çizimler yan yana gelir. */
function Scene({ tone, title, text, action, children }: { tone: 'welcome' | 'finale'; title: string; text?: string; action: ButtonProps; children: ReactNode }) {
  const wide = useAtLeast('lg');
  const tall = useAtLeast('md', 'height');
  const words = (
    <Stack gap="xs">
      <Heading level={1} size="display">
        {title}
      </Heading>
      {text && <Text size="question">{text}</Text>}
    </Stack>
  );
  return (
    // Maskotu olmayan markada sahneyi şehir penceresi doldurur.
    <SafeAreaScreen tone={tone} emblem="bottom-right" city={hasCharacter ? undefined : 'istanbul'} width="wide" scroll>
      {wide ? (
        <Stack direction="horizontal" align="center" gap="xl" padding={tall ? 'xl' : 'none'} grow>
          <Stack align="start" gap="lg" grow>
            {words}
            <Button size="xl" {...action} />
          </Stack>
          <Stack direction={tall ? 'vertical' : 'horizontal'} align="center" justify="center" grow>
            {children}
          </Stack>
        </Stack>
      ) : (
        <Stack gap="md" grow>
          {words}
          <Stack align="center" justify="end" grow>
            {children}
          </Stack>
          <Button size="xl" {...action} fullWidth />
        </Stack>
      )}
    </SafeAreaScreen>
  );
}

/** Sözü tutar: “Open passport” gerçekten pasaportu açar. İlk damga içindedir, sıradaki şehir bekler. */
export function FirstDay(props: WelcomeProps) {
  const [first, setFirst] = useState<CityName>();
  const stops = [...cities.filter(({ id }) => id === first), ...cities.filter(({ id }) => id !== first)];
  return (
    <ScreenTransition screenKey={first ? 'passport' : 'welcome'}>
      {first ? (
        <Passport
          stops={stops.map((stop, index) => (index === 0 ? { ...stop, stampedOn: '24 December' } : stop))}
          current={stops[1]!.id}
          view="The next city on the way."
          skills={{}}
          next={{ skill: 'reading', title: 'Reading is first.', action: 'Start reading' }}
          days={['2026-12-24']}
          today="2026-12-24"
          totalDays={1}
          onStart={() => {}}
        />
      ) : (
        <Welcome
          onDone={(city) => {
            props.onDone(city);
            setFirst(city);
          }}
        />
      )}
    </ScreenTransition>
  );
}
