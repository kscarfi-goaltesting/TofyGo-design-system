import { useId, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChartIcon, ClassIcon, PrinterIcon } from '@ds/icons';
import { ActionBar, Badge, Button, Card, Chip, Dialog, EmptyState, Grid, Heading, List, ListItem, Logo, NavigationBar, PageHeader, RadioGroup, ReportBars, ReportCard, SafeAreaScreen, SideNavigation, Stack, Surface, Table, Text, useAtLeast, useToast, type TableColumn, type TableSort } from '@ds/ui';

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
  /** Görev `cards` ise üçüncü değer kartların kelimeleridir. */
  onGiveTask: (task: string, childIds: string[], words?: string[]) => void;
  onPrint: (worksheet: string) => void;
}

const pages = [
  { id: 'class', label: 'Class', icon: ClassIcon },
  { id: 'report', label: 'Report', icon: ChartIcon },
  { id: 'print', label: 'To print', icon: PrinterIcon },
];

/** Kelimelerden üretilen görev. Öbürleri hazır görevlerdir. */
const CARDS = 'cards';
const wordsOf = ({ words }: ClassChild) => (words === 'None' ? [] : words.split(', '));

/** Verilen görev satırında kalır. İkinci sütun etiket sığsın diye geniştir; görev verilince sütunlar oynamaz. */
const columnsWith = (given: Record<string, string>): TableColumn<ClassChild>[] => [
  { id: 'name', header: 'Child', cell: (child) => child.name, primary: true, sortable: true, share: 1 },
  {
    id: 'last',
    header: 'Last task',
    share: 1.5,
    cell: (child) =>
      given[child.id] ? (
        <span className="on-gorev__last">
          {given[child.id]}
          <span className="on-gorev__way">
            <Badge tone="correct">On its way</Badge>
          </span>
        </span>
      ) : (
        child.lastTask
      ),
  },
  { id: 'words', header: 'Words to look at again', cell: (child) => child.words, share: 1 },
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
  /** Görevden çıkarılan kelimeler. Pencere her açılışta hepsiyle başlar. */
  const [dropped, setDropped] = useState<string[]>([]);
  /** Bu oturumda verilen görevler: çocuk ve görevin adı. */
  const [given, setGiven] = useState<Record<string, string>>({});
  const [said, setSaid] = useState('');
  const wordsLabel = useId();
  const turn = sort.direction === 'ascending' ? 1 : -1;
  const isEmpty = children.length === 0;
  const picked = selected.length > 0 ? children.filter(({ id }) => selected.includes(id)) : children;
  /** Pencere açıldığı andaki çocuklar. Görev verilip seçim boşalınca kapanan pencerenin yazısı değişmez. */
  const [to, setTo] = useState<ClassChild[]>([]);
  const many = ({ length }: ClassChild[]) => `${length} ${length === 1 ? 'child' : 'children'}`;
  const words = [...new Set(to.flatMap(wordsOf))];
  const cards = words.filter((word) => !dropped.includes(word));
  const cardsTitle = cards.length === 0 ? 'Cards with these words' : cards.length === 1 ? 'Cards with this word' : `Cards with these ${cards.length} words`;
  // Pencere satırları örter: az çocukta kimler olduğunu kendisi söyler.
  const names = to.length < 4 ? new Intl.ListFormat('en').format(to.map(({ name }) => name)) : 'They';
  const menu = { items: pages, value: page, onChange: setPage };
  const ask = () => {
    setTo(picked);
    setDropped([]);
    setSaid(''); // Aynı cümle ikinci kez de okunsun.
    setTask(picked.some((child) => wordsOf(child).length > 0) ? CARDS : tasks[0]!.id);
    setGiving(true);
  };
  // Kelimeye dokunan kelime kartı istiyordur. Hiç kelime kalmazsa sıradaki görev seçilir.
  const toggle = (word: string, on: boolean) => {
    const next = on ? dropped.filter((other) => other !== word) : [...dropped, word];
    setDropped(next);
    setTask(next.length < words.length ? CARDS : tasks[0]!.id);
  };
  // Telefonda ekranın dibinde durur: çocuk seçildikçe sayısı değişir, liste kayarken de görünür.
  const giveTask = !isEmpty && <Button size="md" onPress={ask}>{`Give a task to ${many(picked)}`}</Button>;

  const give = () => {
    const title = task === CARDS ? `Cards with ${cards.length} ${cards.length === 1 ? 'word' : 'words'}` : tasks.find(({ id }) => id === task)!.title;
    setGiving(false);
    setSelected([]);
    onGiveTask(
      task,
      to.map(({ id }) => id),
      task === CARDS ? cards : undefined,
    );
    setGiven({ ...given, ...Object.fromEntries(to.map(({ id }) => [id, title])) });
    setSaid(`The task is on its way to ${many(to)}.`);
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
                columns={columnsWith(given)}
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
                    <Button size="md" onPress={ask}>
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
          title={`Give a task to ${many(to)}`}
          description={`${names} ${to.length === 1 ? 'sees' : 'see'} it when they open TofyGo. No time limit.`}
          actions={
            <Button size="md" onPress={give}>
              Give the task
            </Button>
          }
        >
          <Stack gap="md" className="on-gorev__body">
            {words.length > 0 && (
              <div role="group" aria-labelledby={wordsLabel} className="on-gorev__words">
                <Text size="label" id={wordsLabel}>
                  Words they look at again
                </Text>
                <Stack direction="horizontal" gap="xs" wrap>
                  {words.map((word) => (
                    <Chip key={word} selected={!dropped.includes(word)} onChange={(on) => toggle(word, on)}>
                      {word}
                    </Chip>
                  ))}
                </Stack>
              </div>
            )}
            <RadioGroup
              label="Task"
              value={task}
              onChange={setTask}
              options={[
                ...(words.length > 0 ? [{ value: CARDS, label: cardsTitle, disabled: cards.length === 0 }] : []),
                ...tasks.map(({ id, title }) => ({ value: id, label: title })),
              ]}
            />
          </Stack>
        </Dialog>
        {/* Haber çubuğunun cümlesi yalnızca okunur. Pencere kapanırken de duyulsun diye onun örttüğü sayfanın dışındadır. */}
        {createPortal(
          <span className="ds-hidden" role="status" data-react-aria-top-layer="true">
            {said}
          </span>,
          document.body,
        )}
      </SafeAreaScreen>
    </Stack>
  );
}
