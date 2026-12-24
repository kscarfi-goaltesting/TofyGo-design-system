import type { CityName } from '@tofygo/art';
import { useCelebration } from '@tofygo/core';
import { Button, Celebration, Stack } from '@tofygo/ui';

export default function Example() {
  // Görev sayısını ve kutlanan şehirleri kanca tutar: damga ile pati çak dönüşür, aynı şehir iki kez kutlanmaz.
  const { show, task, city, close } = useCelebration({ tasks: 0 });
  if (show?.kind === 'city') return <Celebration kind="city" city={show.cityId as CityName} title="We were here!" ink={5} onAction={close} />;
  if (show) return <Celebration kind="task" title="You read it all!" stars={show.stars as 1 | 2 | 3 | 4} ink={2} taskNumber={show.motion === 'stamp' ? 1 : 2} onAction={close} />;
  return (
    <Stack direction="horizontal" gap="sm" wrap>
      <Button onPress={() => task(3)}>Finish a task</Button>
      <Button variant="secondary" onPress={() => city('london')}>
        Finish London
      </Button>
    </Stack>
  );
}
