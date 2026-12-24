import { useState } from 'react';
import { BookBookmarkIcon, BookmarkIcon } from '@tofygo/icons';
import { Card, IconButton, Stack, Text } from '@tofygo/ui';

export default function Example() {
  const [saved, setSaved] = useState(false);
  return (
    <Card>
      <Stack direction="horizontal" justify="between">
        <Text size="word">umbrella</Text>
        <IconButton icon={BookmarkIcon} selectedIcon={BookBookmarkIcon} label="Save umbrella" selected={saved} onPress={() => setSaved(!saved)} />
      </Stack>
    </Card>
  );
}
