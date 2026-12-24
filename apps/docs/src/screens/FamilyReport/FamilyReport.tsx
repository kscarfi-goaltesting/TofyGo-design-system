import type { IconData } from '@tofygo/icons';
import { useState } from 'react';
import { ActivityRow, Card, Chip, Heading, List, PageHeader, ReportBars, SafeAreaScreen, SegmentedControl, Sheet, Stack, Surface, Text, TofyStage, useAtLeast } from '@tofygo/ui';

export interface FamilyWeek {
  id: string;
  label: string;
  summary: string;
  /** Raporun sonundaki tek iş: evde, uygulamasız yapılır. */
  atHome: string;
  skills: { id: string; label: string; value: number }[];
  tasks: { id: string; title: string; time: string; result: string; icon: IconData; words: string[] }[];
}

export interface FamilyReportProps {
  name: string;
  weeks: FamilyWeek[];
}

/** Ebeveynin haftalık raporu. Yüzde, sıralama ve kıyas yoktur; her hafta evde yapılacak tek işle biter. */
export function FamilyReport({ name, weeks }: FamilyReportProps) {
  const [weekId, setWeekId] = useState(weeks[0]!.id);
  const [taskId, setTaskId] = useState('');
  const [isOpen, setOpen] = useState(false);
  const wide = useAtLeast('lg');
  const week = weeks.find(({ id }) => id === weekId)!;
  const task = week.tasks.find(({ id }) => id === taskId);

  return (
    <SafeAreaScreen width="wide" scroll>
      <PageHeader size="lg" title={`${name}’s week`} />
      <SegmentedControl label="Week" hideLabel fullWidth={!wide} options={weeks.map(({ id, label }) => ({ value: id, label }))} value={weekId} onChange={setWeekId} />
      <Stack gap="md" horizontalFrom="lg">
        <Stack gap="md" grow>
          <Card size="lg">
            <Stack gap="sm">
              <Heading level={2} size="card">
                Tasks finished
              </Heading>
              <Text>{week.summary}</Text>
              <ReportBars marks="paw" caption="Tasks by skill" items={week.skills} />
            </Stack>
          </Card>
          <Card size="lg">
            <Stack gap="sm">
              <Heading level={2} size="card">
                What {name} did
              </Heading>
              <List label={`What ${name} did`} divided>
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
        </Stack>
        {/* Rapor tek işle biter. Tofy yalnızca burada durur, verinin yanında değil. */}
        <Stack grow>
          <Surface tone="sun" paw="bottom-right" padding="lg" rounded>
            <Stack gap="xs">
              <Heading level={2} size="title">
                Try this at home
              </Heading>
              <Text>{week.atHome}</Text>
              {/* Tofy sağ alttaki izin üstünde durur. */}
              <Stack align="end">
                <TofyStage motion="found" playKey={weekId} size={wide ? 'lg' : 'md'} alt="" />
              </Stack>
            </Stack>
          </Surface>
        </Stack>
      </Stack>
      <Sheet open={isOpen} onOpenChange={setOpen} title={task?.title ?? ''} description={task && `${task.time}. ${task.result}.`}>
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
