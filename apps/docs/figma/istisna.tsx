// Otomatik tanımın yetmediği bileşenler ve nedeni.
import { AppProvider, Button } from '@ds/react';
import { PretendPlayer } from '../src/components/SoundSettings/pretend-player.tsx';
import { cloneElement, useLayoutEffect, useRef, type ReactElement } from 'react';
import type { Exception } from './oto.tsx';

/** Kendi katmanını açar: kapalıyken görünecek bir şeyi yoktur, açık çizilir. */
const layer: Exception = { preview: 'on', args: { open: true }, skip: ['open'] };
/** Alan her zaman görünür, listesi dokununca açılır: açık hâli `open` varyantıdır (kodda durum, prop değil). */
const picker: Exception = { preview: 'axis' };

/** Paneli alanın kardeşidir: ikisi alt alta bir kutuda durur, yoksa panel alanın yerini alır. */
const panel: Exception = { ...picker, width: 342, wrap: (node) => <div className="ds-picker" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ds-offset-touch)', inlineSize: '100%' }}>{node}</div> };

/** Butonu ve paneli yan yana iki kök öğedir: bir kutuda alt alta durur, yoksa yalnızca butonu okunur. Boyu ancak açıkken belli olur. */
const anchored: Exception = { keep: ['trigger'], preview: 'on', args: { open: true }, axes: { open: [false, true] }, wrap: (node) => <div className="ds-anchored" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--ds-offset-touch)', inlineSize: 'fit-content' }}>{node}</div> };

/** Yalnızca yetişkin ekranında çizilen hâli olan bileşen: yetişkinin ekranında durur, ölçüsü çocuğun ölçüsüdür. */
const grown = (align: 'flex-start' | 'stretch'): Exception => ({
  root: '[data-figma-pass] > *',
  wrap: (node) => (
    <AppProvider audience="adult">
      <div data-audience="child" data-figma-pass="" style={{ display: 'flex', flexDirection: 'column', alignItems: align }}>
        {node}
      </div>
    </AppProvider>
  ),
});

/** Avatar kodda ya adın baş harfini ya da nesneyi gösterir. Figma'da ikisi de durur, sağ panelden biri açılır. */
function WithInitial({ children }: { children: ReactElement<{ name?: string }> }) {
  const named = children.props.name !== undefined;
  const box = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const avatar = box.current?.querySelector<HTMLElement>('.ds-avatar');
    const drawn = avatar?.querySelector('.ds-avatar__initial');
    if (!named) drawn?.remove();
    if (!named || !avatar || drawn) return;
    const letter = document.createElement('span');
    letter.className = 'ds-avatar__initial';
    letter.textContent = 'A';
    avatar.append(letter);
    for (const part of avatar.children) (part as HTMLElement).style.gridArea = '1 / 1';
  });
  return <div ref={box} style={{ display: 'contents' }}>{cloneElement(children, { name: children.props.name ?? 'Ada' })}</div>;
}

/** Ekranın enine JavaScript'le bakan bileşen: sahne geniş açılır, kod bu eni görür. */
const screens: Record<string, number> = { DateRangePicker: 700 };
export function narrowScreen(name: string) {
  const width = screens[name];
  if (!width) return;
  const ask = window.matchMedia.bind(window);
  window.matchMedia = (text) => {
    const least = /^\(min-width: (\d+)px\)$/.exec(text);
    return ask(least && width < Number(least[1]) ? 'not all' : text);
  };
}

