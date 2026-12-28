import { useState } from 'react';
import { PrinterIcon } from '@ds/icons';
import { Button, Card, Heading, PagePreview, sheetsFor, Stack, Text, type PageCard } from '@ds/ui';

const words: PageCard[] = [{ text: 'ticket', word: 'ticket' }, { text: 'suitcase', word: 'suitcase' }, { text: 'harbour' }];

export default function Example() {
  const [isSent, setSent] = useState(false);
  return (
    <Card>
      <Stack gap="md" align="start">
        <PagePreview label="Cards to cut out: ticket, suitcase and harbour." face={{ kind: 'cards', cards: words }} pages={sheetsFor(words.length)} />
        <Heading level={3}>Word cards</Heading>
        <Text>{isSent ? 'Sent to the printer.' : '3 words, 1 page.'}</Text>
        <Button size="md" variant="secondary" icon={PrinterIcon} onPress={() => setSent(true)}>
          {isSent ? 'Print again' : 'Print'}
        </Button>
      </Stack>
    </Card>
  );
}
