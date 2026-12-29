import { useState, type ReactNode } from 'react';
import { ChartIcon, CheckIcon, ClassIcon, PrinterIcon } from '@ds/icons';
import {
  ActionBar,
  Badge,
  Button,
  Card,
  Chip,
  CopyButton,
  Dialog,
  EmptyState,
  Fieldset,
  Grid,
  Heading,
  List,
  ListItem,
  Logo,
  NavigationBar,
  PageHeader,
  PagePreview,
  QRCode,
  RadioGroup,
  ReportBars,
  ReportCard,
  SafeAreaScreen,
  sheetsFor,
  SideNavigation,
  Stack,
  Surface,
  Table,
  Text,
  useAtLeast,
  VisuallyHidden,
  type PageCard,
  type PageFace,
  type TableColumn,
  type TableSort,
} from '@ds/ui';

export interface ClassChild {
  id: string;
  name: string;
  /** Son yaptığı ya da en son verilen görev. */
  lastTask: string;
  /** Yeniden bakılacak kelimeler. Puan ya da sıra değildir. */
  words: readonly PageCard[];
}

export interface QuestionType {
  id: string;
  label: string;
  /** Bu tür soruda bir kez daha dinlemek ya da okumak isteyenler. */
  childIds: readonly string[];
  /** Kelime sorusu: çocuğun takıldığı kelimeler de adının yanında yazar. */
  showsWords?: boolean;
  /** Bu tür için tek öneri. */
  nextLesson: string;
}

export interface Worksheet {
  id: string;
  title: string;
  pages: number;
  face: PageFace;
  /** İlk sayfada ne olduğu: ekran okuyucu kâğıdın yerine bunu okur. */
  shows: string;
}

/** Verilen iş: hazır görevlerden biri ya da seçilen kelimelerin kartları. */
export type GivenTask = { kind: 'task'; id: string } | { kind: 'cards'; words: string[] };

export interface TeacherPanelProps {
  className: string;
  subject: string;
  /** Çocukların sınıfa girdiği kod ve kare kodun açtığı bağlantı. */
  invite: { code: string; link: string };
  children: ClassChild[];
  /** Çoktan aza. */
  questionTypes: QuestionType[];
  /** İyi giden şey. Rapor yalnızca eksikleri saymaz. */
  goodNews?: string;
  tasks: { id: string; title: string }[];
  /** Her sınıfta aynı olan sayfalar. Kelime kartları sınıfın kelimelerinden kendiliğinden çıkar. */
  worksheets: Worksheet[];
  onGiveTask: (task: GivenTask, childIds: string[]) => void;
  onPrint: (worksheet: string) => void;
}

const pages = [
  { id: 'class', label: 'Class', icon: ClassIcon },
  { id: 'report', label: 'Report', icon: ChartIcon },
  { id: 'print', label: 'To print', icon: PrinterIcon },
];

/** Pencerede sorulan kelime en çok bu kadardır: hepsi bir bakışta okunur. */
const MOST_WORDS = 10;
/** Raporda ilk bakışta görünen ad. Fazlası istenince açılır. */
const FIRST_NAMES = 5;
/** Seçilen kelimelerin kartları. Öbür görevlerin kimliği uygulamadan gelir. */
const CARDS = 'cards';

const count = (number: number, one: string, many: string) => `${number} ${number === 1 ? one : many}`;
const childCount = (number: number) => count(number, 'child', 'children');
const together = (names: readonly string[]) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : (names[0] ?? ''));
const byName = (a: ClassChild, b: ClassChild) => a.name.localeCompare(b.name);

/** Çocukların kelimeleri, her biri bir kez. En çok çocukta olan başta gelir. */
function wordsOf(children: readonly ClassChild[]): PageCard[] {
  const seen = new Map<string, { card: PageCard; times: number }>();
  for (const card of children.flatMap(({ words }) => words)) seen.set(card.text, { card, times: (seen.get(card.text)?.times ?? 0) + 1 });
  return [...seen.values()].sort((a, b) => b.times - a.times).map(({ card }) => card);
}

/** Pencerede hazırlanan iş: kime, hangi görev, hangi kelimeler olmadan. */
interface Draft {
  childIds: readonly string[];
  task: string;
  dropped: readonly string[];
}

