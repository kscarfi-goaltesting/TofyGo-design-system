import { useRef, useState } from 'react';
import { ChartIcon, ClassIcon, PrinterIcon } from '@ds/icons';
import { ActionBar, Button, Card, Dialog, EmptyState, Grid, Heading, List, ListItem, Logo, NavigationBar, PageHeader, ReportBars, ReportCard, SafeAreaScreen, Select, SideNavigation, Stack, Surface, Table, Text, useAtLeast, useToast, type TableColumn, type TableSort } from '@ds/ui';
import { ChildRows } from './ChildRows.tsx';
import { useStuckTop } from './useStuckTop.ts';
import '../kalabalik.css';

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
  { id: 'name', header: 'Child', cell: (child) => child.name, primary: true, sortable: true, share: 1 },
  { id: 'last', header: 'Last task', cell: (child) => child.lastTask },
  { id: 'words', header: 'Words to look at again', cell: (child) => child.words },
];

/** Öğretmenin paneli. Çocuklar yalnızca ada göre dizilir; puan sütunu ve kıyas yoktur. */
export function TeacherPanel({ className, subject, children, questionTypes, nextLesson, goodNews, tasks, worksheets, onGiveTask, onPrint }: TeacherPanelProps) {
  const wide = useAtLeast('lg');
  const root = useRef<HTMLDivElement>(null);
  const toast = useToast();
  const [page, setPage] = useState('class');
  const isTight = useStuckTop(root, page === 'class');
  const [sort, setSort] = useState<TableSort>({ column: 'name', direction: 'ascending' });
  const [selected, setSelected] = useState<string[]>([]);
  const [isGiving, setGiving] = useState(false);
  const [task, setTask] = useState(tasks[0]!.id);
  const turn = sort.direction === 'ascending' ? 1 : -1;
  const isEmpty = children.length === 0;
  const count = selected.length || children.length;
  const who = `${count} ${count === 1 ? 'child' : 'children'}`;
  const menu = { items: pages, value: page, onChange: setPage };
  // Telefonda ekranın dibinde durur: çocuk seçildikçe sayısı değişir, liste kayarken de görünür.
  const giveTask = !isEmpty && <Button size="md" onPress={() => setGiving(true)}>{`Give a task to ${who}`}</Button>;

  const about = isEmpty ? subject : `${children.length} children · ${subject}`;
  const Rows = isTight ? ChildRows : Table<ClassChild>;
  const list = {
    caption: 'Children',
    columns,
    rows: [...children].sort((a, b) => turn * a.name.localeCompare(b.name)),
    rowId: (child: ClassChild) => child.id,
    rowLabel: (child: ClassChild) => child.name,
    sort,
    onSortChange: setSort,
    selected,
    onSelectedChange: setSelected,
  };

  const give = () => {
    setGiving(false);
    setSelected([]);
    onGiveTask(task, selected.length > 0 ? selected : children.map(({ id }) => id));
    toast.show({ title: `The task is on its way to ${who}.`, tone: 'correct' });
  };

  const print = (id: string, title: string) => {
    onPrint(id);
    toast.show({ title: `${title} is on its way to the printer.`, tone: 'correct' });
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
              {page === 'class' && giveTask && <ActionBar>{giveTask}</ActionBar>}
              <NavigationBar {...menu} />
            </>
          )
        }
      >
        {page === 'class' && (
          <div ref={root} className="on-kalabalik">
            {wide && giveTask ? (
              <>
                {/* Bugünkü başlık satırıdır, yerinden oynamaz. Sayfa kayınca üstte kalır: ad, seçim ve ana buton hep görünür. */}
                <header className="on-kalabalik__bar">
                  <div className="on-kalabalik__title">
                    <Heading level={1} size="title">
                      {className}
                    </Heading>
                    <span className="on-kalabalik__picked">{selected.length > 0 ? `${who} picked` : about}</span>
                  </div>
                  {giveTask}
                </header>
                <div className="on-kalabalik__about">
                  <Text tone="soft">{about}</Text>
                </div>
              </>
            ) : (
              <PageHeader title={className} description={about} />
            )}
            {isEmpty ? (
              <EmptyState icon={ClassIcon} title="No children in this class yet." description="They join with the class code. Their names come here." />
            ) : (
              <Rows {...list} />
            )}
          </div>
        )}
        {page === 'report' && (
          <>
            <PageHeader title={`${className}, this week`} />
            <Grid itemWidth="lg" maxColumns={2} gap="lg">
              <ReportCard
                title="Question types to look at again"
                summary="How many children asked to listen or read once more."
                nextStep={nextLesson}
                action={
                  !isEmpty && (
                    <Button size="md" onPress={() => setGiving(true)}>
                      Give a task
                    </Button>
                  )
                }
              >
                <ReportBars caption="Children" items={questionTypes} />
              </ReportCard>
              {/* Yanındaki uzun raporla aynı boya gerilmez: iyi haber kısa bir karttır. */}
              <Stack>
                <Surface tone="success" emblem="bottom-right" padding="lg" rounded>
                  <Stack gap="xs">
                    <Text strong>Good news</Text>
                    <Heading level={2} size="title">
                      {goodNews}
                    </Heading>
                  </Stack>
                </Surface>
              </Stack>
            </Grid>
          </>
        )}
        {page === 'print' && (
          <>
            <PageHeader title="To print" description="Pages for the desk. No screen needed." />
            <Card>
              <List label="To print" divided>
                {worksheets.map(({ id, title, pages: length }) => (
                  <ListItem
                    key={id}
                    title={title}
                    description={length}
                    trailing={
                      <Button size="sm" variant="secondary" accessibilityLabel={`Print ${title}`} onPress={() => print(id, title)}>
                        Print
                      </Button>
                    }
                  />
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
