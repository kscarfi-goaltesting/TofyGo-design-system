import { useState, type ReactNode } from 'react';
import { Button, Card, Grid, Heading, SafeAreaScreen, ScreenTransition, Stack, Stamp, StampPress, Text, CharacterStage, hasCharacter, useAtLeast, type ButtonProps, type CityName, type StampMark } from '@ds/ui';

const cities = [
  { id: 'istanbul', name: 'Istanbul' },
  { id: 'london', name: 'London' },
  { id: 'new-york', name: 'New York' },
  { id: 'tokyo', name: 'Tokyo' },
] as const;

export interface WelcomeProps {
  /** Çocuk ilk damgasını bastı, pasaportu açılır. `mark`: bıraktığı iz. Saklanır, pasaportta aynı yerde durur. */
  onDone: (city: CityName, mark: StampMark) => void;
}

/** İlk iki dakika: tanış, şehrini seç, ilk damganı bas. Form ve hesap sorulmaz. */
export function Welcome({ onDone }: WelcomeProps) {
  const [step, setStep] = useState<'hello' | 'where' | 'stamp'>('hello');
  const [city, setCity] = useState<(typeof cities)[number]>(cities[0]);
  const [mark, setMark] = useState<StampMark>();
  const wide = useAtLeast('lg');
  const roomy = useAtLeast('md');
  const tall = useAtLeast('md', 'height');
  // Tablette kartlar büyür, ikişer durur.
  const page = roomy && tall;

  return (
    // “Open it”: pasaport Tofy'nin elinden kalkıp açılır, altından ikinci ekran çıkar.
    <ScreenTransition screenKey={step} kind={step === 'where' ? 'cover' : 'page'}>
      {step === 'hello' && (
        <Cover title="Hi! I’m Tofy." text="I have a passport for you." action={{ children: 'Open it', onPress: () => setStep('where') }}>
          {/* Önce el sallar, sonra pasaportu uzatır. Söz ikisinde de doğrudur: pasaport henüz görünmüyorken “This is” denmez. */}
          <CharacterStage motion="hello" pose="welcome" size="fill" />
        </Cover>
      )}
      {step === 'where' && (
        // Açılan pasaportun sayfası: krem kâğıt.
        <SafeAreaScreen tone="record" width={page && wide ? 'wide' : 'default'} scroll>
          <Stack grow justify="center" gap="lg">
            <Heading level={1} size="display">
              Where first?
            </Heading>
            {/* Dört kart yan yana ya da ikişer durur, biri alt satırda tek kalmaz. */}
            <Grid itemWidth="xs" maxColumns={wide || !page ? 4 : 2} gap={page ? 'md' : 'sm'}>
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
                    <Stamp city={next.id} size={page ? 'lg' : 'md'} decorative />
                    <Heading level={2} size="card" align="center">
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
        // İlk iz çocuğun kendi elinden çıkar. Basınca aynı yerde pasaportunu açan buton durur.
        <SafeAreaScreen tone="record" width="wide" scroll>
          <Stack grow justify="center">
            <StampPress city={city.id} stamps={cities.map(({ id }) => ({ city: id, stamped: false }))} value={mark} onStamp={setMark}>
              {mark && (
                <Button fullWidth onPress={() => onDone(city.id, mark)}>
                  Open passport
                </Button>
              )}
            </StampPress>
          </Stack>
        </SafeAreaScreen>
      )}
    </ScreenTransition>
  );
}

interface CoverProps {
  title: string;
  text: string;
  action: ButtonProps;
  children: ReactNode;
}

/** Uygulamanın kapağı. Söz üstte, tek buton altta, kalan yer Tofy'nin. Geniş ekranda ve yatay telefonda söz ile buton solda durur. */
function Cover({ title, text, action, children }: CoverProps) {
  const wide = useAtLeast('lg');
  const long = useAtLeast('sm');
  const tall = useAtLeast('md', 'height');
  const short = !useAtLeast('sm', 'height');
  const words = (
    <Stack gap="xs">
      <Heading level={1} size={short ? 'title' : 'display'}>
        {title}
      </Heading>
      <Text size="question">{text}</Text>
    </Stack>
  );
  return (
    // Dev pati izi yalnızca kapaktadır, o da geniş ekranda: dar ekranda parmakları kesilir, pati diye okunmaz. Maskotu olmayan markada izin içinden şehir görünür.
    <SafeAreaScreen tone="welcome" emblem={hasCharacter && !(wide && tall) ? undefined : 'bottom-right'} city={hasCharacter ? undefined : 'istanbul'} width="wide" scroll>
      {wide || (long && short) ? (
        <Stack direction="horizontal" align="stretch" gap={short ? 'md' : 'none'} padding={tall ? 'xl' : 'sm'} grow>
          <Stack align="start" justify="center" gap={short ? 'md' : 'lg'} grow>
            {words}
            <Button size="xl" {...action} />
          </Stack>
          <Stack grow>{children}</Stack>
        </Stack>
      ) : (
        <Stack gap="md" grow>
          {words}
          <Stack gap="none" grow>
            {/* Tofy butonun kenarına basar. Maskotu olmayan markada da yer tutar: buton altta kalır. */}
            <Stack grow>{children}</Stack>
            <Button size="xl" {...action} fullWidth />
          </Stack>
        </Stack>
      )}
    </SafeAreaScreen>
  );
}