/** Öğretmenin paneli. Çocuklar yalnızca ada göre dizilir; puan sütunu ve kıyas yoktur. */
export function TeacherPanel({ className, subject, invite, children: roster, questionTypes, goodNews, tasks, worksheets, onGiveTask, onPrint }: TeacherPanelProps) {
  // Pencereye buradan bakılır: menünün yanındaki dar alanda ölçülürse iki platform ayrı yerleşim çizer.
  const wide = useAtLeast('lg');
  // Basılacak kâğıtlar. Yan yatmış telefonda yan yana sığmazlar.
  const [roomy, broad, tall] = [useAtLeast('xl'), useAtLeast('md'), useAtLeast('md', 'height')];
  const [page, setPage] = useState('class');
  const [picked, setPicked] = useState<string[]>([]);
  /** Bu oturumda verilenler. Tablo ve rapor aynı yerden okur. */
  const [given, setGiven] = useState<Given>({});
  const [said, setSaid] = useState('');
  const [isGiving, setGiving] = useState(false);
  // Seçimden ayrı durur: pencere kapanırken seçim boşalır, penceredeki adlar yerinde kalır.
  const [draft, setDraft] = useState<Draft>({ childIds: [], task: CARDS, dropped: [] });
  const children = roster.map((child) => ({ ...child, lastTask: given[child.id] ?? child.lastTask }));
  const recipients = children.filter(({ id }) => draft.childIds.includes(id)).sort(byName);
  const menu = { items: pages, value: page, onChange: setPage };

  const giveTo = (childIds: readonly string[]) => {
    const open = () => {
      const hasWords = roster.some(({ id, words }) => childIds.includes(id) && words.length > 0);
      setDraft({ childIds, task: hasWords ? CARDS : tasks[0]!.id, dropped: [] });
      setGiving(true);
    };
    return <Button size="md" onPress={open}>{`Give a task to ${childCount(childIds.length)}`}</Button>;
  };
  // Telefonda ekranın dibinde durur: çocuk seçildikçe sayısı değişir, liste kayarken de görünür.
  const giveTask = children.length > 0 && giveTo(picked.length > 0 ? picked : children.map(({ id }) => id));

  const give = (task: GivenTask, title: string) => {
    onGiveTask(task, [...draft.childIds]);
    setGiven({ ...given, ...Object.fromEntries(draft.childIds.map((id) => [id, title])) });
    setSaid(`${title} is on its way to ${childCount(draft.childIds.length)}.`);
    setGiving(false);
    setPicked([]);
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
            <PageHeader
              title={className}
              description={children.length > 0 ? `${childCount(children.length)} · ${subject}` : subject}
              sticky={wide}
              note={picked.length > 0 ? `${childCount(picked.length)} picked` : undefined}
              action={wide && giveTask}
            />
            {children.length > 0 ? <ClassList children={children} given={given} picked={picked} onPickedChange={setPicked} /> : <JoinCard className={className} {...invite} beside={broad} roomy={roomy} />}
          </>
        )}
        {page === 'report' && (
          // Geniş ekranda aralar kısalır: çubuklar, adlar ve buton 800 px'e kaydırmadan sığar. Başlığın kutusu yazısından yüksektir, altında boşluk zaten vardır.
          <Stack gap={wide ? 'none' : 'md'}>
            <PageHeader title={`${className}, this week`} />
            <Stack gap={wide ? 'sm' : 'md'}>
              {goodNews && (
                <Surface tone="success" padding="md" rounded>
                  <Stack direction="horizontal" align="baseline" gap="sm" wrap>
                    <Text strong>Good news</Text>
                    <Heading level={2} size={wide ? 'title' : 'card'}>
                      {goodNews}
                    </Heading>
                  </Stack>
                </Surface>
              )}
              <ClassReport questionTypes={questionTypes} children={children} given={given} giveTo={giveTo} wide={wide} />
            </Stack>
          </Stack>
        )}
        {page === 'print' && (
          <>
            <PageHeader title="To print" description="Pages for the desk. No screen needed." />
            <PrintPages words={wordsOf(children)} worksheets={worksheets} onPrint={onPrint} beside={broad && tall} roomy={roomy} />
          </>
        )}
        <VisuallyHidden live="polite">{said}</VisuallyHidden>
        <GiveTask open={isGiving} onOpenChange={setGiving} recipients={recipients} draft={draft} onDraftChange={setDraft} tasks={tasks} onGive={give} />
      </SafeAreaScreen>
    </Stack>
  );
}

