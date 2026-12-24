import type { ToolbarItem } from '@tofygo/core';
import { CheckIcon, CopyIcon, DownloadIcon, EditIcon, PrinterIcon, ShareIcon, TrashIcon } from '@tofygo/icons';
import { Button, Toolbar } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const nothing = () => {};
const edit: ToolbarItem = { id: 'edit', label: 'Edit', icon: EditIcon, onPress: nothing };
const copy: ToolbarItem = { id: 'copy', label: 'Make a copy', icon: CopyIcon, onPress: nothing };
const share: ToolbarItem = { id: 'share', label: 'Share', icon: ShareIcon, onPress: nothing };
const print: ToolbarItem = { id: 'print', label: 'Print', icon: PrinterIcon, onPress: nothing };
const download: ToolbarItem = { id: 'download', label: 'Download', icon: DownloadIcon, onPress: nothing };
const remove: ToolbarItem = { id: 'delete', label: 'Delete', icon: TrashIcon, onPress: nothing };
const line = (id: string): ToolbarItem => ({ type: 'separator', id });

export default {
  'group-by-use': {
    do: <Toolbar label="Lesson actions" items={[edit, copy, line('a'), print, download]} />,
    dont: <Toolbar label="Lesson actions" items={[edit, line('a'), copy, line('b'), print, line('c'), download]} />,
  },
  'delete-last': {
    do: <Toolbar label="Lesson actions" items={[edit, share, line('a'), remove]} />,
    dont: <Toolbar label="Lesson actions" items={[remove, edit, share]} />,
  },
  'main-outside': {
    do: <Button>Save the lesson</Button>,
    dont: <Toolbar label="Lesson actions" items={[{ id: 'save', label: 'Save the lesson', icon: CheckIcon, onPress: nothing }, edit, copy]} />,
  },
} satisfies RuleExamples;
