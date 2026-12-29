// Otomatik tanımın yetmediği bileşenler ve nedeni.
import { AppProvider } from '@ds/react';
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

export const exceptions: Record<string, Exception> = {
  // Çocuk ekranında dış bağlantı yazıya döner, sayı ve süre çizgisi hiç çizilmez.
  Link: grown('flex-start'),
  Indicator: grown('flex-start'),
  Toast: grown('stretch'),
  // Verilen süre milisaniyedir, 0 süresizdir.
  // İkonsuz çipte seçim işaretinin yeri durur, yazı ortaya kayar: aç kapa ile anlatılamaz, iki ayrı çizimdir.
  Chip: { axes: { icon: [false, true] } },
  Banner: { ...grown('stretch'), axes: { closeAfter: [0, 60000] } },
  Dialog: layer,
  Sheet: layer,
  AlertDialog: layer,
  ParentGate: layer,
  Popover: { preview: 'on' },
  DropdownMenu: { preview: 'on' },
  Tooltip: { preview: 'on' },
  ContextMenu: { preview: 'on' },
  CoachMark: { preview: 'on' },
  // Yalnızca odaklanınca görünür.
  SkipLink: { preview: 'on', target: null },
  Select: picker,
  Combobox: picker,
  MultiSelect: picker,
  DatePicker: panel,
  DateRangePicker: panel,
  TimePicker: panel,
  FilterBar: picker,
};
