import type { MenuEntry } from '@ds/core';
import { DownloadIcon, EditIcon, PrinterIcon, SendIcon, TrashIcon } from '@ds/icons';
import { Button, DropdownMenu, OverlayPreview, Stack } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const onPress = () => {};
const menu = (items: MenuEntry[]) => (
  <OverlayPreview>
    <Stack gap="xs">
      <DropdownMenu open size="sm" trigger={<Button variant="secondary" size="md">Report</Button>} label="Report actions" items={items} />
    </Stack>
  </OverlayPreview>
);
const rename: MenuEntry = { id: 'rename', label: 'Rename', icon: EditIcon, onPress };
const print: MenuEntry = { id: 'print', label: 'Print', icon: PrinterIcon, onPress };
const send: MenuEntry = { id: 'send', label: 'Send to parents', icon: SendIcon, onPress };
const remove: MenuEntry = { id: 'delete', label: 'Delete this report', icon: TrashIcon, tone: 'danger', onPress };

export default {
  'danger-last': {
    do: menu([rename, print, remove]),
    dont: menu([rename, { id: 'delete', label: 'Delete this report', icon: TrashIcon, onPress }, print]),
  },
  'verbs': {
    do: menu([rename, print, send]),
    dont: menu([
      { id: 'rename', label: 'Name', icon: EditIcon, onPress },
      { id: 'print', label: 'Printer', icon: PrinterIcon, onPress },
      { id: 'send', label: 'Parents', icon: SendIcon, onPress },
    ]),
  },
  'few': {
    do: menu([rename, { id: 'download', label: 'Download', icon: DownloadIcon, onPress }, send]),
    dont: menu([
      rename,
      { id: 'pdf', label: 'Download as PDF', icon: DownloadIcon, onPress },
      { id: 'word', label: 'Download as text', icon: DownloadIcon, onPress },
      { id: 'table', label: 'Download as table', icon: DownloadIcon, onPress },
      print,
      send,
    ]),
  },
} satisfies RuleExamples;