/** Yeni sınıfta listenin yerinde katılma kodu durur: çocuklar gelene kadar yapılacak iş budur. */
function JoinCard({ className, code, link, beside, roomy }: TeacherPanelProps['invite'] & { className: string; beside: boolean; roomy: boolean }) {
  return (
    <Card size="lg">
      <Stack direction={beside ? 'horizontal' : 'vertical'} align={beside ? 'center' : 'stretch'} gap="lg">
        <Stack align="center">
          <QRCode size={roomy ? 'lg' : 'md'} value={link} label={`Scan to join ${className}`} caption={code} />
        </Stack>
        <Stack gap="md" align="start" grow={beside}>
          <Stack gap="xs">
            <Heading level={2} size="title">
              No children in this class yet.
            </Heading>
            <Text>They scan this card or type the code. Their names come here.</Text>
          </Stack>
          <CopyButton value={code} label="Copy the code" />
        </Stack>
      </Stack>
    </Card>
  );
}

/** Çocuğun kimliği ve ona verilen görevin adı. */
type Given = Readonly<Record<string, string>>;

interface ClassListProps {
  children: ClassChild[];
  given: Given;
  picked: string[];
  onPickedChange: (ids: string[]) => void;
}

function ClassList({ children, given, picked, onPickedChange }: ClassListProps) {
  const [sort, setSort] = useState<TableSort>({ column: 'name', direction: 'ascending' });
  const turn = sort.direction === 'ascending' ? 1 : -1;
  const columns: TableColumn<ClassChild>[] = [
    { id: 'name', header: 'Child', cell: ({ name }) => name, primary: true, sortable: true, share: 2 },
    { id: 'last', header: 'Last task', cell: ({ lastTask }) => lastTask, mark: ({ id }) => (given[id] ? { label: 'On its way', tone: 'correct' } : null), share: 3 },
    { id: 'words', header: 'Words to look at again', cell: ({ words }) => words.map(({ text }) => text).join(', '), none: 'None', strong: true, share: 2 },
  ];
  return (
    <Table
      caption="Children"
      columns={columns}
      rows={[...children].sort((a, b) => turn * byName(a, b))}
      rowId={({ id }) => id}
      rowLabel={({ name }) => name}
      sort={sort}
      onSortChange={setSort}
      selected={picked}
      onSelectedChange={onPickedChange}
      stickyHeader
      narrow="rows"
    />
  );
}

interface GiveTaskProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  recipients: ClassChild[];
  draft: Draft;
  onDraftChange: (draft: Draft) => void;
  tasks: TeacherPanelProps['tasks'];
  onGive: (task: GivenTask, title: string) => void;
}

/** Görev penceresi: seçili çocukların kelimeleri ve verilecek iş. */
function GiveTask({ open, onOpenChange, recipients, draft, onDraftChange, tasks, onGive }: GiveTaskProps) {
  const known = wordsOf(recipients);
  const words = known.slice(0, MOST_WORDS);
  const rest = known.length - words.length;
  const kept = words.filter(({ text }) => !draft.dropped.includes(text)).map(({ text }) => text);
  const who = recipients.length > 3 ? 'They' : together(recipients.map(({ name }) => name));
  const cards = { value: CARDS, label: kept.length === 1 ? 'Cards with this word' : `Cards with these ${kept.length} words`, disabled: kept.length === 0 };
  const options = [...(words.length > 0 ? [cards] : []), ...tasks.map(({ id, title }) => ({ value: id, label: title }))];

  const keep = (text: string, isKept: boolean) => {
    const dropped = isKept ? draft.dropped.filter((word) => word !== text) : [...draft.dropped, text];
    // Kelimeye dokunan kart istiyordur. Hiç kelime kalmayınca sıradaki görev seçilir.
    onDraftChange({ ...draft, dropped, task: dropped.length < words.length ? CARDS : tasks[0]!.id });
  };
  const give = () => (draft.task === CARDS ? onGive({ kind: 'cards', words: kept }, `Cards with ${count(kept.length, 'word', 'words')}`) : onGive({ kind: 'task', id: draft.task }, tasks.find(({ id }) => id === draft.task)!.title));

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={`Give a task to ${childCount(recipients.length)}`}
      description={`${who} will see it in TofyGo. There is no time limit.`}
      actions={
        <Button size="md" onPress={give}>
          Give the task
        </Button>
      }
    >
      <Stack gap="lg">
        {words.length > 0 && (
          <Fieldset legend="Words to look at again" description={rest > 0 ? `The ${words.length} words most of them share. ${rest} more ${rest === 1 ? 'is' : 'are'} in the list.` : undefined}>
            <Stack direction="horizontal" gap="xs" wrap>
              {words.map(({ text }) => (
                <Chip key={text} size="md" selected={kept.includes(text)} onChange={(isKept) => keep(text, isKept)}>
                  {text}
                </Chip>
              ))}
            </Stack>
          </Fieldset>
        )}
        <Fieldset legend="Task">
          <RadioGroup hideLabel label="Pick one task" options={options} value={draft.task} onChange={(task) => onDraftChange({ ...draft, task })} />
        </Fieldset>
      </Stack>
    </Dialog>
  );
}

