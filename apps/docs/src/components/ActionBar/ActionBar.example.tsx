import { ActionBar, Button } from '@ds/ui';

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
