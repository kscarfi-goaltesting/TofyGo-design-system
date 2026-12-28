import { Fragment, useState } from 'react';
import { ActivityRow, Card, Chip, Grid, Heading, Image, List, PageHeader, ReportBars, SafeAreaScreen, SegmentedControl, Sheet, Stack, Surface, Text, useAtLeast } from '@ds/ui';
import type { FamilyReportProps } from '@ekranlar/FamilyReport/FamilyReport.tsx';

/**
 * Bugünkü raporun kopyası (`@ekranlar/FamilyReport`). Değişen: haftanın cümlesi karttan çıkıp başlık boyuna gelir,
 * iki kart 600 pikselden sonra yan yana durur, evdeki iş altlarında tek şerittir. Sıra aynıdır: haber, yapılanlar, evdeki iş.
 */
export function FamilyReport({ name, weeks, body: Body = Fragment }: FamilyReportProps) {
  const [weekId, setWeekId] = useState(weeks[0]!.id);
  const [taskId, setTaskId] = useState('');
  const [isOpen, setOpen] = useState(false);
  const wide = useAtLeast('md');
  const week = weeks.find(({ id }) => id === weekId)!;
  const task = week.tasks.find(({ id }) => id === taskId);
  // Görevsiz haftada sıfırlar sayılmaz, boş kart çizilmez: özet cümlesi ve evdeki iş kalır.
  const quiet = week.tasks.length === 0;
  const finished = week.skills.reduce((sum, { value }) => sum + value, 0);

  return (
    <SafeAreaScreen width="wide" scroll={Body === Fragment}>
      <PageHeader title={`${name}’s week`} />
      <Body>
        <SegmentedControl label="Week" hideLabel fullWidth={!wide} options={weeks.map(({ id, label }) => ({ value: id, label }))} value={weekId} onChange={setWeekId} />
        <Heading level={2} size="title" className="on-rapor__news">
          {week.summary}
        </Heading>
        <div className="on-rapor__week">
          {!quiet && (
            <Card size="lg">
              <Stack gap="sm">
                <Heading level={2} size="card">
                  {finished} tasks {week.label.toLowerCase()}
                </Heading>
                <ReportBars marks="emblem" caption="Tasks by skill" items={week.skills} />
              </Stack>
            </Card>
          )}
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
          {/* Rapor tek işle biter. Raporda Tofy durmaz (karar 0011); kartı çizimler ve iz taşır. */}
          <Surface tone="notice" emblem="bottom-right" padding="md" rounded className="on-rapor__home">
            <div className="on-rapor__home-row">
              <Stack gap="xs" className="on-rapor__home-text">
                <Heading level={2} size="title">
                  Try this at home
                </Heading>
                <Text>{week.atHome}</Text>
              </Stack>
              <Grid itemWidth="xs" maxColumns={2} gap="sm" className="on-rapor__pictures">
                {week.pictures.map((picture, index) => (
                  <Image key={index} source={picture} alt="" ratio="1:1" fit="contain" corner="none" />
                ))}
              </Grid>
            </div>
          </Surface>
        </div>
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
