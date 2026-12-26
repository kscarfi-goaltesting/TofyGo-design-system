import { useState } from 'react';
import { Button, DayDone, Heading, InkCounter, SafeAreaScreen, SkillProgress, Stack, Stamp, Text, useAtLeast, VisitedDays, type CityName, type DayString, type Skill } from '@ds/ui';
import { NightFall } from './NightFall.tsx';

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
  // Telefonda bugünün izi ortada durur. Geniş ekranda söz soldadır, dev izin parmakları şehrin penceresi olur.
  const wide = useAtLeast('lg');

  const words = (
    <Stack gap="xs">
      <Heading level={1} size="display">
        {`Today in ${city.name}`}
      </Heading>
      <Text size="question">{summary}</Text>
    </Stack>
  );
  const mark = stamped ? <Stamp city={city.id} size={wide ? 'lg' : 'xl'} /> : <SkillProgress size={wide ? 'lg' : 'xl'} skills={skills} city={city.name} />;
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
    <NightFall
      isNight={isLeaving}
      emblem={wide ? 'bottom-right' : 'top-right'}
      city={wide ? city.id : undefined}
      day={
        <SafeAreaScreen tone="record" emblem={wide ? 'bottom-right' : 'top-right'} city={wide ? city.id : undefined} width={wide ? 'wide' : 'default'} scroll>
          {wide ? (
            <Stack grow justify="center" align="start" gap="lg">
              {words}
              {mark}
              {kept}
              {finish}
            </Stack>
          ) : (
            <Stack grow justify="between" gap="lg">
              {words}
              <Stack align="center">{mark}</Stack>
              {kept}
              {finish}
            </Stack>
          )}
        </SafeAreaScreen>
      }
      night={<DayDone description="Your steps stay on the map." onClose={onClose} />}
    />
  );
}
