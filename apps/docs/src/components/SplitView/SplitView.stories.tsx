import { useState } from 'react';
import { Card, DescriptionList, Grid, Heading, List, ListItem, SplitView, Stack, type SplitViewProps } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const children = [
  { id: 'deniz', name: 'Deniz', words: '12 words', days: '4 days' },
  { id: 'ada', name: 'Ada', words: '9 words', days: '3 days' },
  { id: 'can', name: 'Can', words: '15 words', days: '5 days' },
];

function Live({ showDetail, listWidth, ...props }: Omit<SplitViewProps, 'list' | 'detail' | 'listLabel' | 'detailLabel' | 'onBack'>) {
  const [picked, setPicked] = useState('deniz');
  const [open, setOpen] = useState(showDetail);
  const child = children.find(({ id }) => id === picked)!;
  return (
    <SplitView
      {...props}
      listLabel="Class 4B"
      detailLabel={child.name}
      listWidth={listWidth}
      showDetail={open}
      onBack={() => setOpen(false)}
      list={
        <List label="Class 4B">
          {children.map(({ id, name, words }) => (
            <ListItem
              key={id}
              title={name}
              description={words}
              selected={id === picked}
              onPress={() => {
                setPicked(id);
                setOpen(true);
              }}
            />
          ))}
        </List>
      }
      detail={
        <Card>
          <Stack align="stretch">
            <Heading level={2}>{child.name}</Heading>
            <DescriptionList
              items={[
                { id: 'words', term: 'New words', description: child.words },
                { id: 'days', term: 'On the road', description: child.days },
              ]}
            />
          </Stack>
        </Card>
      }
    />
  );
}

const meta = {
  id: 'split-view',
  title: 'Bileşenler/Yazı ve düzen/SplitView',
  component: SplitView,
  args: { list: null, detail: null, listLabel: 'Class 4B', detailLabel: 'Deniz', showDetail: false, onBack: () => {} },
  render: ({ list: _list, detail: _detail, listLabel: _listLabel, detailLabel: _detailLabel, onBack: _onBack, ...args }) => <Live {...args} />,
} satisfies Meta<typeof SplitView>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Dar kapta önce liste görünür. */
export const Default: Story = {};
/** Dar kapta satıra dokunulunca: liste gider, ayrıntı ve geri butonu gelir. */
export const Detail: Story = { args: { showDetail: true } };
export const WideList: Story = { args: { listWidth: 'md' } };

/** Dar kap: satıra basınca ayrıntı sondan, geri dönünce liste baştan gelir. */
export const Narrow: Story = {
  render: () => (
    <Grid itemWidth="md">
      <Live showDetail={false} />
    </Grid>
  ),
};

/** Dar kapta iki hâli; genişte ikisi de iki sütundur. */
export const Overview: Story = {
  render: () => (
    <Stack gap="xl" align="stretch">
      <Live showDetail={false} />
      <Live showDetail listWidth="md" />
    </Stack>
  ),
  // Aynı sayfada iki örnek var; bir ekranda yalnızca bir tane olur.
  parameters: { audit: { ignore: ['landmark-unique'], why: 'Örnek sayfasında iki liste yan yana duruyor.' } },
};
