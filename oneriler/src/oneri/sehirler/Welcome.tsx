import { useEffect, useState, type ReactNode } from 'react';
import { cities as drawn } from '@ds/art';
import { Passport } from '@ekranlar/Passport/Passport.tsx';
import istanbul from '@cizim/scene/istanbul.svg';
import london from '@cizim/scene/london.svg';
import newYork from '@cizim/scene/new-york.svg';
import tokyo from '@cizim/scene/tokyo.svg';
import { Button, Card, Heading, SafeAreaScreen, ScreenTransition, Stack, Stamp, Text, CharacterStage, hasCharacter, useAtLeast, type ButtonProps, type CityName } from '@ds/ui';

/**
 * Şehrin sahnesi, dosya olarak: 100 KB'lık çizim sayfaya gömülmez. `focusY` kısa kutuda çizimin hangi boyunun görüneceğini söyler:
 * Galata Kulesi'nin ucu, bacalar, su kuleleri ve ay kesilmez. Sistemde marka paketinde, `focusX`in yanında durur.
 */
const scenes = {
  istanbul: { file: istanbul, focusY: 0.04 },
  london: { file: london, focusY: 0.4 },
  'new-york': { file: newYork, focusY: 0.04 },
  tokyo: { file: tokyo, focusY: 0.04 },
} as const;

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
  const tablet = useAtLeast('md');
  // Çocuk Tofy ile tanışırken dört sahne arkada iner.
  useEffect(() => {
    for (const { file } of Object.values(scenes)) new Image().src = file;
  }, []);
  // Kısa ekranda damga ve Tofy küçülür: ana buton kaydırmadan görünür.
  const tall = useAtLeast(wide ? 'md' : 'lg', 'height');

  return (
    <ScreenTransition screenKey={step}>
      {step === 'hello' && (
        <Scene tone="welcome" title="Hi! I’m Tofy." text="I have a passport for you." action={{ children: 'Open it', onPress: () => setStep('where') }}>
          {/* Önce el sallar, sonra pasaportu uzatır. Söz ikisinde de doğrudur: pasaport henüz görünmüyorken “This is” denmez. */}
          <CharacterStage motion="hello" pose="welcome" size="xl" />
        </Scene>
      )}
      {step === 'where' && (
        <SafeAreaScreen width={tablet ? 'wide' : 'default'} scroll>
          <Stack grow gap="lg">
            <Heading level={1} size="display">
              Where first?
            </Heading>
            <div className="on-sehirler__liste">
              {cities.map((next) => (
                <Card
                  key={next.id}
                  className="on-sehirler__kart"
                  accessibilityLabel={next.name}
                  onPress={() => {
                    setCity(next);
                    setStep('stamp');
                  }}
                >
                  <img className="on-sehirler__sahne" src={scenes[next.id].file} alt="" style={{ objectPosition: `${drawn[next.id].focusX * 100}% ${scenes[next.id].focusY * 100}%` }} />
                  {/* Çizim temayla değişmez, etiketi de değişmez: iki temada da beyazdır. */}
                  <div className="on-sehirler__ad ds-scope" data-theme="light">
                    <Heading level={2} size={tablet ? 'title' : 'card'}>
                      {next.name}
                    </Heading>
                  </div>
                </Card>
              ))}
            </div>
          </Stack>
        </SafeAreaScreen>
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
