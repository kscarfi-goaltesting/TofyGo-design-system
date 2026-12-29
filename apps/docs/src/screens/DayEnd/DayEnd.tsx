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
  // Dikey tablette günlerin yanında durur.
  const below = useAtLeast('md') && !wide && highest && hasCharacter;

  const words = (
    <Stack gap="xs">
      <Heading level={1} size={long && !tall ? 'title' : 'display'}>
        {`Today in ${city.name}`}
      </Heading>
      <Text size="question">{summary}</Text>
    </Stack>
  );
  // Ekranın konusu günün izidir, en büyük boyundadır. İz ekranla küçülür; damga küçülmez, buton ilk ekrandan çıkacaksa bir boy iner.
  const mark = stamped ? <Stamp city={city.id} size={tall && (!beside || highest) ? 'xl' : 'lg'} /> : <SkillProgress size={tall ? 'xl' : 'lg'} skills={skills} city={city.name} />;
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
            // Alçak pencerede kenar payı daralır, buton ilk ekranda kalır.
            <Stack direction="horizontal" align="stretch" gap="none" padding={highest ? 'xl' : 'sm'} grow>
              <Stack justify="center" align="start" gap={highest ? 'lg' : 'md'} grow>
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
            <Stack gap="md" grow>
              {words}
              <Stack align="center" justify="center" grow>
                {mark}
              </Stack>
              <Stack gap="none">
                <Stack direction="horizontal" align="stretch" gap="md">
                  <Stack justify="center" grow>
                    {kept}
                  </Stack>
                  {/* Butonun kenarına basar. */}
                  <Stack justify="end">
                    <CharacterStage motion="hello" size="lg" grounded />
                  </Stack>
                </Stack>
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
