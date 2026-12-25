import { CatIcon, FishIcon, LeafIcon, RocketIcon } from '@ds/icons';
import { Avatar, Card, Grid, Stack, Text } from '@ds/ui';
import { createElement } from 'react';

const badges = [
  { id: 'rocket', name: 'Rocket', icon: RocketIcon, color: 1 },
  { id: 'cat', name: 'Cat', icon: CatIcon, color: 2 },
  { id: 'leaf', name: 'Leaf', icon: LeafIcon, color: 3 },
  { id: 'fish', name: 'Fish', icon: FishIcon, color: 4 },
] as const;

export interface BadgePickerProps {
  value: string | null;
  onChange: (value: string) => void;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
}

/** Sistemde hazır karşılığı olmayan bir kontrol: uygulama kurar. Adını ve açıklamasını çevresindeki parçalardan alır. */
export function BadgePicker({ value, onChange, ...given }: BadgePickerProps) {
  const cards = (
    <Grid itemWidth="xs" gap="xs">
      {badges.map(({ id, name, icon, color }) => (
        <Card key={id} size="md" selected={value === id} onPress={() => onChange(id)}>
          <Stack gap="xs" align="start">
            <Avatar name={name} item={icon} color={color} decorative />
            <Text size="label">{name}</Text>
          </Stack>
        </Card>
      ))}
    </Grid>
  );
  // Gerçek telefonda sayfa öğesi yoktur, grup orada `View` ile kurulur.
  return typeof document === 'undefined' ? cards : createElement('div', { ...given, role: 'group' }, cards);
}
