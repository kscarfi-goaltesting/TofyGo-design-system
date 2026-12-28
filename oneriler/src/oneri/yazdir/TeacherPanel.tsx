import { useState } from 'react';
import { ChartIcon, ClassIcon, PrinterIcon } from '@ds/icons';
import { ActionBar, Button, Dialog, EmptyState, Grid, Heading, Logo, NavigationBar, PageHeader, ReportBars, ReportCard, SafeAreaScreen, Select, SideNavigation, Stack, Surface, Table, Text, useAtLeast, useToast, VisuallyHidden, type TableColumn, type TableSort } from '@ds/ui';
import { PrintCards, type PrintSheet } from './PrintCards.tsx';
import { LetterPaper, PassportPaper, WordPaper } from './papers.tsx';
import '../yazdir.css';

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
  const toast = useToast();
  const [page, setPage] = useState('class');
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

  const give = () => {
    setGiving(false);
    setSelected([]);
    onGiveTask(task, selected.length > 0 ? selected : children.map(({ id }) => id));
    toast.show({ title: `The task is on its way to ${who}.`, tone: 'correct' });
  };

  /** Her sayfa kaç kez yazıcıya gitti? Sonuç kartın kendisinde yazar, üstte bildirim çıkmaz. */
  const [sent, setSent] = useState<Record<string, number>>({});
  const [said, setSaid] = useState('');
  const print = ({ id, title }: PrintSheet) => {
    onPrint(id);
    const times = (sent[id] ?? 0) + 1;
    setSent({ ...sent, [id]: times });
    setSaid(times === 1 ? `${title} is on its way to the printer.` : `${title} is on its way again. Sent ${times} times.`);
  };

  // Kelime kartları sınıfın kendi kelimeleridir: tablodaki "Words to look at again" sütunu. Resmi olan kelime önce gelir.
  const words = [...new Set(children.flatMap((child) => (child.words === 'None' ? [] : child.words.split(', '))))].sort((a, b) => Number(b in WordPaper.pictures) - Number(a in WordPaper.pictures) || a.localeCompare(b));
  const cardPages = Math.ceil(words.length / WordPaper.perPage);
  const sheets: PrintSheet[] = worksheets.map(({ id, title, pages: length }) => {
    if (id === 'letters') return { id, title, note: length, pages: 1, paper: <LetterPaper /> };
    if (id === 'passport') return { id, title, note: length, pages: 4, paper: <PassportPaper /> };
    return { id, title: 'Word cards: this week', note: `${words.length} words · ${cardPages} ${cardPages === 1 ? 'page' : 'pages'}`, pages: cardPages, paper: <WordPaper words={words} /> };
  });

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
            <PrintCards sheets={sheets} sent={sent} onPrint={print} />
            <VisuallyHidden live="polite">{said}</VisuallyHidden>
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
