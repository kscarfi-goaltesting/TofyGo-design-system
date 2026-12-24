import type { ReactNode } from 'react';
import { AspectRatio, List, ListItem, PageHeader, PullToRefresh, SafeAreaScreen, Spinner, TextField } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const none = () => {};
const Phone = ({ children }: { children: ReactNode }) => (
  <AspectRatio ratio="1:1">
    <SafeAreaScreen>{children}</SafeAreaScreen>
  </AspectRatio>
);
const rows = (
  <List label="Children">
    <ListItem title="Deniz" onPress={none} />
    <ListItem title="Ada" onPress={none} />
  </List>
);

export default {
  'one-indicator': {
    do: (
      <Phone>
        <PullToRefresh refreshing onRefresh={none}>
          {rows}
        </PullToRefresh>
      </Phone>
    ),
    dont: (
      <Phone>
        <PullToRefresh refreshing onRefresh={none}>
          <Spinner delayed={false} />
          {rows}
        </PullToRefresh>
      </Phone>
    ),
  },
  'lists-not-forms': {
    do: (
      <Phone>
        <PullToRefresh refreshing={false} onRefresh={none}>
          {rows}
        </PullToRefresh>
      </Phone>
    ),
    dont: (
      <Phone>
        <PullToRefresh refreshing={false} onRefresh={none}>
          <TextField label="Class name" defaultValue="Class 4B" />
        </PullToRefresh>
      </Phone>
    ),
  },
  'title-stays': {
    do: (
      <Phone>
        <PageHeader title="Class 4B" />
        <PullToRefresh refreshing={false} onRefresh={none}>
          {rows}
        </PullToRefresh>
      </Phone>
    ),
    dont: (
      <Phone>
        <PullToRefresh refreshing={false} onRefresh={none}>
          <PageHeader title="Class 4B" />
          {rows}
        </PullToRefresh>
      </Phone>
    ),
  },
} satisfies RuleExamples;
