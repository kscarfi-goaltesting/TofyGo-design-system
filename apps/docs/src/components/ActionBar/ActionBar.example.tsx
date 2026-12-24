import { ActionBar, Button } from '@tofygo/ui';

export default function Example() {
  return (
    <ActionBar
      secondary={
        <Button variant="quiet" size="lg">
          Skip
        </Button>
      }
    >
      <Button size="lg">Check</Button>
    </ActionBar>
  );
}
