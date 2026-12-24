import { useState, type ReactNode } from 'react';
import { Button, Card, Grid, Heading, SafeAreaScreen, ScreenTransition, Stack, Stamp, Text, TofyStage, useAtLeast, type ButtonProps, type CityName } from '@tofygo/ui';

const cities: { id: CityName; name: string }[] = [
  { id: 'istanbul', name: 'Istanbul' },
  { id: 'london', name: 'London' },
  { id: 'new-york', name: 'New York' },
  { id: 'tokyo', name: 'Tokyo' },
];

export interface WelcomeProps {
  /** İlk damga basıldıktan sonra. Pasaport ekranı açılır. */
  onDone: (city: CityName) => void;
}

/** İlk iki dakika: tanış, şehrini seç, ilk damganı bas. Form ve hesap sorulmaz. */
export function Welcome({ onDone }: WelcomeProps) {
  const [step, setStep] = useState<'hello' | 'where' | 'stamp'>('hello');
  const [city, setCity] = useState(cities[0]!);
  const [stamped, setStamped] = useState(false);

  return (
    <ScreenTransition screenKey={step}>
      {step === 'hello' && (
        <Moment tone="dusk" art={<TofyStage motion="hello" size="lg" />} title="Hi! I'm Tofy." text="This is your passport." action={{ children: 'Open it', onPress: () => setStep('where') }} />
      )}
      {step === 'where' && (
        <SafeAreaScreen paw="bottom-right" scroll>
          <Stack grow justify="center" gap="lg">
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
      )}
      {step === 'stamp' && (
        <Moment
          tone="night"
          art={<Stamp city={city.id} size="xl" state={stamped ? 'stamped' : 'empty'} animated={stamped} />}
          title={stamped ? `${city.name} is in your passport.` : 'Press your first stamp!'}
          action={stamped ? { children: 'Open passport', onPress: () => onDone(city.id) } : { children: 'Press', variant: 'accent', onPress: () => setStamped(true) }}
        />
      )}
    </ScreenTransition>
  );
}

/** Tek renk ekran: ortada çizim ve söz, altta tek buton. Geniş ekranda buton sözün hemen altındadır. */
function Moment({ tone, art, title, text, action }: { tone: 'dusk' | 'night'; art: ReactNode; title: string; text?: string; action: ButtonProps }) {
  const wide = useAtLeast('md');
  return (
    <SafeAreaScreen tone={tone} paw="top-right" scroll>
      <Stack grow justify="center" gap="lg">
        <Stack grow={!wide} align="center" justify="center" gap="md">
          {art}
          <Heading level={1} size="display" align="center">
            {title}
          </Heading>
          {text && (
            <Text size="question" align="center">
              {text}
            </Text>
          )}
        </Stack>
        <Stack align={wide ? 'center' : 'stretch'}>
          <Button {...action} fullWidth={!wide} />
        </Stack>
      </Stack>
    </SafeAreaScreen>
  );
}
