import type { ReactNode } from 'react';
import { Stack, Text, AppProvider } from '@ds/ui';

function Part({ audience, title, children }: { audience: 'adult' | 'child'; title: string; children: ReactNode }) {
  return (
    <AppProvider audience={audience}>
      <Stack gap="xs">
        <Text size="helper" tone="soft">
          {title}
        </Text>
        {children}
      </Stack>
    </AppProvider>
  );
}

/** Genel bakıştaki yetişkin parçası: `xs` boy, kırmızı `danger`. Çocuk görünümünde de etiketlenir ve yetişkin ekranındaki hâliyle çizilir. */
export function AdultOnly({ children }: { children: ReactNode }) {
  return (
    <Part audience="adult" title="Adults only">
      {children}
    </Part>
  );
}

/** Yetişkin bileşeninin genel bakışındaki çocuk parçası: hata orada sarı `not-yet`tir. */
export function ChildOnly({ children }: { children: ReactNode }) {
  return (
    <Part audience="child" title="On a child's screen">
      {children}
    </Part>
  );
}
