import { useState } from 'react';
import { Button, DayDone, Heading, InkCounter, SafeAreaScreen, ScreenTransition, Stack, Stamp, Text, useAtLeast, VisitedDays, type CityName, type DayString, type Skill, type WordName } from '@ds/ui';
import { SkillPaw } from './SkillPaw.tsx';

export interface DayEndProps {
  city: { id: CityName; name: string };
  /** Bugün bitenler, tek cümle. Bitmeyen söylenmez. */
  summary: string;
  skills: Partial<Record<Skill, boolean>>;
  /** Bugün bitenler: ekran açılınca yalnızca bunlar dolar. */
  todaySkills: Skill[];
  /** Bugünün kelimeleri, en çok üç. */
  learned: WordName[];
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
export function DayEnd({ city, summary, skills, todaySkills, learned, stamped = false, ink, days, today, totalDays, onClose }: DayEndProps) {
  const [isLeaving, setLeaving] = useState(false);
  // Dar ekranda günün izi ortada durur, geniş ekranda sağ yarıyı alır.
  const wide = useAtLeast('lg');

  const words = (
    <Stack gap="xs">
      <Heading level={1} size="display">
        {`Today in ${city.name}`}
      </Heading>
      <Text size="question">{summary}</Text>
    </Stack>
  );
  const mark = stamped ? <Stamp city={city.id} size="xl" /> : <SkillPaw skills={skills} today={todaySkills} words={learned} city={city.name} />;
  const kept = (
    <Stack gap="md">
      <VisitedDays days={days} today={today} total={totalDays} size={wide ? 'lg' : 'md'} />
      <InkCounter value={ink} />
    </Stack>
  );
  const finish = (
    <Button size="xl" fullWidth={!wide} onPress={() => setLeaving(true)}>
      Finish the day
    </Button>
  );

  return (
    <ScreenTransition screenKey={isLeaving ? 'done' : 'day'}>
      {isLeaving ? (
        <DayDone description="Your steps stay on the map." onClose={onClose} />
      ) : (
        <SafeAreaScreen tone="record" emblem={wide ? 'none' : 'top-right'} width={wide ? 'wide' : 'default'} scroll>
          {wide ? (
            <div className="on-pati__iki">
              <Stack align="start" gap="lg">
                {words}
                {kept}
                {finish}
              </Stack>
              <Stack align="center">{mark}</Stack>
            </div>
          ) : (
            <Stack grow justify="between" gap="lg">
              {words}
              <Stack align="center">{mark}</Stack>
              {kept}
              {finish}
            </Stack>
          )}
        </SafeAreaScreen>
      )}
    </ScreenTransition>
  );
}
