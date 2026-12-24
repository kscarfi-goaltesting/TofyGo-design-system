import type { ReactNode } from 'react';
import { Stack, Text, TofyProvider } from '@tofygo/ui';

/** Genel bakıştaki yetişkin parçası: `xs` boy, `critical` çeşit. Çocuk görünümünde de etiketlenir ve yetişkin ekranındaki hâliyle çizilir. */
export function AdultOnly({ children }: { children: ReactNode }) {
  return (
    <TofyProvider audience="adult">
      <Stack gap="xs">
        <Text size="helper" tone="soft">
          Adults only
        </Text>
        {children}
      </Stack>
    </TofyProvider>
  );
}
