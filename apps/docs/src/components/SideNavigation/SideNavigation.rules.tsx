import { ChartIcon, ClassIcon, HomeIcon, PassportIcon, PrinterIcon } from '@tofygo/icons';
import { Button, Logo, SideNavigation, Stack } from '@tofygo/ui';
import type { ReactNode } from 'react';
import type { RuleExamples } from '../../doc.ts';

const pages = [
  { id: 'class', label: 'Class 4B', icon: ClassIcon },
  { id: 'reports', label: 'Reports', icon: ChartIcon },
  { id: 'print', label: 'To print', icon: PrinterIcon },
];
/** Menü bulunduğu satırın boyunu alır. */
const Row = ({ children }: { children: ReactNode }) => (
  <Stack direction="horizontal" align="stretch">
    {children}
  </Stack>
);

export default {
  'one-menu': {
    do: (
      <Row>
        <SideNavigation label="Main" size="md" header={<Logo size="sm" />} items={pages} value="reports" />
      </Row>
    ),
    dont: (
      <Row>
        <SideNavigation label="Main" size="md" header={<Logo size="sm" />} items={[...pages, { id: 'home', label: 'Children’s home', icon: HomeIcon }, { id: 'passport', label: 'Deniz’s passport', icon: PassportIcon }]} value="reports" />
      </Row>
    ),
  },
  'no-main-action': {
    do: (
      <Row>
        <SideNavigation label="Main" size="md" items={pages} value="class" />
      </Row>
    ),
    dont: (
      <Row>
        <SideNavigation label="Main" size="md" items={pages} value="class" footer={<Button size="md">Print report</Button>} />
      </Row>
    ),
  },
  'open-first': {
    do: (
      <Row>
        <SideNavigation label="Main" size="md" items={pages} value="class" onCollapsedChange={() => {}} />
      </Row>
    ),
    dont: (
      <Row>
        <SideNavigation label="Main" size="md" items={pages} value="class" collapsed />
      </Row>
    ),
  },
} satisfies RuleExamples;
