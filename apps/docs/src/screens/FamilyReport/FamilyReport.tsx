import type { IconData } from '@ds/icons';
import { Fragment, useState, type ComponentType, type ReactNode } from 'react';
import { ActivityRow, Card, Chip, Grid, Heading, Image, type ImageSource, List, PageHeader, ReportBars, SafeAreaScreen, SegmentedControl, Sheet, Stack, Surface, Text, useAtLeast } from '@ds/ui';

export interface FamilyWeek {
  id: string;
  label: string;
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

/** Ebeveynin haftalık raporu. Yüzde, sıralama ve kıyas yoktur; her hafta evde yapılacak tek işle biter. */
export function FamilyReport({ name, weeks, body: Body = Fragment }: FamilyReportProps) {
  const [weekId, setWeekId] = useState(weeks[0]!.id);
  const [taskId, setTaskId] = useState('');
  const [isOpen, setOpen] = useState(false);
  const wide = useAtLeast('lg');
  const week = weeks.find(({ id }) => id === weekId)!;
  const task = week.tasks.find(({ id }) => id === taskId);
  // Görevsiz haftada sıfırlar sayılmaz, boş kart çizilmez: özet cümlesi ve evdeki iş kalır.
  const quiet = week.tasks.length === 0;

  return (
    <SafeAreaScreen width="wide" scroll={Body === Fragment}>
      <PageHeader size="lg" title={`${name}’s week`} />
      <Body>
        <SegmentedControl label="Week" hideLabel fullWidth={!wide} options={weeks.map(({ id, label }) => ({ value: id, label }))} value={weekId} onChange={setWeekId} />
        <Stack gap="lg" horizontalFrom="lg">
          <Stack gap="lg" grow>
            <Card size="lg">
              <Stack gap="sm">
                <Heading level={2} size="card">
                  {quiet ? 'A quiet week' : 'Tasks finished'}
                </Heading>
                <Text>{week.summary}</Text>
                {!quiet && <ReportBars marks="emblem" caption="Tasks by skill" items={week.skills} />}
              </Stack>
            </Card>
            {!quiet && (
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
            )}
          </Stack>
          {/* Rapor tek işle biter. Raporda Tofy durmaz (karar 0011); kartı çizimler ve iz taşır. */}
          <Stack grow>
            <Surface tone="notice" emblem="bottom-right" padding="md" rounded>
              <Stack gap="md">
                <Stack gap="xs">
                  <Heading level={2} size="title">
                    Try this at home
                  </Heading>
                  <Text>{week.atHome}</Text>
                </Stack>
                <Grid itemWidth="xs" maxColumns={2} gap="sm">
                  {week.pictures.map((picture, index) => (
                    <Image key={index} source={picture} alt="" ratio="1:1" fit="contain" corner="none" />
                  ))}
                </Grid>
              </Stack>
            </Surface>
          </Stack>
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
