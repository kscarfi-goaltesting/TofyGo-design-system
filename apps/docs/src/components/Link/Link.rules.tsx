import { Button, Link, Stack, Text, TofyProvider } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const go = () => {};

export default {
  'say-where': {
    do: (
      <Text>
        Your stamps live in{' '}
        <Link href="#passport" onPress={go}>
          My Passport
        </Link>
        .
      </Text>
    ),
    dont: (
      <Text>
        To see your stamps,{' '}
        <Link href="#passport" onPress={go}>
          click here
        </Link>
        .
      </Text>
    ),
  },
  'place-not-job': {
    do: (
      <Stack gap="xs">
        <Button>Save changes</Button>
        <Link standalone href="#help" onPress={go}>
          Help pages
        </Link>
      </Stack>
    ),
    dont: (
      <Stack gap="xs">
        <Link standalone onPress={go}>
          Save changes
        </Link>
        <Link standalone href="#help" onPress={go}>
          Help pages
        </Link>
      </Stack>
    ),
  },
  'one-in-sentence': {
    do: (
      <Text>
        Pick a city on{' '}
        <Link href="#map" onPress={go}>
          the map
        </Link>
        .
      </Text>
    ),
    dont: (
      <Text>
        <Link href="#pick" onPress={go}>
          Pick
        </Link>{' '}
        a{' '}
        <Link href="#city" onPress={go}>
          city
        </Link>{' '}
        on{' '}
        <Link href="#map" onPress={go}>
          the map
        </Link>
        .
      </Text>
    ),
  },
  'inside-only': {
    do: (
      <Link standalone href="#stamps" onPress={go}>
        See all my stamps
      </Link>
    ),
    // Çocuk kapsamında çizilmediği için yanlış örnek yetişkin kapsamındadır.
    dont: (
      <TofyProvider audience="adult">
        <Link standalone external href="https://example.com">
          Play more games on the web
        </Link>
      </TofyProvider>
    ),
  },
} satisfies RuleExamples;
