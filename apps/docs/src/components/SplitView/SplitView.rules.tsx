import type { ReactNode } from 'react';
import { Button, Card, List, ListItem, SplitView, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const none = () => {};
const Class = ({ selected, children }: { selected?: string; children?: ReactNode }) => (
  <Stack align="stretch">
    <List label="Class 4B">
      {['Deniz', 'Ada'].map((name) => (
        <ListItem key={name} title={name} onPress={none} {...(selected !== undefined && { selected: name === selected })} />
      ))}
    </List>
    {children}
  </Stack>
);
const split = { listLabel: 'Class 4B', detailLabel: 'Deniz', onBack: none };

export default {
  'mark-the-open-one': {
    do: <SplitView {...split} showDetail={false} list={<Class selected="Deniz" />} detail={<Text>Twelve words.</Text>} />,
    dont: <SplitView {...split} showDetail={false} list={<Class />} detail={<Text>Twelve words.</Text>} />,
  },
  'action-with-detail': {
    do: (
      <SplitView
        {...split}
        showDetail
        list={<Class selected="Deniz" />}
        detail={
          <Card>
            <Stack>
              <Text>Deniz, 12 words.</Text>
              <Button size="md">Print report</Button>
            </Stack>
          </Card>
        }
      />
    ),
    dont: (
      <SplitView
        {...split}
        showDetail={false}
        list={
          <Class selected="Deniz">
            <Button size="md">Print report</Button>
          </Class>
        }
        detail={null}
      />
    ),
  },
  'short-list-name': {
    do: <SplitView {...split} showDetail list={null} detail={<Text>Deniz, 12 words.</Text>} />,
    dont: <SplitView {...split} listLabel="All children in Class 4B" showDetail list={null} detail={<Text>Deniz, 12 words.</Text>} />,
  },
} satisfies RuleExamples;
