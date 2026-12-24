import { useState } from 'react';
import { listItemSizes } from '@tofygo/core';
import { BackpackIcon } from '@tofygo/icons';
import { Card, ChildRow, List, Stack } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'child-row',
  title: 'Bileşenler/Rapor/ChildRow',
  component: ChildRow,
  args: { name: 'Deniz', activity: 'Finished London, yesterday', avatar: { city: 'london' }, onPress: () => {} },
  parameters: { audience: 'adult' },
  decorators: [
    (Story) => (
      <Card>
        <Story />
      </Card>
    ),
  ],
} satisfies Meta<typeof ChildRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Sınıf listesi: adlar alfabeyle dizilir, sıra numarası ve puan yoktur. */
export const ClassList: Story = {
  render: () => (
    <List label="Class 4B">
      <ChildRow name="Ada" activity="Listening in Tokyo, today" avatar={{ city: 'tokyo' }} onPress={() => {}} />
      <ChildRow name="Deniz" activity="Finished London, yesterday" avatar={{ city: 'london' }} onPress={() => {}} />
      <ChildRow name="Mira" activity="Starts with Istanbul" avatar={{ ink: 'dusk' }} onPress={() => {}} />
    </List>
  ),
};
/** Hangi çocuğun raporu görülüyor? */
export const Selectable: Story = {
  render: function Render() {
    const [child, setChild] = useState('Deniz');
    return (
      <List label="Whose report?">
        {['Ada', 'Deniz'].map((name) => (
          <ChildRow key={name} name={name} activity={name === 'Ada' ? 'Listening in Tokyo, today' : 'Finished London, yesterday'} avatar={{ city: name === 'Ada' ? 'tokyo' : 'london' }} selected={child === name} onPress={() => setChild(name)} />
        ))}
      </List>
    );
  },
};

/** Üç boy, seçili, kapalı ve yalnızca okunan satır. */
export const Overview: Story = {
  render: () => (
    <Stack gap="md" align="stretch">
      <List label="Sizes">
        {listItemSizes.map((size) => (
          <ChildRow key={size} size={size} name="Deniz" activity="Finished London, yesterday" avatar={{ city: 'london' }} onPress={() => {}} />
        ))}
      </List>
      <List label="States">
        <ChildRow name="Mira" activity="Writing in Seoul, today" avatar={{ item: BackpackIcon, ink: 'city-park' }} selected onPress={() => {}} />
        <ChildRow name="Ada" activity="Joins the class on Monday" avatar={{ ink: 'dusk' }} disabled onPress={() => {}} />
        <ChildRow name="Zeynep Nur" activity="Istanbul’da okuma görevini bitirdi ve Londra yolculuğuna başladı, dün" avatar={{ ink: 'night-train' }} />
      </List>
    </Stack>
  ),
};
