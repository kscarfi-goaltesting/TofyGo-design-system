import type { ReactNode } from 'react';
import { Link, Logo, SkipLink, Stack, Surface, useAtLeast, type Locale } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';
import screen from './FamilyAccount.stories.tsx';
import { FamilyAccount } from './FamilyAccount.tsx';

/** Sitenin çatısı: menü üstte durur, SkipLink onu atlatır. */
function Site({ language, children }: { language: Locale; children: ReactNode }) {
  const wide = useAtLeast('lg');
  const say = (en: string, tr: string) => (language === 'tr' ? tr : en);
  return (
    <>
      <SkipLink href="#setup">{say('Skip to the set-up', 'Kuruluma geç')}</SkipLink>
      <Surface padding={wide ? 'lg' : 'md'}>
        <Stack as="header" direction="horizontal" justify="between" gap="md" wrap>
          <Logo size="sm" />
          <Stack as="nav" direction="horizontal" gap="md">
            <Link standalone href="#schools">
              {say('Schools', 'Okullar')}
            </Link>
            <Link standalone href="#sign-in">
              {say('Sign in', 'Giriş yap')}
            </Link>
          </Stack>
        </Stack>
      </Surface>
      <Stack as="main" id="setup">
        {children}
      </Stack>
    </>
  );
}

const meta = {
  id: 'ekranlar-aile-hesabi',
  title: 'Ekranlar/Aile hesabı',
  component: FamilyAccount,
  args: { ...screen.args, site: Site },
  render: screen.render,
  parameters: screen.parameters,
} satisfies Meta<typeof FamilyAccount>;
export default meta;

/** Web sitesinde: ilk Tab durağı menüyü atlatır, sayfa Footer ile biter. */
export const WebPage: StoryObj<typeof meta> = { args: { saved: { step: 1, draft: {} } } };
