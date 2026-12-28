---
description: "Öğretmenin paneli. Çocuklar yalnızca ada göre dizilir; puan sütunu ve kıyas yoktur."
icon: chalkboard-user
tone: record
keywords:
  - "Öğretmen paneli"
  - "örnek ekran"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Öğretmen paneli

[Bu ekranı Storybook'ta](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/ekranlar-ogretmen-paneli--belge) telefon, tablet ve masaüstü boyunda deneyin.

## Canlı ekran

### İlk hâli

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-ogretmen-paneli--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-ogretmen-paneli--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

### Yeni sınıf

Yeni açılan sınıf: verilecek görev de, göreve basılacak buton da yoktur.

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-ogretmen-paneli--new-class&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-ogretmen-paneli--new-class&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir. Ekrandaki veri örnektir.

## Bu ekranın kuralları

- Çocuklar ada göre dizilir; puan sütunu yoktur.
- Her bölüm sıradaki adımı söyler.
- Tofy bu ekranda durmaz.

## Kullandığı bileşenler

Ekran 20 hazır bileşenden kurulur. Kendi rengi ve ölçüsü yoktur.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>ActionBar</strong></td><td>Ekranın altındaki tek ana iş; içerik kayarken yerinde kalır.</td><td><a href="../bilesenler/action-bar.md">../bilesenler/action-bar.md</a></td><td></td></tr><tr><td><strong>Button</strong></td><td>Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir.</td><td><a href="../bilesenler/button.md">../bilesenler/button.md</a></td><td></td></tr><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="../bilesenler/card.md">../bilesenler/card.md</a></td><td></td></tr><tr><td><strong>Dialog</strong></td><td>Ekranın önüne geçen ve bir karar ya da kısa bir iş isteyen pencere.</td><td><a href="../bilesenler/dialog.md">../bilesenler/dialog.md</a></td><td></td></tr><tr><td><strong>EmptyState</strong></td><td>Henüz içerik yokken ne olacağını ve ilk adımı gösteren boş ekran.</td><td><a href="../bilesenler/empty-state.md">../bilesenler/empty-state.md</a></td><td></td></tr><tr><td><strong>Grid</strong></td><td>Eşit genişlikte parçaları kaba göre bir ya da birkaç sütuna dizen düzen.</td><td><a href="../bilesenler/grid.md">../bilesenler/grid.md</a></td><td></td></tr><tr><td><strong>Heading</strong></td><td>Ekranın, bölümün ya da kartın adı.</td><td><a href="../bilesenler/heading.md">../bilesenler/heading.md</a></td><td></td></tr><tr><td><strong>ListItem</strong></td><td>Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar.</td><td><a href="../bilesenler/list-item.md">../bilesenler/list-item.md</a></td><td></td></tr><tr><td><strong>Logo</strong></td><td>TofyGo logosu: biçimi marka dosyasından, rengi bulunduğu yüzeyden gelir.</td><td><a href="../bilesenler/logo.md">../bilesenler/logo.md</a></td><td></td></tr><tr><td><strong>NavigationBar</strong></td><td>Uygulamanın ana sayfaları arasında geçiş yapan, ekranın altında duran menü.</td><td><a href="../bilesenler/navigation-bar.md">../bilesenler/navigation-bar.md</a></td><td></td></tr><tr><td><strong>PageHeader</strong></td><td>Ekranın adı, geri butonu ve en fazla bir yan iş. Çocuğun ana sayfasında yanında Tofy durur.</td><td><a href="../bilesenler/page-header.md">../bilesenler/page-header.md</a></td><td></td></tr><tr><td><strong>ReportBars</strong></td><td>Birkaç sayıyı yan yana koyup en büyüğünü öne çıkaran yatay çubuklar.</td><td><a href="../bilesenler/report-bars.md">../bilesenler/report-bars.md</a></td><td></td></tr><tr><td><strong>ReportCard</strong></td><td>Ebeveyne ya da öğretmene bir konuyu anlatan ve yapılacak tek işle biten rapor kartı.</td><td><a href="../bilesenler/report-card.md">../bilesenler/report-card.md</a></td><td></td></tr><tr><td><strong>SafeAreaScreen</strong></td><td>Ekranın dış kabı: zemin rengi, güvenli alan payı, kenar boşluğu ve altta duran parça.</td><td><a href="../bilesenler/safe-area-screen.md">../bilesenler/safe-area-screen.md</a></td><td></td></tr><tr><td><strong>Select</strong></td><td>Bir listeden tek seçim; liste ancak dokununca açılır, ekranda az yer kaplar.</td><td><a href="../bilesenler/select.md">../bilesenler/select.md</a></td><td></td></tr><tr><td><strong>SideNavigation</strong></td><td>iPad ve masaüstünde ekranın solunda duran, ana sayfalar arasında geçiş yapan menü.</td><td><a href="../bilesenler/side-navigation.md">../bilesenler/side-navigation.md</a></td><td></td></tr><tr><td><strong>Stack</strong></td><td>Parçaları alt alta ya da yan yana, hep aynı boşluklarla dizer.</td><td><a href="../bilesenler/stack.md">../bilesenler/stack.md</a></td><td></td></tr><tr><td><strong>Surface</strong></td><td>Markanın tek renkli büyük yüzeyi. Kapakta köşesinden dev pati izi taşar.</td><td><a href="../bilesenler/surface.md">../bilesenler/surface.md</a></td><td></td></tr><tr><td><strong>Table</strong></td><td>Aynı türden kayıtları sütunlarla yan yana gösterir; dar kapta her satır bir kart olur.</td><td><a href="../bilesenler/table.md">../bilesenler/table.md</a></td><td></td></tr><tr><td><strong>Text</strong></td><td>Başlık dışındaki her yazı: soru, metin, etiket, yardımcı cümle ve öğretilen kelime.</td><td><a href="../bilesenler/text.md">../bilesenler/text.md</a></td><td></td></tr></tbody></table>

## Kod

Kopyalayın, verileri kendi verinizle değiştirin.

{% tabs %}

{% tab title="React" %}

{% code title="TeacherPanel.tsx" %}
```tsx
import { useState } from 'react';
import { ChartIcon, ClassIcon, PrinterIcon } from '@tofygo/icons';
import { ActionBar, Button, Card, Dialog, EmptyState, Grid, Heading, List, ListItem, Logo, NavigationBar, PageHeader, ReportBars, ReportCard, SafeAreaScreen, Select, SideNavigation, Stack, Surface, Table, Text, useAtLeast, useToast, type TableColumn, type TableSort } from '@tofygo/react';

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
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="TeacherPanel.tsx" %}
```tsx
import { useState } from 'react';
import { ChartIcon, ClassIcon, PrinterIcon } from '@tofygo/icons';
import { ActionBar, Button, Card, Dialog, EmptyState, Grid, Heading, List, ListItem, Logo, NavigationBar, PageHeader, ReportBars, ReportCard, SafeAreaScreen, Select, SideNavigation, Stack, Surface, Table, Text, useAtLeast, useToast, type TableColumn, type TableSort } from '@tofygo/react-native';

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
```
{% endcode %}

{% endtab %}

{% endtabs %}