export const exceptions: Record<string, Exception> = {
  // Çubuğun kabı iç payından sonra ölçülür: 600 px'te daha geniş hâline geçmez.
  // Hikâyelerin `args`ında olmayan içerik: örnek yazılar yine o bileşenin hikâyelerinden gelir.
  // Yan yana dizilen kutular telefonda da sığan kısa adlarla görünür.
  CheckboxGroup: { more: { description: 'One short email every Sunday.' }, along: { 'orientation=horizontal': { options: [{ value: 'music', label: 'Songs' }, { value: 'photos', label: 'Photos' }, { value: 'maps', label: 'Maps' }] } } },
  RadioGroup: { more: { description: 'Weekdays at 17:30.', message: 'Pick one to go on.' } },
  NumberInput: { more: { description: 'Without the teacher.', message: 'Add a number to go on.' } },
  PasswordField: { more: { description: 'You use it only on the parent page.', message: 'This is not your password. Try again.' } },
  PinInput: { more: { message: 'Not yet. Look once more.' } },
  TextField: { more: { suffix: 'words' } },
  Fieldset: { more: { message: 'Add an email or a phone number.' } },
  FileUpload: { more: { message: 'class.png is another file type. Choose CSV or PDF.' } },
  // Karakter verilmeyince ikon durur: varsayılan budur.
  EmptyState: { more: { description: 'Deniz started two days ago.' }, axes: { character: ['undefined', '*'] } },
  // Çizimsiz kartın yüzünde kelime, konuşansız sahnede yalnızca yer durur.
  MemoryTile: { axes: { word: ['umbrella', 'undefined', '*'] } },
  SceneCard: { axes: { speaker: ['woman-at-market', 'undefined', '*'] } },
  Sheet: { ...layer, more: { description: 'From your trip to Istanbul.' } },
  ErrorSummary: { more: { title: 'Two rows of the list need another look' } },
  DayDone: { more: { title: 'That was a good day.' } },
  // Yalnızca bir hâlinde görünen yazılar: örnekleri baştan verilir.
  // eslint-disable-next-line ds/no-forbidden-copy -- cümle yetişkin hikâyesinden gelir (LoadingState InCard)
  LoadingState: { args: { title: 'Making the report…', longMessage: 'Still working. The report will be here when you come back.', action: <div /> } },
  Form: { args: { failedMessage: 'Not saved. Fix two things and try again.' } },
  // Biçim yalnızca buton iskeletinde, liste eni yalnızca geniş kapta görünür.
  Skeleton: { axes: { shape: ['rounded', 'pill'] } },
  // Hikâyesi iki sütunu kendi durumuyla çizer: içerik yuvaları burada verilir.
  SplitView: { args: { list: <div />, detail: <div />, detailLabel: 'Deniz' }, axes: { listWidth: ['sm', 'md'] }, width: { narrow: 342, wide: 840 } },
  FoldCard: { args: { children: <div /> }, more: { below: <div /> } },
  ActionBar: { width: { narrow: 342, wide: 840 } },
  // Çocuk ekranında dış bağlantı yazıya döner, sayı ve süre çizgisi hiç çizilmez.
  Link: grown('flex-start'),
  Indicator: grown('flex-start'),
  Toast: grown('stretch'),
  // Verilen süre milisaniyedir, 0 süresizdir.
  // İkonsuz çipte seçim işaretinin yeri durur, yazı ortaya kayar: aç kapa ile anlatılamaz, iki ayrı çizimdir.
  Avatar: { args: { name: 'Ada' }, root: '.ds-avatar', wrap: (node) => <WithInitial>{node as ReactElement<{ name?: string }>}</WithInitial>, text: { name: 'A' } },
  Chip: { axes: { icon: [false, true] } },
  // Durumlar ilk hâlde aranır: satır basılabilir çizilir.
  ActivityRow: { args: { onPress: () => {} } },
  // `selected` hiç verilmeyen satır seçilmez, basılır ve ok taşır: `false` seçilebilen ama seçilmemiş satırdır.
  ListItem: { axes: { selected: ['undefined', false, true] } },
  ChildRow: { axes: { selected: ['undefined', false, true] } },
  // `pose` verilmeyince hareketin kendi karesi durur: varsayılan budur.
  CharacterStage: { axes: { pose: ['undefined', '*'] } },
  // Boyunu kabın genişliği belirler: `@container` sınırı breakpoint.md (ekran başlığı) ve breakpoint.lg.
  Breadcrumbs: { width: { narrow: 342, wide: 840 } },
  // Altında iş duran sayfada damgalar ikişerdir. Yeni damganın basılışı StampPress'tedir, durduğunda sayfa aynıdır.
  PassportPage: { width: { narrow: 342, wide: 840 }, given: { children: <Button fullWidth>Go to Tokyo</Button> }, skip: ['newStamp'] },
  // Kart ya çizimi ya oyunun ikonunu taşır.
  SearchField: { axes: { loading: [false, true] } },
  AudioButton: { axes: { loading: [false, true] } },
  WordCard: { rare: ['word'] },
  GameCard: { axes: { word: ['undefined', 'umbrella', '*'] }, rare: ['word'] },
  FlashCard: { given: { audio: 'umbrella.mp3' }, axes: { word: ['umbrella', 'undefined', '*'] }, rare: ['word'] },
  // Sayılan iş küçük kareyle, bilinmeyen süre akan çizgiyle, bekleyen satır iskeletle çizilir: değerin kendi örneği gerekir.
  ReportBars: { axes: { marks: ['bar', 'count', 'emblem'] }, along: { 'marks=count': 'Count', 'marks=emblem': 'Emblems', 'onSelectedChange=true': { selected: null } } },
  ProgressBar: { axes: { value: ['number', 'null'] }, along: { 'value=number': { value: 6, max: 10 }, 'value=null': { value: null } } },
  Table: { along: { 'loading=true': { rows: [] } } },
  Calendar: { given: { isUnavailable: (day: string) => [0, 6].includes(new Date(`${day}T12:00:00Z`).getUTCDay()) } },
  // Oynatıcı yoksa "Hear a sound" kapalı çizilir.
  SoundWelcome: { wrap: (node) => <PretendPlayer>{node}</PretendPlayer> },
  Celebration: { width: { narrow: 342, wide: 840 } },
  Timeline: { width: { narrow: 342, wide: 600 } },
  // `from` en çok breakpoint.xl olabilir.
  Stack: { width: { narrow: 342, wide: 1280 } },
  Heading: { width: { narrow: 342, wide: 1200 }, root: '.ds-heading', wrap: (node) => <div style={{ containerType: 'inline-size', inlineSize: '100%' }}>{node}</div> },
  Banner: { ...grown('stretch'), target: null, axes: { closeAfter: [0, 60000] } },
  Dialog: layer,
  AlertDialog: { ...layer, width: { narrow: 342, wide: 600 } },
  ParentGate: layer,
  Popover: { ...anchored, fills: ['children'] },
  DropdownMenu: anchored,
  Tooltip: { preview: 'on' },
  ContextMenu: { preview: 'on' },
  // Çerçeve gösterdiği butonu arar: boş yuvada bulamaz, örnekteki buton durur.
  CoachMark: { preview: 'on', keep: ['children'] },
  // Yalnızca odaklanınca görünür.
  SkipLink: { preview: 'on', target: null },
  Select: { ...picker, skip: ['onChange'], more: { description: 'Single words and short sounds' } },
  Combobox: { ...picker, axes: { loading: [false, true] }, more: { description: 'Single words and short sounds' } },
  MultiSelect: picker,
  // Takvim paneli alandan geniştir: kap panelin enindedir, yoksa son gün kesilir.
  DatePicker: { ...panel, width: 372, more: { message: 'Choose January 4' } },
  // Geniş ekranda iki ay yan yana açılır, 372 px'lik kapta üst üste binerdi: tek ay açılan ekranın enindeki gibi çizilir.
  DateRangePicker: { ...panel, width: 372 },
  TimePicker: { ...panel, more: { message: 'Choose 08:00 or later.' } },
  FilterBar: picker,
};
