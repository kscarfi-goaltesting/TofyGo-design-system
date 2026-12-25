import { Button, SearchField, Stack } from '@ds/ui';

export function FindCity({ onSearch }: { onSearch: () => void }) {
  return (
    <Stack>
      <SearchField label="Find a city" shape="pill" />
      <Button shape="pill" onPress={onSearch}>
        Search
      </Button>
    </Stack>
  );
}
