import { Button, Card, Carousel, Grid, Heading, Stack, Surface } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const card = (name: string, action?: string) => ({
  id: name,
  label: name,
  content: (
    <Card>
      <Stack gap="sm">
        <Heading level={3} size="card">
          {name}
        </Heading>
        {action && <Button size="sm">{action}</Button>}
      </Stack>
    </Card>
  ),
});
const place = (name: string, tone: 'sun' | 'lilac' | 'mint') => (
  <Surface key={name} tone={tone} rounded>
    <Heading level={3} size="card">
      {name}
    </Heading>
  </Surface>
);

export default {
  'no-hidden-task': {
    do: (
      <Stack gap="md" align="stretch">
        <Carousel label="Cities" items={[card('Istanbul'), card('London'), card('Tokyo')]} />
        <Button>Start today’s lesson</Button>
      </Stack>
    ),
    dont: <Carousel label="Today" items={[card('Hello!'), card('Your lesson', 'Start')]} />,
  },
  'same-kind': {
    do: <Carousel label="Cities" items={[card('Istanbul'), card('London'), card('Tokyo')]} />,
    dont: <Carousel label="More" items={[card('Istanbul'), card('Settings'), card('A new word')]} />,
  },
  'few-in-grid': {
    do: (
      <Grid itemWidth="sm">
        {place('Istanbul', 'sun')}
        {place('London', 'lilac')}
      </Grid>
    ),
    dont: (
      <Carousel
        label="Two cities"
        items={[
          { id: 'istanbul', label: 'Istanbul', content: place('Istanbul', 'sun') },
          { id: 'london', label: 'London', content: place('London', 'lilac') },
        ]}
      />
    ),
  },
} satisfies RuleExamples;
