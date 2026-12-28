import type { IconData } from '@ds/icons';
import { Fragment, useState, type ComponentType, type ReactNode } from 'react';
import { ActivityRow, Card, Chip, Grid, Heading, Image, type ImageSource, List, PageHeader, ReportBars, SafeAreaScreen, SegmentedControl, Sheet, Stack, Surface, Text, useAtLeast } from '@ds/ui';

export interface FamilyWeek {
  id: string;
  label: string;
  /** Haftanın cümlenin içindeki adı: "14 tasks this week". */
  when: string;
  /**
   * Haftanın cümlesi: bu hafta ne yapabiliyor? En çok 60 karakter, telefonda iki üç satırdır.
   * Uzunu kesilmez ve küçülmez: alt satıra iner, kartlar aşağı kayar.
   */
  summary: string;
  /** Raporun sonundaki tek iş: evde, uygulamasız yapılır. */
  atHome: string;
  /** O işin iki çizimi: ebeveyn ne arayacağını okumadan görür. */
  pictures: ImageSource[];
  skills: { id: string; label: string; value: number }[];
  /** `result` satırın sonunda kısa durur. Söyleyecek daha çok şey varsa `detail` açılan panelde yazar. */
  tasks: { id: string; title: string; time: string; result: string; detail?: string; icon: IconData; words: string[] }[];
}

export interface FamilyReportProps {
  name: string;
  weeks: FamilyWeek[];
  /** Telefon uygulamasında haftayı saran ve kaydıran parça: `PullToRefresh`. */
  body?: ComponentType<{ children: ReactNode }>;
}

/**
 * Ebeveynin haftalık raporu. Haftanın cümlesiyle başlar, evde yapılacak tek işle biter: arasını okumayan da haftayı bilir.
 * Yüzde, sıralama ve kıyas yoktur.
 */
export function FamilyReport({ name, weeks, body: Body = Fragment }: FamilyReportProps) {
  const [weekId, setWeekId] = useState(weeks[0]!.id);
  const [taskId, setTaskId] = useState('');
  const [isOpen, setOpen] = useState(false);
  const tablet = useAtLeast('md');
  const week = weeks.find(({ id }) => id === weekId)!;
  const task = week.tasks.find(({ id }) => id === taskId);
  // Görevsiz haftada sıfırlar sayılmaz, boş kart çizilmez: haftanın cümlesi ve evdeki iş kalır.
  const quiet = week.tasks.length === 0;
  const finished = week.skills.reduce((sum, { value }) => sum + value, 0);

  return (
    <SafeAreaScreen width="wide" scroll={Body === Fragment}>
      <PageHeader title={`${name}’s week`} />
      <Body>
        <SegmentedControl label="Week" hideLabel fullWidth={!tablet} options={weeks.map(({ id, label }) => ({ value: id, label }))} value={weekId} onChange={setWeekId} />
        <Heading level={2} size={tablet ? 'display' : 'title'}>
          {week.summary}
        </Heading>
        <Stack gap="lg">
          {!quiet && (
            <Grid itemWidth="lg" maxColumns={2} gap="lg">
              <Card size="lg">
                <Stack gap="sm">
                  <Heading level={2} size="card">
                    {finished} {finished === 1 ? 'task' : 'tasks'} {week.when}
                  </Heading>
                  <ReportBars marks="emblem" caption="Tasks by skill" items={week.skills} />
                </Stack>
              </Card>
              <Card size="lg">
                <Stack gap="sm">
                  <Heading level={2} size="card">
                    Newest tasks
                  </Heading>
                  <List label="Newest tasks" divided>
                    {week.tasks.map(({ id, title, time, result, icon }) => (
                      <ActivityRow
                        key={id}
                        title={title}
                        time={time}
                        result={result}
                        icon={icon}
                        onPress={() => {
                          setTaskId(id);
                          setOpen(true);
                        }}
                      />
                    ))}
                  </List>
                </Stack>
              </Card>
            </Grid>
          )}
          {/* Rapor tek işle biter. Kartı kelimelerin kendi çizimleri taşır: raporda karakter ve dev iz yoktur (karar 0019, 0020). */}
          <Surface tone="notice" padding="md" rounded>
            <Stack gap="md" horizontalFrom="md">
              <Stack gap="xs" justify="center" grow>
                <Heading level={2} size="title">
                  Try this at home
                </Heading>
                <Text>{week.atHome}</Text>
              </Stack>
              <Stack direction="horizontal" gap="sm">
                {week.pictures.map((picture, index) => (
                  <Image key={index} source={picture} alt="" ratio="1:1" width="sm" fit="contain" corner="none" />
                ))}
              </Stack>
            </Stack>
          </Surface>
        </Stack>
      </Body>
      <Sheet open={isOpen} onOpenChange={setOpen} title={task?.title ?? ''} description={task && `${task.time}. ${task.detail ?? task.result}.`}>
        <Stack gap="sm">
          <Text strong>New words in this task</Text>
          <Stack direction="horizontal" gap="xs" wrap>
            {task?.words.map((word) => (
              <Chip key={word}>{word}</Chip>
            ))}
          </Stack>
        </Stack>
      </Sheet>
    </SafeAreaScreen>
  );
}
