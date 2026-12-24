import type { SurfaceTone } from '@tofygo/core';
import { useState } from 'react';
import { Button, Carousel, Heading, Stack, Stamp, Surface, type CityName } from '@tofygo/ui';

const cities: { id: CityName; name: string; tone: SurfaceTone }[] = [
  { id: 'istanbul', name: 'Istanbul', tone: 'sun' },
  { id: 'london', name: 'London', tone: 'lilac' },
  { id: 'tokyo', name: 'Tokyo', tone: 'coral' },
];

export default function Example() {
  const [at, setAt] = useState(0);
  return (
    <Stack gap="lg" align="stretch">
      <Heading level={1} size="title">
        Where first?
      </Heading>
      <Carousel
        label="Cities"
        value={at}
        onChange={setAt}
        items={cities.map(({ id, name, tone }) => ({
          id,
          label: name,
          content: (
            <Surface tone={tone} paw="bottom-right" rounded>
              <Stack gap="sm" align="start">
                <Stamp city={id} size="lg" decorative />
                <Heading level={2} size="title">
                  {name}
                </Heading>
              </Stack>
            </Surface>
          ),
        }))}
      />
      <Button>{`Go to ${cities[at]?.name}`}</Button>
    </Stack>
  );
}
