import { useState } from 'react';
import { Footer, Heading, LanguageSwitch, Stack, Text } from '@ds/ui';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'tr', name: 'Türkçe' },
];

export default function Example() {
  const [page, setPage] = useState('Settings');
  const [language, setLanguage] = useState('en');
  const link = (label: string) => ({ label, href: `#${label}`, onPress: () => setPage(label) });
  return (
    <Stack gap="xl" align="stretch">
      <Stack gap="xs">
        <Heading level={1}>{page}</Heading>
        <Text>Pick a link below.</Text>
      </Stack>
      <Footer
        logo
        groups={[
          { title: 'For parents', links: [link('Privacy notice'), link('Help')] },
          { title: 'For schools', links: [link('Class reports'), link('Word lists')] },
        ]}
        legal="© 2026. Version 1.4"
      >
        <LanguageSwitch languages={languages} value={language} onChange={setLanguage} />
      </Footer>
    </Stack>
  );
}
