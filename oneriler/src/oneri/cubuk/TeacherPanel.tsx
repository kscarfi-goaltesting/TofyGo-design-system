import { useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { ChartIcon, ClassIcon, PrinterIcon } from '@ds/icons';
import { ActionBar, Button, Card, Dialog, EmptyState, Grid, Heading, List, ListItem, Logo, NavigationBar, PageHeader, ReportCard, SafeAreaScreen, Select, SideNavigation, Stack, Surface, Table, Text, useAtLeast, useToast, type TableColumn, type TableSort } from '@ds/ui';
import { Names, TypeBars } from './TypeBars.tsx';

export interface ClassChild {
  id: string;
  name: string;
  lastTask: string;
  /** Yeniden bakılacak kelimeler. Puan ya da sıra değildir. */
  words: string;
}

export interface QuestionType {
  id: string;
  label: string;
  /** Bir kez daha dinlemek ya da okumak isteyen çocuklar. Çubuğun sayısı buradan çıkar: sayı ile adlar ayrı düşemez. */
  children: string[];
  /** O türde yapılacak tek iş. */
  nextStep: string;
  /** Adın yanında hikâyenin ardından kelimeler de yazar. */
  showsWords?: boolean;
}

export interface TeacherPanelProps {
  className: string;
  subject: string;
  children: ClassChild[];
  questionTypes: QuestionType[];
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

const reportTitle = 'Question types to look at again';
const reportSummary = 'Press a bar to see who asked to listen or read once more.';

/** Kartlar yan yana mı? Sütun sayısını Grid bulur; dar pencerede de büyük yazıda da ona bakılır. */
function useBeside(grid: RefObject<HTMLElement | null>, page: string) {
  const [beside, setBeside] = useState(false);
  useLayoutEffect(() => {
    const box = grid.current;
    if (!box) return;
    const look = () => setBeside(getComputedStyle(box).gridTemplateColumns.split(' ').length > 1);
    look();
    const watcher = new ResizeObserver(look);
    watcher.observe(box);
    return () => watcher.disconnect();
  }, [grid, page]);
  return beside;
}

/** Öğretmenin paneli. Çocuklar yalnızca ada göre dizilir; puan sütunu ve kıyas yoktur. */
export function TeacherPanel({ className, subject, children, questionTypes, goodNews, tasks, worksheets, onGiveTask, onPrint }: TeacherPanelProps) {
  const wide = useAtLeast('lg');
  const toast = useToast();
  const [page, setPage] = useState('class');
  const [sort, setSort] = useState<TableSort>({ column: 'name', direction: 'ascending' });
  const [selected, setSelected] = useState<string[]>([]);
  const [isGiving, setGiving] = useState(false);
  /** Görevin gideceği çocuklar. Class'ta seçilenler, raporda basılan çubuğun çocuklarıdır. */
  const [to, setTo] = useState<string[]>([]);
  const grid = useRef<HTMLDivElement>(null);
  const beside = useBeside(grid, page);
  const [open, setOpen] = useState<string | null>(null);
  // Yan yana düzende sağdaki kart boş kalmaz, ilk çubuk basılı gelir. Dar düzende hepsi kapalıdır: önce beş çubuk birlikte görünür.
  const type = questionTypes.find(({ id }) => id === open) ?? (beside ? questionTypes[0] : undefined);
  const [task, setTask] = useState(tasks[0]!.id);
  const turn = sort.direction === 'ascending' ? 1 : -1;
  const isEmpty = children.length === 0;
  const all = children.map(({ id }) => id);
  const picked = selected.length > 0 ? selected : all;
  const count = (ids: string[]) => `${ids.length} ${ids.length === 1 ? 'child' : 'children'}`;
  const ask = (ids: string[]) => {
    setTo(ids);
    setGiving(true);
  };
  const menu = { items: pages, value: page, onChange: setPage };
  const bars = <TypeBars caption="Children" items={questionTypes} people={children} value={type?.id ?? null} onChange={setOpen} beside={beside} />;
  const next = {
    nextStep: (type ?? questionTypes[0]!).nextStep,
    action: !isEmpty && <Button size="md" onPress={() => ask(type?.children ?? all)}>{`Give a task to ${count(type?.children ?? all)}`}</Button>,
  };
  // Telefonda ekranın dibinde durur: çocuk seçildikçe sayısı değişir, liste kayarken de görünür.
  const giveTask = !isEmpty && <Button size="md" onPress={() => ask(picked)}>{`Give a task to ${count(picked)}`}</Button>;

  const give = () => {
    setGiving(false);
    setSelected([]);
    onGiveTask(task, to);
    toast.show({ title: `The task is on its way to ${count(to)}.`, tone: 'correct' });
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
          <>
            <PageHeader title={className} description={isEmpty ? subject : `${children.length} children · ${subject}`} action={wide && giveTask} />
            {isEmpty ? (
              <EmptyState icon={ClassIcon} title="No children in this class yet." description="They join with the class code. Their names come here." />
            ) : (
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
            )}
          </>
        )}
        {page === 'report' && (
          <>
            <PageHeader title={`${className}, this week`} />
            <Surface tone="success" emblem="bottom-right" padding="md" rounded className="on-cubuk__strip">
              <div className="on-cubuk__news">
                <Text strong>Good news</Text>
                <Heading level={2} size="title" className="on-cubuk__said">
                  {goodNews}
                </Heading>
              </div>
            </Surface>
            <Grid ref={grid} itemWidth="lg" maxColumns={2} gap="lg">
              {beside ? (
                <>
                  <Card>
                    <Stack gap="md">
                      <Stack gap="xs">
                        <Heading level={2} size="card">
                          {reportTitle}
                        </Heading>
                        <Text>{reportSummary}</Text>
                      </Stack>
                      {bars}
                    </Stack>
                  </Card>
                  {type && (
                    <ReportCard title={type.label} summary={`${count(type.children)} asked to listen or read once more.`} {...next}>
                      <Names type={type} people={children} />
                    </ReportCard>
                  )}
                </>
              ) : (
                <ReportCard title={reportTitle} summary={reportSummary} {...next}>
                  {bars}
                </ReportCard>
              )}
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
          title={`Give a task to ${count(to)}`}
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
