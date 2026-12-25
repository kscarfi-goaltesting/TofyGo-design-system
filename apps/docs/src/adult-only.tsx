import type { ReactNode } from 'react';
import { Stack, Text, AppProvider } from '@ds/ui';

/** Genel bakıştaki yetişkin parçası: `xs` boy, `danger` çeşit. Çocuk görünümünde de etiketlenir ve yetişkin ekranındaki hâliyle çizilir. */
export function AdultOnly({ children }: { children: ReactNode }) {
  return (
    <AppProvider audience="adult">
      <Stack gap="xs">
        <Text size="helper" tone="soft">
          Adults only
        </Text>
        {children}
      </Stack>
    </AppProvider>
  );
}
