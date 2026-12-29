import { useState } from 'react';
import { Button, CharacterStage, DayDone, hasCharacter, Heading, InkCounter, SafeAreaScreen, ScreenTransition, SkillProgress, Stack, Stamp, Text, useAtLeast, VisitedDays, type CityName, type DayString, type Skill } from '@ds/ui';

export interface DayEndProps {
  city: { id: CityName; name: string };
  /** Bugün bitenler, tek cümle. Bitmeyen söylenmez. */
  summary: string;
  skills: Partial<Record<Skill, boolean>>;
  /** Bugün şehrin damgası basıldıysa `true`: patinin yerini damga alır. */
  stamped?: boolean;
  /** Toplanan mürekkep. Yalnızca artar. */
  ink: number;
  days: DayString[];
  today: DayString;
  totalDays: number;
  /** Uygulamadan çıkış. Çocuğa "bir tane daha" denmez. */
  onClose: () => void;
}

/** Günün sonu: önce bugünün izi, sonra veda. Kapatmak ödüldür. */
export function DayEnd({ city, summary, skills, stamped = false, ink, days, today, totalDays, onClose }: DayEndProps) {
  const [isLeaving, setLeaving] = useState(false);
  const wide = useAtLeast('lg');
  const long = useAtLeast('sm');
  const tall = useAtLeast('md', 'height');
  const highest = useAtLeast('lg', 'height');
  // Geniş ekranda sağ yarı Tofy'nindir; maskotu olmayan markada günün izi oraya geçer. Telefonda Tofy vedayı bekler.
  const halves = wide && tall;
  const beside = halves && hasCharacter;
  // Tablette söz, iz ve günlerden artan yer de onundur.
  const below = useAtLeast('md') && !wide && highest && hasCharacter;
  // İz en büyük boyundadır. Buton ilk ekrandan çıkacaksa ya da günlerle yan yana duruyorsa küçülür.
  const size = tall && !below && (!beside || highest) ? 'xl' : 'lg';

  const words = (
    <Stack gap="xs">
      <Heading level={1} size={long && !tall ? 'title' : 'display'}>
        {`Today in ${city.name}`}
      </Heading>
      <Text size="question">{summary}</Text>
    </Stack>
  );
  const mark = stamped ? <Stamp city={city.id} size={size} /> : <SkillProgress size={size} skills={skills} city={city.name} />;
  const kept = (
    <Stack gap="md">
      <VisitedDays days={days} today={today} total={totalDays} size={long && tall ? 'lg' : 'md'} />
      <InkCounter value={ink} />
    </Stack>
  );
  const finish = (
    <Button size="xl" fullWidth={!halves} onPress={() => setLeaving(true)}>
      Finish the day
    </Button>
  );

  return (
    // Gece, günün izinden büyüyüp ekranı kaplar.
    <ScreenTransition screenKey={isLeaving ? 'done' : 'day'} kind={isLeaving ? 'night' : 'page'}>
      {isLeaving ? (
        <DayDone description="Your steps stay on the map." onClose={onClose} />
      ) : (
        <SafeAreaScreen tone="record" width={long && (wide || !tall) ? 'wide' : 'default'} scroll>
          {halves ? (
            <Stack direction="horizontal" align="stretch" gap="none" padding="xl" grow>
              <Stack justify="center" align="start" gap="lg" grow>
                {words}
                {beside && mark}
                {kept}
                {finish}
              </Stack>
              <Stack justify="center" align={beside ? 'stretch' : 'center'} grow>
                {/* Bir kez el sallar, sonra durur. */}
                {beside ? <CharacterStage motion="hello" size="fill" /> : mark}
              </Stack>
            </Stack>
          ) : long && !tall ? (
            // Yatay telefon: iki sütun, buton ilk ekranda.
            <Stack direction="horizontal" gap="lg" grow>
              <Stack align="start" gap="md" grow>
                {words}
                {mark}
              </Stack>
              <Stack gap="md" grow>
                {kept}
                {finish}
              </Stack>
            </Stack>
          ) : below ? (
            <Stack gap="xl" grow>
              {words}
              <Stack direction="horizontal" align="center" gap="xl" wrap>
                {mark}
                {kept}
              </Stack>
              {/* Butonun kenarına basar. */}
              <Stack gap="none" grow>
                <CharacterStage motion="hello" size="fill" />
                {finish}
              </Stack>
            </Stack>
          ) : (
            <Stack grow justify="between" gap={tall ? 'lg' : 'sm'}>
              {words}
              {long ? (
                // Tablet: iz ve günler tek öbektir, sayfanın ortasında durur.
                <Stack align="center" gap="xl">
                  {mark}
                  {kept}
                </Stack>
              ) : (
                <>
                  <Stack align="center">{mark}</Stack>
                  {kept}
                </>
              )}
              {finish}
            </Stack>
          )}
        </SafeAreaScreen>
      )}
    </ScreenTransition>
  );
}
