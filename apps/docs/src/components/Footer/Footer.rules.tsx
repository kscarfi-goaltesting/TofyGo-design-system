import { Button, Footer, LanguageSwitch } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const go = () => {};
const links = (...labels: string[]) => labels.map((label, index) => ({ label, href: `#${index}`, onPress: go }));
const legal = '© 2026. Version 1.4';
const languages = [
  { code: 'en', name: 'English' },
  { code: 'tr', name: 'Türkçe' },
];

export default {
  'say-where': {
    do: <Footer groups={[{ title: 'For parents', links: links('Privacy notice', 'Help') }]} legal={legal} />,
    dont: <Footer groups={[{ title: 'For parents', links: links('Click here', 'More') }]} legal={legal} />,
  },
  'group-them': {
    do: (
      <Footer
        groups={[
          { title: 'For parents', links: links('Privacy notice', 'Help') },
          { title: 'For schools', links: links('Class reports', 'Word lists') },
        ]}
        legal={legal}
      />
    ),
    dont: <Footer groups={[{ title: 'Links', links: links('Privacy notice', 'Word lists', 'Contact', 'Help', 'Class reports', 'Our story') }]} legal={legal} />,
  },
  'no-main-button': {
    do: (
      <Footer legal={legal}>
        <LanguageSwitch languages={languages} value="en" onChange={go} />
      </Footer>
    ),
    dont: (
      <Footer legal={legal}>
        <Button>Create a class</Button>
      </Footer>
    ),
  },
} satisfies RuleExamples;
