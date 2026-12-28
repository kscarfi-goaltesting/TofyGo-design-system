import { useState } from 'react';
import { TextIcon, TranslateIcon } from '@ds/icons';
import { Stack, Text, ToggleButton } from '@ds/ui';

export default function Example() {
  const [big, setBig] = useState(false);
  const [meaning, setMeaning] = useState(true);

  return (
    <Stack gap="md">
      <Stack gap="xs">
        <Text size={big ? 'question' : 'body'}>The ferry is coming.</Text>
        {meaning && (
          <Text tone="soft" lang="tr">
            Vapur geliyor.
          </Text>
        )}
      </Stack>
      <Stack direction="horizontal" gap="xs" wrap>
        <ToggleButton icon={TextIcon} selected={big} onChange={setBig}>
          Big letters
        </ToggleButton>
        <ToggleButton icon={TranslateIcon} selected={meaning} onChange={setMeaning}>
          Meaning
        </ToggleButton>
      </Stack>
    </Stack>
  );
}