interface ClassReportProps {
  questionTypes: QuestionType[];
  children: ClassChild[];
  given: Given;
  giveTo: (childIds: string[]) => ReactNode;
  wide: boolean;
}

/** Hangi soru türüne yeniden bakılacağı ve o türde kimin yardım istediği. Geniş ekranda adlar yandaki kartta, dar ekranda çubuğun altındadır. */
function ClassReport({ questionTypes, children, given, giveTo, wide }: ClassReportProps) {
  const [pressed, setPressed] = useState<string | null>(null);
  const askedIn = ({ childIds }: QuestionType) => children.filter(({ id }) => childIds.includes(id)).sort(byName);
  // Yandaki kart boş kalmaz: basılana kadar en çok yardım istenen tür açıktır.
  const shown = questionTypes.find(({ id }) => id === pressed) ?? (wide ? questionTypes[0] : undefined);
  const items = questionTypes.map((type) => ({ id: type.id, label: type.label, value: askedIn(type).length }));

  if (items.length === 0) return <EmptyState icon={ChartIcon} title="No report yet." description="It starts after the first lesson." />;

  const under = (id: string) => {
    const type = questionTypes.find((one) => one.id === id)!;
    const asked = askedIn(type);
    return (
      <Stack gap="sm">
        <Names key={id} children={asked} given={given} showsWords={type.showsWords} />
        <Text>{type.nextLesson}</Text>
        {giveTo(asked.map((child) => child.id))}
      </Stack>
    );
  };

  return (
    <Grid itemWidth="lg" maxColumns={wide ? 2 : 1} gap="lg">
      <Card size="lg">
        <Stack gap={wide ? 'sm' : 'md'}>
          <Stack gap="xs">
            <Heading level={2} size="card">
              Question types to look at again
            </Heading>
            <Text>Press a bar to see the names.</Text>
          </Stack>
          <ReportBars caption="Children who asked to listen or read again" items={items} selected={shown?.id ?? null} onSelectedChange={setPressed} detail={wide ? undefined : under} />
        </Stack>
      </Card>
      {wide && shown && (
        <ReportCard title={shown.label} summary={`${childCount(askedIn(shown).length)} asked to listen or read again.`} nextStep={shown.nextLesson} action={giveTo(askedIn(shown).map(({ id }) => id))}>
          <Names key={shown.id} children={askedIn(shown)} given={given} showsWords={shown.showsWords} wide />
        </ReportCard>
      )}
    </Grid>
  );
}

interface NamesProps {
  children: ClassChild[];
  given: Given;
  showsWords: boolean | undefined;
  /** Bilgisayarda kelimeler hikâyenin yanındadır, yola çıkan görevin işareti yerlerini alır. Telefonda adın altında dururlar. */
  wide?: boolean;
}

