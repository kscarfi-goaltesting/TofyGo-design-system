import type { ReactNode } from 'react';
import type { TimelineEntry } from '@ds/core';
import { ListeningIcon, MailIcon, PassportStampIcon } from '@ds/icons';
import { Card, Stepper, Timeline } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

/** Sabah dokuzdan önce bakılırsa bir gün daha geri: örnek olay gelecekte durmaz. */
const at = (days: number, hour: number, minute: number) => {
  const date = new Date();
  date.setDate(date.getDate() - days - (date.getHours() < 9 ? 1 : 0));
  return date.setHours(hour, minute, 0, 0);
};
const box = (children: ReactNode) => <Card>{children}</Card>;
const path = (entries: TimelineEntry[]) => box(<Timeline label="Deniz this week" size="sm" entries={entries} />);

const stamp: TimelineEntry = { id: 'stamp', title: 'Stamp earned', at: at(0, 8, 40) };
const listening: TimelineEntry = { id: 'listening', title: 'Listening', at: at(0, 8, 12) };
const report: TimelineEntry = { id: 'report', title: 'Report sent', at: at(1, 18, 0) };
const steps = [
  { id: 'class', label: 'Name your class' },
  { id: 'children', label: 'Add the children' },
  { id: 'letter', label: 'Print the letter' },
];

export default {
  'what-happened': {
    do: path([stamp, listening, report]),
    dont: path([{ ...stamp, title: 'Achievement' }, { ...listening, title: 'Update' }, { ...report, title: 'Update' }]),
  },
  'newest-first': {
    do: path([stamp, listening, report]),
    dont: path([report, listening, stamp]),
  },
  'one-tone': {
    do: path([{ ...stamp, icon: PassportStampIcon }, { ...listening, title: 'Speaking is waiting', tone: 'not-yet' }, { ...report, icon: MailIcon }]),
    dont: path([{ ...stamp, tone: 'correct' }, { ...listening, icon: ListeningIcon, tone: 'info' }, { ...report, icon: MailIcon, tone: 'not-yet' }]),
  },
  'not-steps': {
    do: box(<Stepper label="Set up your class" steps={steps} current="children" />),
    dont: box(<Timeline label="Set up your class" size="sm" entries={steps.map(({ id, label }, index) => ({ id, title: label, at: `Step ${index + 1}` }))} />),
  },
} satisfies RuleExamples;
