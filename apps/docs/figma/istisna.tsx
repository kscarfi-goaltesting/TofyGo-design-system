// Otomatik tanımın yetmediği bileşenler ve nedeni.
import { AppProvider } from '@ds/react';
import { cloneElement, useLayoutEffect, useRef, type ReactElement } from 'react';
import type { Exception } from './oto.tsx';

/** Kendi katmanını açar: kapalıyken görünecek bir şeyi yoktur, açık çizilir. */
const layer: Exception = { preview: 'on', args: { open: true }, skip: ['open'] };
/** Alan her zaman görünür, listesi dokununca açılır: açık hâli `open` varyantıdır (kodda durum, prop değil). */
const picker: Exception = { preview: 'axis' };

/** Paneli alanın kardeşidir: ikisi alt alta bir kutuda durur, yoksa panel alanın yerini alır. */
const panel: Exception = { ...picker, width: 342, wrap: (node) => <div className="ds-picker" style={{ display: 'flex', flexDirection: 'column', inlineSize: '100%' }}>{node}</div> };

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
  ActionBar: { width: { narrow: 342, wide: 840 } },
  // Çocuk ekranında dış bağlantı yazıya döner, sayı ve süre çizgisi hiç çizilmez.
  Link: grown('flex-start'),
  Indicator: grown('flex-start'),
  Toast: grown('stretch'),
  // Verilen süre milisaniyedir, 0 süresizdir.
  // İkonsuz çipte seçim işaretinin yeri durur, yazı ortaya kayar: aç kapa ile anlatılamaz, iki ayrı çizimdir.
  Avatar: { args: { name: 'Ada' }, root: '.ds-avatar', wrap: (node) => <WithInitial>{node as ReactElement<{ name?: string }>}</WithInitial>, text: { name: 'A' } },
  Chip: { axes: { icon: [false, true] } },
  // Boyunu kabın genişliği belirler: `@container` sınırı breakpoint.md (ekran başlığı) ve breakpoint.lg.
  Breadcrumbs: { width: { narrow: 342, wide: 840 } },
  PassportPage: { width: { narrow: 342, wide: 840 } },
  Celebration: { width: { narrow: 342, wide: 840 } },
  Timeline: { width: { narrow: 342, wide: 600 } },
  // `from` en çok breakpoint.xl olabilir.
  Stack: { width: { narrow: 342, wide: 1280 } },
  Heading: { width: { narrow: 342, wide: 1200 }, root: '.ds-heading', wrap: (node) => <div style={{ containerType: 'inline-size', inlineSize: '100%' }}>{node}</div> },
  Banner: { ...grown('stretch'), axes: { closeAfter: [0, 60000] } },
  Dialog: layer,
  Sheet: layer,
  AlertDialog: { ...layer, width: { narrow: 342, wide: 600 } },
  ParentGate: layer,
  Popover: { preview: 'on' },
  DropdownMenu: { preview: 'on' },
  Tooltip: { preview: 'on' },
  ContextMenu: { preview: 'on' },
  // Çerçeve gösterdiği butonu arar: boş yuvada bulamaz, örnekteki buton durur.
  CoachMark: { preview: 'on', keep: ['children'] },
  // Yalnızca odaklanınca görünür.
  SkipLink: { preview: 'on', target: null },
  Select: picker,
  Combobox: picker,
  MultiSelect: picker,
  // Takvim paneli alandan geniştir: kap panelin enindedir, yoksa son gün kesilir.
  DatePicker: { ...panel, width: 372 },
  // Geniş ekranda iki ay yan yana açılır, 372 px'lik kapta üst üste binerdi: tek ay açılan ekranın enindeki gibi çizilir.
  DateRangePicker: { ...panel, width: 372 },
  TimePicker: panel,
  FilterBar: picker,
};
