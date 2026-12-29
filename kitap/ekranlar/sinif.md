---
description: "Tek sınıf: çocukları, görevleri, dosyaları ve geçmişi. Çocuklar yalnızca ada göre dizilir; puan ve kıyas yoktur."
icon: users
tone: record
keywords:
  - "Sınıf sayfası"
  - "örnek ekran"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Sınıf sayfası

[Bu ekranı Storybook'ta](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/ekranlar-sinif--belge) telefon, tablet ve masaüstü boyunda deneyin.

## Canlı ekran

### İlk hâli

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-sinif--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-sinif--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

### Yüklenirken

Sınıf yüklenirken: listenin ve kartın yeri baştan ayrılır, öbür sekmeler bekler.

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-sinif--loading&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-sinif--loading&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

### İlk ziyaret

İlk geliş: tek ipucu, çocukların nereden katılacağını gösterir.

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-sinif--first-visit&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-sinif--first-visit&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

### Yeni sınıf

Yeni açılan sınıf: davet sayfanın kendisidir, görev butonu yoktur.

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-sinif--new-class&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-sinif--new-class&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

### Satır kaydırılır

Telefon uygulamasında satır sola da kaydırılır. Aynı işler üç noktanın menüsündedir.

{% tabs %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-sinif--swipe&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir. Ekrandaki veri örnektir.

## Bu ekranın kuralları

- Çocuklar ada göre dizilir; puan, sıra ve yüzde yoktur.
- Görev butonu kime gideceğini basmadan önce yazar.
- Geri alınabilen iş sorulmaz, bildirim geri getirir.

## Kullandığı bileşenler

Ekran 45 hazır bileşenden kurulur. Kendi rengi ve ölçüsü yoktur.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>ActionBar</strong></td><td>Ekranın altındaki tek ana iş; içerik kayarken yerinde kalır.</td><td><a href="../bilesenler/action-bar.md">../bilesenler/action-bar.md</a></td><td></td></tr><tr><td><strong>Avatar</strong></td><td>Kişinin damga ya da daire biçimindeki küçük işareti: baş harfi, şehir damgası ya da eşyası.</td><td><a href="../bilesenler/avatar.md">../bilesenler/avatar.md</a></td><td></td></tr><tr><td><strong>AvatarGroup</strong></td><td>Bir sınıfı ya da aileyi yan yana duran işaretlerle gösterir, sığmayanı sayıyla yazar.</td><td><a href="../bilesenler/avatar-group.md">../bilesenler/avatar-group.md</a></td><td></td></tr><tr><td><strong>Badge</strong></td><td>Bir şeyin durumunu ya da türünü bir iki kelimeyle söyleyen, dokunulmayan küçük etiket.</td><td><a href="../bilesenler/badge.md">../bilesenler/badge.md</a></td><td></td></tr><tr><td><strong>Banner</strong></td><td>Ekranın en üstünde, kenardan kenara durur ve bütün ekranı ilgilendiren bir haberi verir.</td><td><a href="../bilesenler/banner.md">../bilesenler/banner.md</a></td><td></td></tr><tr><td><strong>Breadcrumbs</strong></td><td>Yetişkin ekranında bulunulan sayfanın yolu ve üst sayfalara dönüş.</td><td><a href="../bilesenler/breadcrumbs.md">../bilesenler/breadcrumbs.md</a></td><td></td></tr><tr><td><strong>Button</strong></td><td>Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir.</td><td><a href="../bilesenler/button.md">../bilesenler/button.md</a></td><td></td></tr><tr><td><strong>ButtonGroup</strong></td><td>Aynı şey üstünde çalışan butonları bir arada tutar: bitişik ya da aralıklı.</td><td><a href="../bilesenler/button-group.md">../bilesenler/button-group.md</a></td><td></td></tr><tr><td><strong>Calendar</strong></td><td>Ayın günlerini gösterir ve bir gün seçtirir.</td><td><a href="../bilesenler/calendar.md">../bilesenler/calendar.md</a></td><td></td></tr><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="../bilesenler/card.md">../bilesenler/card.md</a></td><td></td></tr><tr><td><strong>ChildRow</strong></td><td>Listede bir çocuğun satırı: adı ve son yaptığı iş.</td><td><a href="../bilesenler/child-row.md">../bilesenler/child-row.md</a></td><td></td></tr><tr><td><strong>CoachMark</strong></td><td>İlk kez gelene tek bir öğeyi gösteren, öğeyi kapatmayan balon.</td><td><a href="../bilesenler/coach-mark.md">../bilesenler/coach-mark.md</a></td><td></td></tr><tr><td><strong>ContextMenu</strong></td><td>Bir satır ya da kart için sağ tıkla, uzun basarak veya üç noktayla açılan menü.</td><td><a href="../bilesenler/context-menu.md">../bilesenler/context-menu.md</a></td><td></td></tr><tr><td><strong>CopyButton</strong></td><td>Kısa bir yazıyı panoya alan buton: sınıf kodu, davet bağlantısı.</td><td><a href="../bilesenler/copy-button.md">../bilesenler/copy-button.md</a></td><td></td></tr><tr><td><strong>DatePicker</strong></td><td>Formda bir gün: elle yazılır ya da takvimden seçilir.</td><td><a href="../bilesenler/date-picker.md">../bilesenler/date-picker.md</a></td><td></td></tr><tr><td><strong>DescriptionList</strong></td><td>Bir kaydın bilgilerini ad ve değer çiftleri olarak dizer.</td><td><a href="../bilesenler/description-list.md">../bilesenler/description-list.md</a></td><td></td></tr><tr><td><strong>Dialog</strong></td><td>Ekranın önüne geçen ve bir karar ya da kısa bir iş isteyen pencere.</td><td><a href="../bilesenler/dialog.md">../bilesenler/dialog.md</a></td><td></td></tr><tr><td><strong>Divider</strong></td><td>Aynı kutudaki iki grubu ince bir çizgiyle ayırır.</td><td><a href="../bilesenler/divider.md">../bilesenler/divider.md</a></td><td></td></tr><tr><td><strong>DropdownMenu</strong></td><td>Bir butondan açılan işler listesi.</td><td><a href="../bilesenler/dropdown-menu.md">../bilesenler/dropdown-menu.md</a></td><td></td></tr><tr><td><strong>FileUpload</strong></td><td>Yetişkinin dosya verdiği alan: seçer ya da bırakır, her dosya bir satır olur.</td><td><a href="../bilesenler/file-upload.md">../bilesenler/file-upload.md</a></td><td></td></tr><tr><td><strong>FilterBar</strong></td><td>Uzun listenin üstünde durur, seçileni hemen uygular ve kalan sayıyı yazar.</td><td><a href="../bilesenler/filter-bar.md">../bilesenler/filter-bar.md</a></td><td></td></tr><tr><td><strong>Grid</strong></td><td>Eşit genişlikte parçaları kaba göre bir ya da birkaç sütuna dizen düzen.</td><td><a href="../bilesenler/grid.md">../bilesenler/grid.md</a></td><td></td></tr><tr><td><strong>Heading</strong></td><td>Ekranın, bölümün ya da kartın adı.</td><td><a href="../bilesenler/heading.md">../bilesenler/heading.md</a></td><td></td></tr><tr><td><strong>IconButton</strong></td><td>Yalnızca ikonu görünen buton; adı ekran okuyucuya söylenir.</td><td><a href="../bilesenler/icon-button.md">../bilesenler/icon-button.md</a></td><td></td></tr><tr><td><strong>Indicator</strong></td><td>Bir parçanın köşesinde duran ve orada yeni bir şey olduğunu söyleyen küçük nokta.</td><td><a href="../bilesenler/indicator.md">../bilesenler/indicator.md</a></td><td></td></tr><tr><td><strong>ListItem</strong></td><td>Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar.</td><td><a href="../bilesenler/list-item.md">../bilesenler/list-item.md</a></td><td></td></tr><tr><td><strong>PageHeader</strong></td><td>Ekranın adı, geri butonu ve en fazla bir yan iş; çocuğun ana sayfasında yanında Tofy durur.</td><td><a href="../bilesenler/page-header.md">../bilesenler/page-header.md</a></td><td></td></tr><tr><td><strong>Pagination</strong></td><td>Uzun bir listeyi sayfalara böler ve sayfalar arasında gezdirir.</td><td><a href="../bilesenler/pagination.md">../bilesenler/pagination.md</a></td><td></td></tr><tr><td><strong>Popover</strong></td><td>Bir butonun yanında açılan, ekranı kapatmayan küçük bilgi paneli.</td><td><a href="../bilesenler/popover.md">../bilesenler/popover.md</a></td><td></td></tr><tr><td><strong>QRCode</strong></td><td>Telefonun kamerasıyla okunan kare kod: sınıfa katılmak ya da uygulamayı indirmek için.</td><td><a href="../bilesenler/qrcode.md">../bilesenler/qrcode.md</a></td><td></td></tr><tr><td><strong>SafeAreaScreen</strong></td><td>Ekranın dış kabı: zemin rengi, güvenli alan payı, kenar boşluğu ve altta duran parça.</td><td><a href="../bilesenler/safe-area-screen.md">../bilesenler/safe-area-screen.md</a></td><td></td></tr><tr><td><strong>ScrollArea</strong></td><td>Uzun içeriği ekranın bir bölümünde kaydıran, devamı olduğunu gösteren alan.</td><td><a href="../bilesenler/scroll-area.md">../bilesenler/scroll-area.md</a></td><td></td></tr><tr><td><strong>SearchField</strong></td><td>Bir listede ad ya da kelime aratır; yazdıkça sonuç gelir.</td><td><a href="../bilesenler/search-field.md">../bilesenler/search-field.md</a></td><td></td></tr><tr><td><strong>Select</strong></td><td>Bir listeden tek seçim; liste ancak dokununca açılır, ekranda az yer kaplar.</td><td><a href="../bilesenler/select.md">../bilesenler/select.md</a></td><td></td></tr><tr><td><strong>Skeleton</strong></td><td>İçerik gelene kadar yerini tutan, kıpırdamayan açık lila biçim.</td><td><a href="../bilesenler/skeleton.md">../bilesenler/skeleton.md</a></td><td></td></tr><tr><td><strong>SplitView</strong></td><td>Solda kayıtların listesi, sağda seçilen kaydın ayrıntısı.</td><td><a href="../bilesenler/split-view.md">../bilesenler/split-view.md</a></td><td></td></tr><tr><td><strong>Stack</strong></td><td>Parçaları alt alta ya da yan yana, hep aynı boşluklarla dizer.</td><td><a href="../bilesenler/stack.md">../bilesenler/stack.md</a></td><td></td></tr><tr><td><strong>Tabs</strong></td><td>Aynı ekranın bölümleri arasında, ekrandan ayrılmadan geçiş.</td><td><a href="../bilesenler/tabs.md">../bilesenler/tabs.md</a></td><td></td></tr><tr><td><strong>TagInput</strong></td><td>Yazarak eklenen kısa etiketler, yalnızca yetişkin ekranında.</td><td><a href="../bilesenler/tag-input.md">../bilesenler/tag-input.md</a></td><td></td></tr><tr><td><strong>Text</strong></td><td>Başlık dışındaki her yazı: soru, metin, etiket, yardımcı cümle ve öğretilen kelime.</td><td><a href="../bilesenler/text.md">../bilesenler/text.md</a></td><td></td></tr><tr><td><strong>Timeline</strong></td><td>Olanları gün gün, en yenisi başta anlatan yol.</td><td><a href="../bilesenler/timeline.md">../bilesenler/timeline.md</a></td><td></td></tr><tr><td><strong>Timestamp</strong></td><td>Bir anı okuyanın saatine göre yazar ve kendisi tazeler.</td><td><a href="../bilesenler/timestamp.md">../bilesenler/timestamp.md</a></td><td></td></tr><tr><td><strong>ToggleButton</strong></td><td>Basınca açık kalan, yeniden basınca kapanan buton: altyazı, yavaş ses.</td><td><a href="../bilesenler/toggle-button.md">../bilesenler/toggle-button.md</a></td><td></td></tr><tr><td><strong>Toolbar</strong></td><td>Aynı içerik üstünde çalışan ikonlu işler, yalnızca yetişkin ekranında.</td><td><a href="../bilesenler/toolbar.md">../bilesenler/toolbar.md</a></td><td></td></tr><tr><td><strong>Tooltip</strong></td><td>Bir butona bağlı, bir cümlelik açıklama.</td><td><a href="../bilesenler/tooltip.md">../bilesenler/tooltip.md</a></td><td></td></tr></tbody></table>

## Kod

Kopyalayın, verileri kendi verinizle değiştirin.

{% tabs %}

{% tab title="React" %}

{% code title="ClassPage.tsx" %}
```tsx
import { useState, type ComponentType, type ReactNode } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, ClipboardPlusIcon, FlashcardsIcon, ListeningIcon, MegaphoneIcon, PrinterIcon, ReadingIcon, SpeakerIcon, SpeakingIcon, UserMinusIcon, UserPlusIcon, WritingIcon, type IconData } from '@tofygo/icons';
import { ActionBar, Avatar, AvatarGroup, Badge, Banner, Breadcrumbs, Button, ButtonGroup, Calendar, Card, ChildRow, CoachMark, ContextMenu, CopyButton, DatePicker, DescriptionList, Dialog, Divider, DropdownMenu, FileUpload, FilterBar, formatDay, Grid, Heading, IconButton, Indicator, List, ListItem, PageHeader, Pagination, Popover, QRCode, SafeAreaScreen, ScrollArea, SearchField, searchItems, Select, Skeleton, SplitView, Stack, Tabs, TagInput, Text, Timeline, Timestamp, today, ToggleButton, Toolbar, Tooltip, useAtLeast, useFileUpload, usePagination, useToast, type AvatarColor, type DayString, type FilterOption, type FilterValue, type PickedFile, type Skill, type TimelineEntry, type UploadItem } from '@tofygo/react';

export interface ClassMember {
  id: string;
  name: string;
  color: AvatarColor;
  /** Satırda yazan son iş. */
  activity: string;
  /** Şu sıra çalıştığı beceri. Puan ya da sıra değildir. */
  skill: Skill;
  /** Süzgecin baktığı son geliş; `lastVisit` onun saatidir. */
  visit: 'week' | 'earlier';
  lastVisit: string;
  since: string;
  /** Yeniden bakılacak kelimeler. */
  words: string[];
  /** Hikâyeler bu çocuğa sesli okunur. */
  readAloud: boolean;
}

export interface ClassTask {
  id: string;
  title: string;
  day: DayString;
  /** Bitirenlerin ve bitirmeyenlerin kimlikleri. */
  finished: string[];
  open: string[];
  /** Öğretmenin daha bakmadığı cevaplar. */
  fresh?: number;
}

/** Bir çocuk için yapılan iş. Satırın menüsü ve karttaki araç çubuğu aynı listeyi çizer. */
export type ChildJob = { type?: undefined; id: string; label: string; icon: IconData; onPress: () => void } | { type: 'separator'; id: string };

export interface ClassPageProps {
  className: string;
  subject: string;
  /** Yüklenene kadar verilmez: listenin ve kartın yeri baştan ayrılır. */
  members?: ClassMember[];
  tasks: ClassTask[];
  /** Verilebilecek görevler. */
  library: { id: string; title: string }[];
  /** En yenisi başta. */
  history: TimelineEntry[];
  files: UploadItem[];
  words: string[];
  /** Okulun duyurusu. O gün takvimde seçilmez. */
  notice?: { title: string; description: string; day: DayString };
  invite: { code: string; link: string; familyLink: string };
  /** Sınıf ilk kez açılıyorsa davet butonu gösterilir. */
  firstVisit?: boolean;
  /** Satırın menüsü. Telefon uygulaması SwipeActions verir: aynı işler kaydırınca da gelir. */
  RowMenu?: ComponentType<{ label: string; items: ChildJob[]; children: ReactNode }>;
  onGo: (page: string) => void;
  onGiveTask: (task: string, childIds: string[], day: DayString) => void;
  /** Öğretmen görevin cevaplarına baktı. */
  onLook: (taskId: string) => void;
  onPrint: (paper: string) => void;
  onReadAloud: (childId: string, on: boolean) => void;
  /** `away` doğruysa çıkar, yanlışsa geri getirir. */
  onTakeOut: (childId: string, away: boolean) => void;
  onRemoveFile: (fileId: string, away: boolean) => void;
  onUpload: (file: PickedFile) => Promise<void>;
  onWordsChange: (words: string[]) => void;
  /** Yalnızca telefon: sistemin dosya seçicisi. */
  openPicker?: () => Promise<PickedFile[]>;
}

const skills = {
  reading: { label: 'Reading', icon: ReadingIcon },
  listening: { label: 'Listening', icon: ListeningIcon },
  speaking: { label: 'Speaking', icon: SpeakingIcon },
  writing: { label: 'Writing', icon: WritingIcon },
};
const filterOptions: FilterOption[] = [
  { id: 'skill', label: 'Skill', multiple: true, options: Object.entries(skills).map(([value, { label }]) => ({ value, label })) },
  { id: 'visit', label: 'Last visit', options: [{ value: 'week', label: 'In the last 7 days' }, { value: 'earlier', label: 'Before that' }] },
];
const papers = ['The class list', 'A name card for each desk', 'A letter for each family'];
/** Liste kısa tutulur: geniş ekranda son satıra basılınca da yandaki kart ekrandadır. */
const perPage = 6;

const dayName = (day: DayString) => (day === today() ? 'today' : formatDay(day, 'en', 'short'));
const titles = (tasks: ClassTask[]) => tasks.map(({ title }) => title).join(', ');

const Panel = ({ title, children }: { title: string; children: ReactNode }) => (
  <Card size="lg">
    <Stack gap="md" align="stretch">
      <Heading level={2} size="card">
        {title}
      </Heading>
      {children}
    </Stack>
  </Card>
);

/** Çocuklar kodla, aileler bağlantıyla gelir. */
const Invite = ({ className, code, link, familyLink }: ClassPageProps['invite'] & { className: string }) => (
  <Grid maxColumns={2} gap="md">
    <Stack align="center">
      <QRCode value={link} label={`Scan to join ${className}`} caption={code} />
    </Stack>
    <Stack gap="md" align="stretch">
      <Stack gap="xs" align="start">
        <Text strong>For children</Text>
        <Text>Scan it, or type the code.</Text>
        <CopyButton value={code} label="Copy the code" />
      </Stack>
      <Divider />
      <Stack gap="xs" align="start">
        <Text strong>For families</Text>
        <Text>They get the weekly report with this link.</Text>
        <CopyButton value={familyLink} label="Copy the link" />
      </Stack>
    </Stack>
  </Grid>
);

/** Tek sınıf: çocukları, görevleri, dosyaları ve geçmişi. Çocuklar yalnızca ada göre dizilir; puan ve kıyas yoktur. */
export function ClassPage({ className, subject, members, tasks, library, history, files, words, notice, invite, firstVisit = false, RowMenu = ContextMenu, onGo, onGiveTask, onLook, onPrint, onReadAloud, onTakeOut, onRemoveFile, onUpload, onWordsChange, openPicker }: ClassPageProps) {
  const wide = useAtLeast('md');
  const toast = useToast();
  const upload = useFileUpload({ onUpload: ({ id, file }) => void onUpload(file).then(() => upload.done(id), () => upload.stop(id)) });
  const [tab, setTab] = useState('children');
  const [isNoticed, setNoticed] = useState(false);
  const [isShown, setShown] = useState(firstVisit);
  const [asks, setAsks] = useState<'invite' | 'task'>();
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<FilterValue>({});
  const [openId, setOpenId] = useState<string>();
  const [picked, setPicked] = useState<DayString | null>(today());
  const [task, setTask] = useState(library[0]!.id);
  const [group, setGroup] = useState<ClassMember[]>([]);

  const isNew = members?.length === 0;
  const everyone = [...(members ?? [])].sort((a, b) => a.name.localeCompare(b.name));
  const found = searchItems(everyone, query, ({ name }) => name).filter((one) => Object.entries(filters).every(([id, chosen]) => chosen.includes(one[id as 'skill' | 'visit'])));
  const { page, pageCount, go } = usePagination({ pageCount: Math.ceil(found.length / perPage) });
  // Kart hep listedeki birinindir: arama tek çocuk bulduysa onunki açılır.
  const child = found.find(({ id }) => id === openId) ?? found[0] ?? everyone[0];
  const at = found.findIndex(({ id }) => id === child?.id);
  // Okunamayan tarih alanda kalır, görevler o sırada bugünden ayrılır.
  const day = picked ?? today();
  const given = tasks.filter((one) => one.day <= today());
  const byDay = [...tasks].sort((a, b) => a.day.localeCompare(b.day));
  const isOff = (one: DayString) => one === notice?.day;

  const whoIs = (some: ClassMember[]) => (some.length === 1 ? some[0]!.name : some.length === everyone.length ? 'the class' : `${some.length} children`);
  const namesOf = (ids: string[]) => everyone.filter(({ id }) => ids.includes(id)).map(({ name }) => name).join(', ');
  // Görev geçmiş bir güne verilmez: o zaman bugün açılır.
  const taskDay = tab === 'tasks' && day > today() ? day : today();
  // Liste daraldıysa görev listede kalanlara gider, telefonda çocuğun kartı açıksa ona.
  const target = tab !== 'children' || found.length === 0 ? everyone : !wide && openId && child ? [child] : found;
  const ask = (some: ClassMember[]) => {
    setGroup(some);
    setAsks('task');
  };
  const giveTask = everyone.length > 0 && (
    <Button size="md" onPress={() => ask(target)}>
      {tab === 'tasks' ? `Give a task for ${dayName(taskDay)}` : `Give a task to ${whoIs(target)}`}
    </Button>
  );
  const give = () => {
    setAsks(undefined);
    onGiveTask(task, group.map(({ id }) => id), taskDay);
    toast.show({ title: `The task is on its way to ${whoIs(group)}.`, tone: 'correct' });
  };
  const print = (paper: string) => {
    onPrint(paper);
    toast.show({ title: `${paper} is on its way to the printer.`, tone: 'correct' });
  };
  /** Geri alınabilen iş sorulmadan yapılır, haber geri almayı sunar. */
  const undoable = (title: string, back: string, change: (away: boolean) => void) => {
    change(true);
    toast.show({ title, action: { label: back, onPress: () => change(false) } });
  };
  const jobsFor = (one: ClassMember): ChildJob[] => [
    { id: 'task', label: `Give ${one.name} a task`, icon: ClipboardPlusIcon, onPress: () => ask([one]) },
    { id: 'report', label: 'Print the report', icon: PrinterIcon, onPress: () => print(`The report for ${one.name}`) },
    { id: 'cards', label: 'Print word cards', icon: FlashcardsIcon, onPress: () => print(`A card set for ${one.name}`) },
    { type: 'separator', id: 'line' },
    {
      id: 'out',
      label: 'Take out of the class',
      icon: UserMinusIcon,
      onPress: () => {
        setOpenId(undefined);
        undoable(`${one.name} is out of the class.`, `Bring ${one.name} back`, (away) => onTakeOut(one.id, away));
      },
    },
  ];
  /** Kartta sıradaki çocuk açılınca liste de onun sayfasına geçer. */
  const step = (way: 1 | -1) => {
    setOpenId(found[at + way]!.id);
    go(Math.floor((at + way) / perPage) + 1);
  };

  const list = (
    <Stack gap="sm" align="stretch">
      <Stack direction="horizontal" align="start" gap="xs">
        <Stack align="stretch" grow>
          <SearchField
            hideLabel
            label="Find a child"
            placeholder="Find a child"
            value={query}
            onChange={(text) => {
              setQuery(text);
              go(1);
            }}
            resultCount={members && found.length}
            emptyMessage="No match. Try the first letters."
          />
        </Stack>
        <DropdownMenu label="Print for the class" trigger={<IconButton variant="secondary" icon={PrinterIcon} label="Print" />} items={papers.map((paper) => ({ id: paper, label: paper, onPress: () => print(paper) }))} />
      </Stack>
      <FilterBar
        label="Filter the children"
        filters={filterOptions}
        value={filters}
        onChange={(next) => {
          setFilters(next);
          go(1);
        }}
        result={found.length < everyone.length ? `${found.length} of ${everyone.length}` : undefined}
      />
      {!members && <Skeleton kind="row" count={perPage} label="Loading the class" />}
      {members && found.length === 0 && !query && <Text tone="soft">No child has all of these. Take one filter out.</Text>}
      {found.length > 0 && (
        <List label="Children" divided>
          {found.slice((page - 1) * perPage, page * perPage).map((one) => (
            <RowMenu key={one.id} label={`More for ${one.name}`} items={jobsFor(one)}>
              <ChildRow name={one.name} avatar={{ color: one.color }} activity={one.activity} selected={wide ? one === child : undefined} onPress={() => setOpenId(one.id)} />
            </RowMenu>
          ))}
        </List>
      )}
      <Pagination label="Children" page={page} pageCount={pageCount} onChange={go} />
    </Stack>
  );

  const card = (
    <Card size="lg">
      {child ? (
        <Stack gap="md" align="stretch">
          <Stack direction="horizontal" gap="sm" justify="between" wrap>
            <Stack direction="horizontal" gap="sm">
              <Avatar name={child.name} color={child.color} size="lg" decorative />
              <Stack gap="xs" align="start">
                <Heading level={2} size="title">
                  {child.name}
                </Heading>
                <Badge icon={skills[child.skill].icon}>{skills[child.skill].label}</Badge>
              </Stack>
            </Stack>
            <Stack direction="horizontal" gap="sm" wrap>
              <ToggleButton size="sm" icon={SpeakerIcon} selected={child.readAloud} onChange={(on) => onReadAloud(child.id, on)} accessibilityLabel={`Read aloud for ${child.name}`}>
                Read aloud
              </ToggleButton>
              <ButtonGroup size="sm" label="Other children">
                <IconButton variant="secondary" icon={ChevronLeftIcon} label="Previous child" disabled={at <= 0} onPress={() => step(-1)} />
                <IconButton variant="secondary" icon={ChevronRightIcon} label="Next child" disabled={at === found.length - 1} onPress={() => step(1)} />
              </ButtonGroup>
            </Stack>
          </Stack>
          {/* Telefonda alttaki buton görevi zaten bu çocuğa verir. */}
          <Toolbar label={`For ${child.name}`} items={jobsFor(child).slice(wide ? 0 : 1)} />
          <DescriptionList
            emptyText="None"
            items={[
              { id: 'visit', term: 'Last visit', description: <Timestamp value={child.lastVisit} /> },
              { id: 'open', term: 'Still open', description: titles(given.filter(({ open }) => open.includes(child.id))) },
              { id: 'finished', term: 'Finished', description: titles(given.filter(({ finished }) => finished.includes(child.id))) },
              {
                id: 'words',
                term: 'Words to look at again',
                description:
                  child.words.length === 0 ? null : (
                    <Stack direction="horizontal" gap="xs">
                      <Text>{child.words.join(', ')}</Text>
                      <Tooltip content="The next story asks them again." label="About these words" />
                    </Stack>
                  ),
              },
              { id: 'since', term: 'In the class since', description: <Timestamp value={child.since} format="day" /> },
            ]}
          />
        </Stack>
      ) : (
        <Skeleton kind="row" count={5} />
      )}
    </Card>
  );

  const taskList = (title: string, some: ClassTask[]) => (
    <Panel title={title}>
      {some.length === 0 ? (
        <Text tone="soft">Nothing here yet.</Text>
      ) : (
        <List label={title} divided>
          {some.map(({ id, title: name, day: opens, finished, open, fresh }) => {
            const who = opens > today() ? 'Who gets it' : 'Who finished';
            return (
              <ListItem
                key={id}
                title={name}
                description={opens === today() ? 'Today' : dayName(opens)}
                trailing={
                  <Stack direction="horizontal" gap="xs">
                    {/* Sayı butonun köşesinde değil yanındadır: büyük yazıda butonun son harfini örtmez. */}
                    {fresh !== undefined && <Indicator size="sm" label="New answers" count={fresh} />}
                    <Popover
                      title={name}
                      onOpenChange={(isOpen) => isOpen && onLook(id)}
                      trigger={
                        <Button size="xs" variant="secondary" accessibilityLabel={`${who}: ${name}${fresh ? `, ${fresh} new` : ''}`}>
                          {who}
                        </Button>
                      }
                    >
                      <DescriptionList size="sm" emptyText="Nobody yet" items={opens > today() ? [{ id: 'open', term: 'It goes to', description: namesOf(open) }] : [{ id: 'finished', term: 'Finished', description: namesOf(finished) }, { id: 'open', term: 'Still open', description: namesOf(open) }]} />
                    </Popover>
                  </Stack>
                }
              />
            );
          })}
        </List>
      )}
    </Panel>
  );

  const removeFile = (id: string) => {
    const file = files.find((one) => one.id === id);
    if (file) undoable(`${file.name} is off the shelf.`, 'Bring it back', (away) => onRemoveFile(id, away));
    else upload.remove(id);
  };

  const inviteButton = !isNew && (
    <CoachMark open={isShown} onOpenChange={setShown} message="New children and families join from here.">
      <Button variant="secondary" size="md" icon={UserPlusIcon} onPress={() => setAsks('invite')}>
        Invite
      </Button>
    </CoachMark>
  );

  const pages = {
    children: isNew ? (
      <Panel title="No children yet">
        <Invite className={className} {...invite} />
      </Panel>
    ) : (
      <SplitView listLabel="Children" detailLabel={child?.name ?? 'Child'} showDetail={openId !== undefined} onBack={() => setOpenId(undefined)} list={list} detail={card} />
    ),
    tasks: (
      <Grid itemWidth="lg" maxColumns={3} gap="lg">
        {wide ? (
          <Stack gap="sm" align="stretch">
            <Stack gap="xs" align="stretch">
              <Heading level={2} size="card">
                Pick a day
              </Heading>
              {notice && (
                <Text size="helper" tone="soft">
                  {notice.title}
                </Text>
              )}
            </Stack>
            <Calendar label="Pick a day" value={picked} onChange={setPicked} isUnavailable={isOff} />
          </Stack>
        ) : (
          <DatePicker label="Pick a day" description={notice?.title} value={picked} onChange={setPicked} isUnavailable={isOff} />
        )}
        {taskList(`From ${dayName(day)}`, byDay.filter((one) => one.day >= day))}
        {taskList(`Before ${dayName(day)}`, byDay.filter((one) => one.day < day).reverse())}
      </Grid>
    ),
    files: (
      <Card size="lg">
        <Grid itemWidth="lg" maxColumns={2} gap="lg">
          <FileUpload label="Pages for the class" description="Children see them on the class shelf." multiple accept={['.pdf']} maxBytes={10 * 1024 * 1024} files={[...files, ...upload.items]} onPick={upload.add} onRetry={upload.retry} onRemove={removeFile} openPicker={openPicker} />
          <TagInput label="Words in these pages" description="Up to eight. The next stories use them too." placeholder="Type a word" max={8} value={words} onChange={onWordsChange} />
        </Grid>
      </Card>
    ),
    history: (
      <Grid itemWidth="lg" maxColumns={2} gap="lg">
        <Panel title="Latest">
          <Timeline label="Latest" entries={history.slice(0, 5)} empty="The first child will show here." />
        </Panel>
        {history.length > 5 && (
          <Panel title="Earlier">
            <ScrollArea label="Earlier" maxHeight="lg">
              <Timeline label="Earlier" size="sm" entries={history.slice(5)} />
            </ScrollArea>
          </Panel>
        )}
      </Grid>
    ),
  };

  return (
    <SafeAreaScreen
      width="wide"
      scroll
      banner={notice && !isNoticed && <Banner icon={MegaphoneIcon} title={notice.title} description={notice.description} onClose={() => setNoticed(true)} />}
      footer={!wide && (tab === 'children' || tab === 'tasks') && giveTask && <ActionBar>{giveTask}</ActionBar>}
    >
      <Stack gap="xs" align="stretch">
        <Breadcrumbs size="sm" items={[{ id: 'home', label: 'Home' }, { id: 'classes', label: 'Classes' }, { id: 'class', label: className }]} onPress={onGo} />
        <PageHeader title={className} description={everyone.length > 0 ? `${everyone.length} children · ${subject}` : subject} action={wide ? giveTask : inviteButton} />
      </Stack>
      {wide && !isNew && (
        <Stack direction="horizontal" gap="sm" justify="between">
          {members ? <AvatarGroup label={`Children in ${className}`} avatars={everyone} max={8} /> : <Skeleton kind="avatar" />}
          {inviteButton}
        </Stack>
      )}
      <Tabs
        label={className}
        value={tab}
        onChange={setTab}
        tabs={[
          { id: 'children', label: 'Children', content: pages.children },
          { id: 'tasks', label: 'Tasks', content: pages.tasks, disabled: !members },
          { id: 'files', label: 'Files', content: pages.files, disabled: !members },
          { id: 'history', label: 'History', content: pages.history, disabled: !members },
        ]}
      />
      <Dialog open={asks === 'invite'} onOpenChange={() => setAsks(undefined)} title={`Invite to ${className}`}>
        <Invite className={className} {...invite} />
      </Dialog>
      <Dialog
        open={asks === 'task'}
        onOpenChange={() => setAsks(undefined)}
        title={`Give a task to ${whoIs(group)}`}
        description={`It opens ${taskDay === today() ? 'today' : `on ${dayName(taskDay)}`}. There is no time limit.`}
        actions={
          <Button size="md" onPress={give}>
            Give the task
          </Button>
        }
      >
        <Select label="Task" options={library.map(({ id, title }) => ({ value: id, label: title }))} value={task} onChange={setTask} />
      </Dialog>
    </SafeAreaScreen>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ClassPage.tsx" %}
```tsx
import { useState, type ComponentType, type ReactNode } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, ClipboardPlusIcon, FlashcardsIcon, ListeningIcon, MegaphoneIcon, PrinterIcon, ReadingIcon, SpeakerIcon, SpeakingIcon, UserMinusIcon, UserPlusIcon, WritingIcon, type IconData } from '@tofygo/icons';
import { ActionBar, Avatar, AvatarGroup, Badge, Banner, Breadcrumbs, Button, ButtonGroup, Calendar, Card, ChildRow, CoachMark, ContextMenu, CopyButton, DatePicker, DescriptionList, Dialog, Divider, DropdownMenu, FileUpload, FilterBar, formatDay, Grid, Heading, IconButton, Indicator, List, ListItem, PageHeader, Pagination, Popover, QRCode, SafeAreaScreen, ScrollArea, SearchField, searchItems, Select, Skeleton, SplitView, Stack, Tabs, TagInput, Text, Timeline, Timestamp, today, ToggleButton, Toolbar, Tooltip, useAtLeast, useFileUpload, usePagination, useToast, type AvatarColor, type DayString, type FilterOption, type FilterValue, type PickedFile, type Skill, type TimelineEntry, type UploadItem } from '@tofygo/react-native';

export interface ClassMember {
  id: string;
  name: string;
  color: AvatarColor;
  /** Satırda yazan son iş. */
  activity: string;
  /** Şu sıra çalıştığı beceri. Puan ya da sıra değildir. */
  skill: Skill;
  /** Süzgecin baktığı son geliş; `lastVisit` onun saatidir. */
  visit: 'week' | 'earlier';
  lastVisit: string;
  since: string;
  /** Yeniden bakılacak kelimeler. */
  words: string[];
  /** Hikâyeler bu çocuğa sesli okunur. */
  readAloud: boolean;
}

export interface ClassTask {
  id: string;
  title: string;
  day: DayString;
  /** Bitirenlerin ve bitirmeyenlerin kimlikleri. */
  finished: string[];
  open: string[];
  /** Öğretmenin daha bakmadığı cevaplar. */
  fresh?: number;
}

/** Bir çocuk için yapılan iş. Satırın menüsü ve karttaki araç çubuğu aynı listeyi çizer. */
export type ChildJob = { type?: undefined; id: string; label: string; icon: IconData; onPress: () => void } | { type: 'separator'; id: string };

export interface ClassPageProps {
  className: string;
  subject: string;
  /** Yüklenene kadar verilmez: listenin ve kartın yeri baştan ayrılır. */
  members?: ClassMember[];
  tasks: ClassTask[];
  /** Verilebilecek görevler. */
  library: { id: string; title: string }[];
  /** En yenisi başta. */
  history: TimelineEntry[];
  files: UploadItem[];
  words: string[];
  /** Okulun duyurusu. O gün takvimde seçilmez. */
  notice?: { title: string; description: string; day: DayString };
  invite: { code: string; link: string; familyLink: string };
  /** Sınıf ilk kez açılıyorsa davet butonu gösterilir. */
  firstVisit?: boolean;
  /** Satırın menüsü. Telefon uygulaması SwipeActions verir: aynı işler kaydırınca da gelir. */
  RowMenu?: ComponentType<{ label: string; items: ChildJob[]; children: ReactNode }>;
  onGo: (page: string) => void;
  onGiveTask: (task: string, childIds: string[], day: DayString) => void;
  /** Öğretmen görevin cevaplarına baktı. */
  onLook: (taskId: string) => void;
  onPrint: (paper: string) => void;
  onReadAloud: (childId: string, on: boolean) => void;
  /** `away` doğruysa çıkar, yanlışsa geri getirir. */
  onTakeOut: (childId: string, away: boolean) => void;
  onRemoveFile: (fileId: string, away: boolean) => void;
  onUpload: (file: PickedFile) => Promise<void>;
  onWordsChange: (words: string[]) => void;
  /** Yalnızca telefon: sistemin dosya seçicisi. */
  openPicker?: () => Promise<PickedFile[]>;
}

const skills = {
  reading: { label: 'Reading', icon: ReadingIcon },
  listening: { label: 'Listening', icon: ListeningIcon },
  speaking: { label: 'Speaking', icon: SpeakingIcon },
  writing: { label: 'Writing', icon: WritingIcon },
};
const filterOptions: FilterOption[] = [
  { id: 'skill', label: 'Skill', multiple: true, options: Object.entries(skills).map(([value, { label }]) => ({ value, label })) },
  { id: 'visit', label: 'Last visit', options: [{ value: 'week', label: 'In the last 7 days' }, { value: 'earlier', label: 'Before that' }] },
];
const papers = ['The class list', 'A name card for each desk', 'A letter for each family'];
/** Liste kısa tutulur: geniş ekranda son satıra basılınca da yandaki kart ekrandadır. */
const perPage = 6;

const dayName = (day: DayString) => (day === today() ? 'today' : formatDay(day, 'en', 'short'));
const titles = (tasks: ClassTask[]) => tasks.map(({ title }) => title).join(', ');

const Panel = ({ title, children }: { title: string; children: ReactNode }) => (
  <Card size="lg">
    <Stack gap="md" align="stretch">
      <Heading level={2} size="card">
        {title}
      </Heading>
      {children}
    </Stack>
  </Card>
);

/** Çocuklar kodla, aileler bağlantıyla gelir. */
const Invite = ({ className, code, link, familyLink }: ClassPageProps['invite'] & { className: string }) => (
  <Grid maxColumns={2} gap="md">
    <Stack align="center">
      <QRCode value={link} label={`Scan to join ${className}`} caption={code} />
    </Stack>
    <Stack gap="md" align="stretch">
      <Stack gap="xs" align="start">
        <Text strong>For children</Text>
        <Text>Scan it, or type the code.</Text>
        <CopyButton value={code} label="Copy the code" />
      </Stack>
      <Divider />
      <Stack gap="xs" align="start">
        <Text strong>For families</Text>
        <Text>They get the weekly report with this link.</Text>
        <CopyButton value={familyLink} label="Copy the link" />
      </Stack>
    </Stack>
  </Grid>
);

/** Tek sınıf: çocukları, görevleri, dosyaları ve geçmişi. Çocuklar yalnızca ada göre dizilir; puan ve kıyas yoktur. */
export function ClassPage({ className, subject, members, tasks, library, history, files, words, notice, invite, firstVisit = false, RowMenu = ContextMenu, onGo, onGiveTask, onLook, onPrint, onReadAloud, onTakeOut, onRemoveFile, onUpload, onWordsChange, openPicker }: ClassPageProps) {
  const wide = useAtLeast('md');
  const toast = useToast();
  const upload = useFileUpload({ onUpload: ({ id, file }) => void onUpload(file).then(() => upload.done(id), () => upload.stop(id)) });
  const [tab, setTab] = useState('children');
  const [isNoticed, setNoticed] = useState(false);
  const [isShown, setShown] = useState(firstVisit);
  const [asks, setAsks] = useState<'invite' | 'task'>();
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<FilterValue>({});
  const [openId, setOpenId] = useState<string>();
  const [picked, setPicked] = useState<DayString | null>(today());
  const [task, setTask] = useState(library[0]!.id);
  const [group, setGroup] = useState<ClassMember[]>([]);

  const isNew = members?.length === 0;
  const everyone = [...(members ?? [])].sort((a, b) => a.name.localeCompare(b.name));
  const found = searchItems(everyone, query, ({ name }) => name).filter((one) => Object.entries(filters).every(([id, chosen]) => chosen.includes(one[id as 'skill' | 'visit'])));
  const { page, pageCount, go } = usePagination({ pageCount: Math.ceil(found.length / perPage) });
  // Kart hep listedeki birinindir: arama tek çocuk bulduysa onunki açılır.
  const child = found.find(({ id }) => id === openId) ?? found[0] ?? everyone[0];
  const at = found.findIndex(({ id }) => id === child?.id);
  // Okunamayan tarih alanda kalır, görevler o sırada bugünden ayrılır.
  const day = picked ?? today();
  const given = tasks.filter((one) => one.day <= today());
  const byDay = [...tasks].sort((a, b) => a.day.localeCompare(b.day));
  const isOff = (one: DayString) => one === notice?.day;

  const whoIs = (some: ClassMember[]) => (some.length === 1 ? some[0]!.name : some.length === everyone.length ? 'the class' : `${some.length} children`);
  const namesOf = (ids: string[]) => everyone.filter(({ id }) => ids.includes(id)).map(({ name }) => name).join(', ');
  // Görev geçmiş bir güne verilmez: o zaman bugün açılır.
  const taskDay = tab === 'tasks' && day > today() ? day : today();
  // Liste daraldıysa görev listede kalanlara gider, telefonda çocuğun kartı açıksa ona.
  const target = tab !== 'children' || found.length === 0 ? everyone : !wide && openId && child ? [child] : found;
  const ask = (some: ClassMember[]) => {
    setGroup(some);
    setAsks('task');
  };
  const giveTask = everyone.length > 0 && (
    <Button size="md" onPress={() => ask(target)}>
      {tab === 'tasks' ? `Give a task for ${dayName(taskDay)}` : `Give a task to ${whoIs(target)}`}
    </Button>
  );
  const give = () => {
    setAsks(undefined);
    onGiveTask(task, group.map(({ id }) => id), taskDay);
    toast.show({ title: `The task is on its way to ${whoIs(group)}.`, tone: 'correct' });
  };
  const print = (paper: string) => {
    onPrint(paper);
    toast.show({ title: `${paper} is on its way to the printer.`, tone: 'correct' });
  };
  /** Geri alınabilen iş sorulmadan yapılır, haber geri almayı sunar. */
  const undoable = (title: string, back: string, change: (away: boolean) => void) => {
    change(true);
    toast.show({ title, action: { label: back, onPress: () => change(false) } });
  };
  const jobsFor = (one: ClassMember): ChildJob[] => [
    { id: 'task', label: `Give ${one.name} a task`, icon: ClipboardPlusIcon, onPress: () => ask([one]) },
    { id: 'report', label: 'Print the report', icon: PrinterIcon, onPress: () => print(`The report for ${one.name}`) },
    { id: 'cards', label: 'Print word cards', icon: FlashcardsIcon, onPress: () => print(`A card set for ${one.name}`) },
    { type: 'separator', id: 'line' },
    {
      id: 'out',
      label: 'Take out of the class',
      icon: UserMinusIcon,
      onPress: () => {
        setOpenId(undefined);
        undoable(`${one.name} is out of the class.`, `Bring ${one.name} back`, (away) => onTakeOut(one.id, away));
      },
    },
  ];
  /** Kartta sıradaki çocuk açılınca liste de onun sayfasına geçer. */
  const step = (way: 1 | -1) => {
    setOpenId(found[at + way]!.id);
    go(Math.floor((at + way) / perPage) + 1);
  };

  const list = (
    <Stack gap="sm" align="stretch">
      <Stack direction="horizontal" align="start" gap="xs">
        <Stack align="stretch" grow>
          <SearchField
            hideLabel
            label="Find a child"
            placeholder="Find a child"
            value={query}
            onChange={(text) => {
              setQuery(text);
              go(1);
            }}
            resultCount={members && found.length}
            emptyMessage="No match. Try the first letters."
          />
        </Stack>
        <DropdownMenu label="Print for the class" trigger={<IconButton variant="secondary" icon={PrinterIcon} label="Print" />} items={papers.map((paper) => ({ id: paper, label: paper, onPress: () => print(paper) }))} />
      </Stack>
      <FilterBar
        label="Filter the children"
        filters={filterOptions}
        value={filters}
        onChange={(next) => {
          setFilters(next);
          go(1);
        }}
        result={found.length < everyone.length ? `${found.length} of ${everyone.length}` : undefined}
      />
      {!members && <Skeleton kind="row" count={perPage} label="Loading the class" />}
      {members && found.length === 0 && !query && <Text tone="soft">No child has all of these. Take one filter out.</Text>}
      {found.length > 0 && (
        <List label="Children" divided>
          {found.slice((page - 1) * perPage, page * perPage).map((one) => (
            <RowMenu key={one.id} label={`More for ${one.name}`} items={jobsFor(one)}>
              <ChildRow name={one.name} avatar={{ color: one.color }} activity={one.activity} selected={wide ? one === child : undefined} onPress={() => setOpenId(one.id)} />
            </RowMenu>
          ))}
        </List>
      )}
      <Pagination label="Children" page={page} pageCount={pageCount} onChange={go} />
    </Stack>
  );

  const card = (
    <Card size="lg">
      {child ? (
        <Stack gap="md" align="stretch">
          <Stack direction="horizontal" gap="sm" justify="between" wrap>
            <Stack direction="horizontal" gap="sm">
              <Avatar name={child.name} color={child.color} size="lg" decorative />
              <Stack gap="xs" align="start">
                <Heading level={2} size="title">
                  {child.name}
                </Heading>
                <Badge icon={skills[child.skill].icon}>{skills[child.skill].label}</Badge>
              </Stack>
            </Stack>
            <Stack direction="horizontal" gap="sm" wrap>
              <ToggleButton size="sm" icon={SpeakerIcon} selected={child.readAloud} onChange={(on) => onReadAloud(child.id, on)} accessibilityLabel={`Read aloud for ${child.name}`}>
                Read aloud
              </ToggleButton>
              <ButtonGroup size="sm" label="Other children">
                <IconButton variant="secondary" icon={ChevronLeftIcon} label="Previous child" disabled={at <= 0} onPress={() => step(-1)} />
                <IconButton variant="secondary" icon={ChevronRightIcon} label="Next child" disabled={at === found.length - 1} onPress={() => step(1)} />
              </ButtonGroup>
            </Stack>
          </Stack>
          {/* Telefonda alttaki buton görevi zaten bu çocuğa verir. */}
          <Toolbar label={`For ${child.name}`} items={jobsFor(child).slice(wide ? 0 : 1)} />
          <DescriptionList
            emptyText="None"
            items={[
              { id: 'visit', term: 'Last visit', description: <Timestamp value={child.lastVisit} /> },
              { id: 'open', term: 'Still open', description: titles(given.filter(({ open }) => open.includes(child.id))) },
              { id: 'finished', term: 'Finished', description: titles(given.filter(({ finished }) => finished.includes(child.id))) },
              {
                id: 'words',
                term: 'Words to look at again',
                description:
                  child.words.length === 0 ? null : (
                    <Stack direction="horizontal" gap="xs">
                      <Text>{child.words.join(', ')}</Text>
                      <Tooltip content="The next story asks them again." label="About these words" />
                    </Stack>
                  ),
              },
              { id: 'since', term: 'In the class since', description: <Timestamp value={child.since} format="day" /> },
            ]}
          />
        </Stack>
      ) : (
        <Skeleton kind="row" count={5} />
      )}
    </Card>
  );

  const taskList = (title: string, some: ClassTask[]) => (
    <Panel title={title}>
      {some.length === 0 ? (
        <Text tone="soft">Nothing here yet.</Text>
      ) : (
        <List label={title} divided>
          {some.map(({ id, title: name, day: opens, finished, open, fresh }) => {
            const who = opens > today() ? 'Who gets it' : 'Who finished';
            return (
              <ListItem
                key={id}
                title={name}
                description={opens === today() ? 'Today' : dayName(opens)}
                trailing={
                  <Stack direction="horizontal" gap="xs">
                    {/* Sayı butonun köşesinde değil yanındadır: büyük yazıda butonun son harfini örtmez. */}
                    {fresh !== undefined && <Indicator size="sm" label="New answers" count={fresh} />}
                    <Popover
                      title={name}
                      onOpenChange={(isOpen) => isOpen && onLook(id)}
                      trigger={
                        <Button size="xs" variant="secondary" accessibilityLabel={`${who}: ${name}${fresh ? `, ${fresh} new` : ''}`}>
                          {who}
                        </Button>
                      }
                    >
                      <DescriptionList size="sm" emptyText="Nobody yet" items={opens > today() ? [{ id: 'open', term: 'It goes to', description: namesOf(open) }] : [{ id: 'finished', term: 'Finished', description: namesOf(finished) }, { id: 'open', term: 'Still open', description: namesOf(open) }]} />
                    </Popover>
                  </Stack>
                }
              />
            );
          })}
        </List>
      )}
    </Panel>
  );

  const removeFile = (id: string) => {
    const file = files.find((one) => one.id === id);
    if (file) undoable(`${file.name} is off the shelf.`, 'Bring it back', (away) => onRemoveFile(id, away));
    else upload.remove(id);
  };

  const inviteButton = !isNew && (
    <CoachMark open={isShown} onOpenChange={setShown} message="New children and families join from here.">
      <Button variant="secondary" size="md" icon={UserPlusIcon} onPress={() => setAsks('invite')}>
        Invite
      </Button>
    </CoachMark>
  );

  const pages = {
    children: isNew ? (
      <Panel title="No children yet">
        <Invite className={className} {...invite} />
      </Panel>
    ) : (
      <SplitView listLabel="Children" detailLabel={child?.name ?? 'Child'} showDetail={openId !== undefined} onBack={() => setOpenId(undefined)} list={list} detail={card} />
    ),
    tasks: (
      <Grid itemWidth="lg" maxColumns={3} gap="lg">
        {wide ? (
          <Stack gap="sm" align="stretch">
            <Stack gap="xs" align="stretch">
              <Heading level={2} size="card">
                Pick a day
              </Heading>
              {notice && (
                <Text size="helper" tone="soft">
                  {notice.title}
                </Text>
              )}
            </Stack>
            <Calendar label="Pick a day" value={picked} onChange={setPicked} isUnavailable={isOff} />
          </Stack>
        ) : (
          <DatePicker label="Pick a day" description={notice?.title} value={picked} onChange={setPicked} isUnavailable={isOff} />
        )}
        {taskList(`From ${dayName(day)}`, byDay.filter((one) => one.day >= day))}
        {taskList(`Before ${dayName(day)}`, byDay.filter((one) => one.day < day).reverse())}
      </Grid>
    ),
    files: (
      <Card size="lg">
        <Grid itemWidth="lg" maxColumns={2} gap="lg">
          <FileUpload label="Pages for the class" description="Children see them on the class shelf." multiple accept={['.pdf']} maxBytes={10 * 1024 * 1024} files={[...files, ...upload.items]} onPick={upload.add} onRetry={upload.retry} onRemove={removeFile} openPicker={openPicker} />
          <TagInput label="Words in these pages" description="Up to eight. The next stories use them too." placeholder="Type a word" max={8} value={words} onChange={onWordsChange} />
        </Grid>
      </Card>
    ),
    history: (
      <Grid itemWidth="lg" maxColumns={2} gap="lg">
        <Panel title="Latest">
          <Timeline label="Latest" entries={history.slice(0, 5)} empty="The first child will show here." />
        </Panel>
        {history.length > 5 && (
          <Panel title="Earlier">
            <ScrollArea label="Earlier" maxHeight="lg">
              <Timeline label="Earlier" size="sm" entries={history.slice(5)} />
            </ScrollArea>
          </Panel>
        )}
      </Grid>
    ),
  };

  return (
    <SafeAreaScreen
      width="wide"
      scroll
      banner={notice && !isNoticed && <Banner icon={MegaphoneIcon} title={notice.title} description={notice.description} onClose={() => setNoticed(true)} />}
      footer={!wide && (tab === 'children' || tab === 'tasks') && giveTask && <ActionBar>{giveTask}</ActionBar>}
    >
      <Stack gap="xs" align="stretch">
        <Breadcrumbs size="sm" items={[{ id: 'home', label: 'Home' }, { id: 'classes', label: 'Classes' }, { id: 'class', label: className }]} onPress={onGo} />
        <PageHeader title={className} description={everyone.length > 0 ? `${everyone.length} children · ${subject}` : subject} action={wide ? giveTask : inviteButton} />
      </Stack>
      {wide && !isNew && (
        <Stack direction="horizontal" gap="sm" justify="between">
          {members ? <AvatarGroup label={`Children in ${className}`} avatars={everyone} max={8} /> : <Skeleton kind="avatar" />}
          {inviteButton}
        </Stack>
      )}
      <Tabs
        label={className}
        value={tab}
        onChange={setTab}
        tabs={[
          { id: 'children', label: 'Children', content: pages.children },
          { id: 'tasks', label: 'Tasks', content: pages.tasks, disabled: !members },
          { id: 'files', label: 'Files', content: pages.files, disabled: !members },
          { id: 'history', label: 'History', content: pages.history, disabled: !members },
        ]}
      />
      <Dialog open={asks === 'invite'} onOpenChange={() => setAsks(undefined)} title={`Invite to ${className}`}>
        <Invite className={className} {...invite} />
      </Dialog>
      <Dialog
        open={asks === 'task'}
        onOpenChange={() => setAsks(undefined)}
        title={`Give a task to ${whoIs(group)}`}
        description={`It opens ${taskDay === today() ? 'today' : `on ${dayName(taskDay)}`}. There is no time limit.`}
        actions={
          <Button size="md" onPress={give}>
            Give the task
          </Button>
        }
      >
        <Select label="Task" options={library.map(({ id, title }) => ({ value: id, label: title }))} value={task} onChange={setTask} />
      </Dialog>
    </SafeAreaScreen>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}