/** Adlar alfabe sırasında, son hikâyeleriyle; kelime sorusunda çocuğun kelimeleriyle de. Sayı ve puan yazmaz. */
function Names({ children, given, showsWords, wide }: NamesProps) {
  const [isAll, setAll] = useState(false);
  // Tek bir ad için "Show all" yazmaz.
  const isLong = children.length > FIRST_NAMES + 1;
  const shown = isLong && !isAll ? children.slice(0, FIRST_NAMES) : children;
  return (
    <Stack gap="xs" align="start">
      <List label="Children">
        {shown.map(({ id, name, lastTask, words }) => {
          const own = showsWords ? words.map(({ text }) => text).join(', ') : '';
          return (
            <ListItem
              key={id}
              size="sm"
              title={name}
              description={wide ? undefined : own}
              trailing={
                <Stack direction="horizontal" align="center" gap={given[id] ? 'xs' : 'sm'} wrap>
                  <Text size="helper" tone="soft">
                    {lastTask}
                  </Text>
                  {wide && own && !given[id] && (
                    <Text size="helper" tone="soft" strong>
                      {own}
                    </Text>
                  )}
                  {given[id] && (
                    <Badge size="sm" tone="correct">
                      On its way
                    </Badge>
                  )}
                </Stack>
              }
            />
          );
        })}
      </List>
      {isLong && (
        <Button variant="quiet" size="sm" onPress={() => setAll(!isAll)}>
          {isAll ? 'Show fewer' : `Show all ${children.length}`}
        </Button>
      )}
    </Stack>
  );
}

/** Basılacak sayfalar: her kartta kâğıdın ilk yüzü. */
function PrintPages({ words, worksheets, onPrint, beside, roomy }: { words: PageCard[]; beside: boolean; roomy: boolean } & Pick<TeacherPanelProps, 'worksheets' | 'onPrint'>) {
  const [sent, setSent] = useState<string[]>([]);
  const cards: Worksheet = { id: CARDS, title: 'Word cards: this week', pages: sheetsFor(words.length), face: { kind: 'cards', cards: words }, shows: `Cards to cut out: ${together(words.map(({ text }) => text))}.` };
  const sheets = words.length > 0 ? [cards, ...worksheets] : worksheets;
  return (
    <>
      <Grid itemWidth={beside ? 'sm' : 'lg'} maxColumns={beside ? 3 : 1} gap={beside ? 'md' : 'sm'}>
        {sheets.map(({ id, title, pages: length, face, shows }) => {
          const isSent = sent.includes(id);
          // Sayı ile birimi ayrı satırlara düşmez.
          const amount = [id === CARDS && count(words.length, 'word', 'words'), count(length, 'page', 'pages')].filter((part) => part !== false).map((part) => part.replace(' ', '\u00A0'));
          const paper = <PagePreview label={shows} face={face} pages={length} size={beside ? 'md' : 'sm'} />;
          const print = () => {
            onPrint(id);
            setSent([...sent.filter((one) => one !== id), id]);
          };
          return (
            <Card key={id} size={roomy ? 'lg' : 'md'}>
              <Stack direction={beside ? 'vertical' : 'horizontal'} gap="md" align={beside ? 'stretch' : 'center'} grow>
                {beside ? (
                  <Surface tone="calm" padding="none" rounded>
                    <Stack align="center" padding={roomy ? 'lg' : 'sm'}>
                      {paper}
                    </Stack>
                  </Surface>
                ) : (
                  paper
                )}
                <Stack gap="sm" align="start" justify="between" grow>
                  <Stack gap="xs" align="start">
                    <Heading level={2} size="card">
                      {title}
                    </Heading>
                    {isSent ? (
                      <Badge size="sm" tone="correct" icon={CheckIcon}>
                        Sent to the printer
                      </Badge>
                    ) : (
                      <Text tone="soft">{amount.join(' · ')}</Text>
                    )}
                  </Stack>
                  <Button size="md" variant="secondary" icon={PrinterIcon} accessibilityLabel={`${isSent ? 'Print again' : 'Print'}, ${title}`} onPress={print}>
                    {isSent ? 'Print again' : 'Print'}
                  </Button>
                </Stack>
              </Stack>
            </Card>
          );
        })}
      </Grid>
      <VisuallyHidden live="polite">{sent.length > 0 && `${sheets.find(({ id }) => id === sent.at(-1))!.title}, sent to the printer.`}</VisuallyHidden>
    </>
  );
}
