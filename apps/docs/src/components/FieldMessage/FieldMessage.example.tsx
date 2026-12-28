import { useState } from 'react';
import { CatIcon, FishIcon, LeafIcon, RocketIcon } from '@ds/icons';
import { Avatar, Button, Card, FieldMessage, Grid, Label, Stack, Text } from '@ds/ui';

const badges = [
  { id: 'rocket', name: 'Rocket', icon: RocketIcon, color: 1 },
  { id: 'cat', name: 'Cat', icon: CatIcon, color: 2 },
  { id: 'leaf', name: 'Leaf', icon: LeafIcon, color: 3 },
  { id: 'fish', name: 'Fish', icon: FishIcon, color: 4 },
] as const;

export default function Example() {
  const [badge, setBadge] = useState<string | null>(null);
  const [asked, setAsked] = useState(false);
  return (
    <Stack align="stretch">
      <Stack gap="xs" align="stretch">
        <Label id="badge-label">Your badge</Label>
        {/* Kendi kontrolün. Web'de köküne role="group", aria-labelledby="badge-label" ve aria-describedby="badge-message" ver. */}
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
        {/* Boşken de çizilir: sonra gelen cümle ancak böyle duyurulur. */}
        <FieldMessage id="badge-message" status="not-yet">
          {asked && badge === null ? 'Not yet. Pick one badge first.' : undefined}
        </FieldMessage>
      </Stack>
      <Button onPress={() => setAsked(true)}>Save</Button>
    </Stack>
  );
}
