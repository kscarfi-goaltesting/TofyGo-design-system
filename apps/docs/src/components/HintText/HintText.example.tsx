import { useState } from 'react';
import { CatIcon, FishIcon, LeafIcon, RocketIcon } from '@ds/icons';
import { Avatar, Card, Grid, HintText, Label, Stack, Text } from '@ds/ui';

const badges = [
  { id: 'rocket', name: 'Rocket', icon: RocketIcon, color: 1 },
  { id: 'cat', name: 'Cat', icon: CatIcon, color: 2 },
  { id: 'leaf', name: 'Leaf', icon: LeafIcon, color: 3 },
  { id: 'fish', name: 'Fish', icon: FishIcon, color: 4 },
] as const;

/** Kendi kontrolün. Web'de köküne aria-describedby="badge-hint", native'de aynı cümleyi accessibilityHint ile ver. */
function BadgePicker() {
  const [badge, setBadge] = useState<string>('leaf');
  return (
    <Grid itemWidth="xs" gap="xs">
      {badges.map(({ id, name, icon, color }) => (
        <Card key={id} size="md" selected={badge === id} onPress={() => setBadge(id)}>
          <Stack gap="xs" align="start">
            <Avatar name={name} item={icon} color={color} decorative />
            <Text size="label">{name}</Text>
          </Stack>
        </Card>
      ))}
    </Grid>
  );
}

export default function Example() {
  return (
    <Stack gap="xs" align="stretch">
      <Label id="badge-label">Class badge</Label>
      <HintText id="badge-hint">It stands next to the class name.</HintText>
      <BadgePicker />
    </Stack>
  );
}
