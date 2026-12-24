import { useState } from 'react';
import { ChartIcon, ClassIcon, PrinterIcon } from '@tofygo/icons';
import { ActionBar, Button, Card, Dialog, Grid, Heading, List, ListItem, Logo, NavigationBar, PageHeader, ReportBars, ReportCard, SafeAreaScreen, Select, SideNavigation, Stack, Surface, Table, Text, useAtLeast, useToast, type TableColumn, type TableSort } from '@tofygo/ui';

export interface ClassChild {
  id: string;
  name: string;
  lastTask: string;
  /** Yeniden bakılacak kelimeler. Puan ya da sıra değildir. */
  words: string;
}

export interface TeacherPanelProps {
  className: string;
  subject: string;
  children: ClassChild[];
  questionTypes: { id: string; label: string; value: number }[];
  /** Raporun sonundaki tek iş. */
  nextLesson: string;
  /** İyi giden şey. Rapor yalnızca eksikleri saymaz. */
  goodNews: string;
  tasks: { id: string; title: string }[];
  worksheets: { id: string; title: string; pages: string }[];
  onGiveTask: (task: string, childIds: string[]) => void;
  onPrint: (worksheet: string) => void;
}

const pages = [
  { id: 'class', label: 'Class', icon: ClassIcon },
  { id: 'report', label: 'Report', icon: ChartIcon },
  { id: 'print', label: 'To print', icon: PrinterIcon },
];

const columns: TableColumn<ClassChild>[] = [
  { id: 'name', header: 'Child', cell: (child) => child.name, primary: true, sortable: true },
  { id: 'last', header: 'Last task', cell: (child) => child.lastTask },
  { id: 'words', header: 'Words to look at again', cell: (child) => child.words },
];

/** Öğretmenin paneli. Çocuklar yalnızca ada göre dizilir; puan sütunu ve kıyas yoktur. */
export function TeacherPanel({ className, subject, children, questionTypes, nextLesson, goodNews, tasks, worksheets, onGiveTask, onPrint }: TeacherPanelProps) {
  const wide = useAtLeast('lg');
  const toast = useToast();
  const [page, setPage] = useState('class');
  const [sort, setSort] = useState<TableSort>({ column: 'name', direction: 'ascending' });
  const [selected, setSelected] = useState<string[]>([]);
  const [isGiving, setGiving] = useState(false);
  const [task, setTask] = useState(tasks[0]!.id);
  const turn = sort.direction === 'ascending' ? 1 : -1;
  const count = selected.length || children.length;
  const who = `${count} ${count === 1 ? 'child' : 'children'}`;
  const menu = { items: pages, value: page, onChange: setPage };
  // Telefonda ekranın dibinde durur: çocuk seçildikçe sayısı değişir, liste kayarken de görünür.
  const giveTask = <Button size="md" onPress={() => setGiving(true)}>{`Give a task to ${who}`}</Button>;

  const give = () => {
    setGiving(false);
    setSelected([]);
    onGiveTask(task, selected.length > 0 ? selected : children.map(({ id }) => id));
    toast.show({ title: `The task is on its way to ${who}.`, tone: 'correct' });
  };

  return (
    <Stack direction="horizontal" align="stretch" gap="none" grow>
      {wide && <SideNavigation {...menu} header={<Logo size="sm" />} />}
      <SafeAreaScreen
        key={page}
        width="wide"
        scroll
        footer={
          !wide && (
            <>
              {page === 'class' && <ActionBar>{giveTask}</ActionBar>}
              <NavigationBar {...menu} />
            </>
          )
        }
      >
        {page === 'class' && (
          <>
            <PageHeader title={className} description={`${children.length} children · ${subject}`} action={wide && giveTask} />
            <Table
              caption="Children"
              columns={columns}
              rows={[...children].sort((a, b) => turn * a.name.localeCompare(b.name))}
              rowId={(child) => child.id}
              rowLabel={(child) => child.name}
              sort={sort}
              onSortChange={setSort}
              selected={selected}
              onSelectedChange={setSelected}
            />
          </>
        )}
        {page === 'report' && (
          <>
            <PageHeader title={`${className}, this week`} />
            <Grid itemWidth="lg" maxColumns={2}>
              <ReportCard
                title="Question types to look at again"
                summary="How many children asked to listen or read once more."
                nextStep={nextLesson}
                action={
                  <Button size="md" onPress={() => setGiving(true)}>
                    Give a task
                  </Button>
                }
              >
                <ReportBars caption="Children" items={questionTypes} />
              </ReportCard>
              <Surface tone="mint" paw="bottom-right" padding="lg" rounded>
                <Stack gap="xs">
                  <Text strong>Good news</Text>
                  <Heading level={2} size="title">
                    {goodNews}
                  </Heading>
                </Stack>
              </Surface>
            </Grid>
          </>
        )}
        {page === 'print' && (
          <>
            <PageHeader title="To print" description="Pages for the desk. No screen needed." />
            <Card>
              <List label="To print" divided>
                {worksheets.map(({ id, title, pages: length }) => (
                  <ListItem key={id} title={title} description={length} icon={PrinterIcon} onPress={() => onPrint(id)} />
                ))}
              </List>
            </Card>
          </>
        )}
        <Dialog
          open={isGiving}
          onOpenChange={setGiving}
          title={`Give a task to ${who}`}
          description="They see it when they open TofyGo. There is no time limit."
          actions={
            <Button size="md" onPress={give}>
              Give the task
            </Button>
          }
        >
          <Select label="Task" options={tasks.map(({ id, title }) => ({ value: id, label: title }))} value={task} onChange={setTask} />
        </Dialog>
      </SafeAreaScreen>
    </Stack>
  );
}
